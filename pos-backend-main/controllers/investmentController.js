const Investment = require('../models/Investment');
const { encrypt, decrypt } = require('../utils/encryption');

exports.createInvestment = async (req, res) => {
  try {
    const { investmentName, persons } = req.body;
    if (!investmentName || !persons || !Array.isArray(persons)) {
      return res.status(400).json({ message: 'Invalid input data' });
    }
    let existingInvestment = await Investment.findOne({ investmentName });
    if (existingInvestment) {
      persons.forEach(newPerson => {
        const existingPerson = existingInvestment.persons.find(
          p => decrypt(p.name).toLowerCase() === newPerson.name.toLowerCase()
        );
        if (existingPerson) {
          existingPerson.amount += newPerson.amount;
        } else {
          existingInvestment.persons.push({
            name: encrypt(newPerson.name),
            amount: newPerson.amount
          });
        }
      });
      await existingInvestment.save();
      return res.status(200).json({
        message: 'Investment updated',
        investment: {
          ...existingInvestment.toObject(),
          persons: existingInvestment.persons.map(p => ({
            ...p,
            name: decrypt(p.name)
          }))
        }
      });
    }
    const encryptedPersons = persons.map(p => ({
      name: encrypt(p.name),
      amount: p.amount
    }));
    const investment = new Investment({ investmentName, persons: encryptedPersons });
    await investment.save();
    res.status(201).json({
      message: 'New investment created',
      investment: {
        ...investment.toObject(),
        persons: investment.persons.map(p => ({
          ...p,
          name: decrypt(p.name)
        }))
      }
    });
  } catch (error) {
    console.error('Create Investment Error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAllInvestments = async (req, res) => {
  try {
    const investments = await Investment.find().sort({ createdAt: -1 });
    const decryptedInvestments = investments.map(inv => ({
      ...inv.toObject(),
      persons: inv.persons.map(p => ({
        ...p,
        name: decrypt(p.name)
      }))
    }));
    res.status(200).json(decryptedInvestments);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch investments', error: error.message });
  }
};

exports.addSubInvestment = async (req, res) => {
  try {
    const { investmentId, subInvestment, shareCount, oneShareValue } = req.body;
    const investedMoney = shareCount * oneShareValue;
    const investment = await Investment.findById(investmentId);
    if (!investment) return res.status(404).json({ message: 'Investment not found' });
    const initialInvestment = investment.persons.reduce((sum, p) => sum + p.amount, 0);
    if (investedMoney > initialInvestment) {
      return res.status(400).json({ message: 'Not enough available funds in total investment' });
    }
    investment.persons = investment.persons.map((person) => {
      const proportion = person.amount / initialInvestment;
      const deduction = investedMoney * proportion;
      return {
        ...person.toObject(),
        amount: Math.max(0, person.amount - deduction),
      };
    });
    investment.subInvestments.push({
      subInvestment,
      shareCount,
      oneShareValue,
      investedMoney,
      currentInvestment: initialInvestment - investedMoney,
    });
    await investment.save();
    res.status(200).json({ message: 'Sub-Investment added and amounts updated', investment });
  } catch (error) {
    console.error('Error adding sub-investment:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getInvestmentSummary = async (req, res) => {
  try {
    const { id } = req.params;
    const investment = await Investment.findById(id);
    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }
    const availableAmount = investment.persons.reduce(
      (sum, person) => sum + (person.amount || 0),
      0
    );
    const investedMoney = investment.subInvestments.reduce(
      (sum, sub) => sum + (sub.investedMoney || 0),
      0
    );
    res.status(200).json({
      investmentId: investment._id,
      investmentName: investment.investmentName,
      availableAmount,
      investedMoney,
      subInvestments: investment.subInvestments,
    });
  } catch (err) {
    console.error('❌ Error fetching investment summary:', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

exports.sellShare = async (req, res) => {
  try {
    const { investmentId, subInvestmentIndex, soldShareCount, soldSharePrice } = req.body;
    const investment = await Investment.findById(investmentId);
    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }
    const subInv = investment.subInvestments[subInvestmentIndex];
    if (!subInv) {
      return res.status(404).json({ message: 'Sub investment not found at the given index' });
    }
    if (subInv.shareCount <= 0) {
      return res.status(400).json({ message: 'Sorry, you have no shares.' });
    }
    if (soldShareCount > subInv.shareCount) {
      return res.status(400).json({ message: `Sorry, you only have ${subInv.shareCount} shares.` });
    }
    if (!subInv.initialShareCount) {
      subInv.initialShareCount = subInv.shareCount;
    }
    const soldAmount = soldShareCount * soldSharePrice;
    const purchaseCost = soldShareCount * subInv.oneShareValue;
    const profitOrLoss = soldAmount - purchaseCost;
    subInv.shareCount -= soldShareCount;
    subInv.soldShareCount += soldShareCount;
    subInv.soldAmount += soldAmount;
    subInv.currentInvestment += soldAmount;
    subInv.profitOrLoss += profitOrLoss;
    const totalPersonAmount = investment.persons.reduce((sum, p) => sum + p.amount, 0);
    investment.persons = investment.persons.map(person => {
      const proportion = totalPersonAmount > 0 ? person.amount / totalPersonAmount : 1 / investment.persons.length;
      const gain = soldAmount * proportion;
      return {
        ...person.toObject(),
        amount: person.amount + gain,
      };
    });
    await investment.save();
    res.status(200).json({
      message: 'Shares updated successfully and sold amount added back to persons',
      updatedSubInvestment: subInv
    });
  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.withdrawAmount = async (req, res) => {
  try {
    const { investmentId, amount, selectedPerson, withdrawReason } = req.body;
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid withdrawal amount.' });
    }
    const investment = await Investment.findById(investmentId);
    if (!investment) {
      return res.status(404).json({ error: 'Investment not found' });
    }
    const totalPersonAmount = investment.persons.reduce((sum, p) => sum + (p.amount || 0), 0);
    if (amount > totalPersonAmount) {
      return res.status(400).json({ error: 'Insufficient available funds from investors' });
    }
    investment.persons = investment.persons.map((p) => {
      const decryptedName = decrypt(p.name);
      if (selectedPerson === 'all') {
        const percent = p.amount / totalPersonAmount;
        const withdrawPart = Math.round(percent * amount);
        return {
          ...p._doc,
          amount: Math.max(0, p.amount - withdrawPart),
          withdrawAmount: (p.withdrawAmount || 0) + withdrawPart,
        };
      } else if (decryptedName === selectedPerson) {
        if (amount > p.amount) {
          throw new Error(`❌ ${decryptedName} does not have enough balance.`);
        }
        return {
          ...p._doc,
          amount: Math.max(0, p.amount - amount),
          withdrawAmount: (p.withdrawAmount || 0) + amount,
        };
      }
      return p;
    });
    const totalSubInvestment = investment.subInvestments.reduce((sum, sub) => sum + (sub.investedMoney || 0), 0);
    investment.subInvestments = investment.subInvestments.map((sub) => {
      const invested = sub.investedMoney || 0;
      const share = invested / totalSubInvestment;
      const reduction = Math.round(share * amount);
      return {
        ...sub._doc,
        investedMoney: Math.max(0, invested - reduction),
        currentInvestment: Math.max(0, (sub.currentInvestment || 0) - reduction),
      };
    });
    investment.withdrawLogs = investment.withdrawLogs || [];
    investment.withdrawLogs.push({
      amount,
      selectedPerson,
      withdrawReason,
      date: new Date(),
    });
    const updatedInvestment = await investment.save();
    res.json({ message: 'Withdraw successful', updatedInvestment });
  } catch (err) {
    console.error('❌ Withdraw Error:', err.message);
    res.status(500).json({ error: err.message || 'Server error' });
  }
};

exports.addInvestmentAmount = async (req, res) => {
  try {
    const { investmentId, personUpdates } = req.body;
    const investment = await Investment.findById(investmentId);
    if (!investment) {
      return res.status(404).json({ message: 'Investment not found' });
    }
    personUpdates.forEach(update => {
      const person = investment.persons.find(p => p._id.toString() === update.personId);
      if (person) {
        person.amount += update.amount;
      }
    });
    await investment.save();
    res.status(200).json({ message: 'Investment updated successfully', updatedInvestment: investment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
