import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function WithDrawform() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedInvestment = location.state;

  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [selectedPerson, setSelectedPerson] = useState('all');
  const [withdrawReason, setWithdrawReason] = useState('');
  const [message, setMessage] = useState('');

  // ✅ Calculate total available from persons.amount
  const totalAmount = selectedInvestment?.persons.reduce(
    (sum, p) => sum + (p.amount || 0),
    0
  );

  const handleWithdraw = async () => {
    const amount = parseFloat(withdrawAmount);

    if (!amount || amount <= 0) {
      setMessage('❌ Enter a valid amount.');
      return;
    }

    if (amount > totalAmount) {
      setMessage('❌ Not enough funds available from investors.');
      return;
    }

    try {
      const res = await axios.post('https://pos-backend-production-5364.up.railway.app/api/withdraw', {
        investmentId: selectedInvestment._id,
        amount,
        selectedPerson,
        withdrawReason,
      });

      setMessage('✅ Withdrawal successful!');
      console.log('✔️ Updated Record:', res.data.updatedInvestment);

      setTimeout(() => {
        navigate('/dashboard/summery');
      }, 1000);
    } catch (err) {
      console.error('❌ Withdraw Error:', err);
      setMessage('❌ Something went wrong.');
    }
  };

  return (
    <div className="min-h-screen bg-[#033a45] text-white flex items-center justify-center px-4">
      <div className="bg-[#022c36] p-8 rounded-lg shadow-md w-full max-w-md border border-[#c0e640]">
        <h2 className="text-2xl font-bold text-[#c0e640] mb-6 text-center">
          🏦 Withdraw Money
        </h2>

        <div className="mb-4">
          <p>
            <span className="font-semibold">Investment Name:</span>{' '}
            {selectedInvestment?.investmentName}
          </p>
          <p className="mt-2">
            <span className="font-semibold">Total Available Funds:</span> $ {totalAmount}
          </p>
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-sm">Withdraw From:</label>
          <select
            className="p-2 rounded bg-[#022c36] border border-[#c0e640] text-white w-full"
            value={selectedPerson}
            onChange={(e) => setSelectedPerson(e.target.value)}
          >
            <option value="all">Both (Proportional)</option>
            {selectedInvestment?.persons.map((p, i) => (
              <option key={i} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-sm">Enter Amount:</label>
          <input
            type="number"
            value={withdrawAmount}
            onChange={(e) => setWithdrawAmount(e.target.value)}
            className="p-2 rounded bg-[#033a45] border border-[#c0e640] text-white w-full"
            placeholder="Enter amount..."
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 text-sm">Reason for Withdrawal:</label>
          <input
            type="text"
            value={withdrawReason}
            onChange={(e) => setWithdrawReason(e.target.value)}
            className="p-2 rounded bg-[#033a45] border border-[#c0e640] text-white w-full"
            placeholder="Enter reason..."
          />
        </div>

        <button
          className="bg-[#c0e640] text-[#022c36] px-4 py-2 rounded hover:bg-lime-300 w-full font-semibold transition duration-200"
          onClick={handleWithdraw}
        >
          Withdraw
        </button>

        {message && <p className="mt-4 text-center font-semibold">{message}</p>}
      </div>
    </div>
  );
}
