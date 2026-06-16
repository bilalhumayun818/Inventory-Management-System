import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function AddInvestment() {
  const { state } = useLocation(); // state contains the selected investment
  const navigate = useNavigate();

  const [personAmounts, setPersonAmounts] = useState(
    state?.persons?.map(person => ({ personId: person._id, name: person.name, amount: '' })) || []
  );

  const handleChange = (index, value) => {
    const updated = [...personAmounts];
    updated[index].amount = Number(value);
    setPersonAmounts(updated);
  };

  const handleSubmit = async () => {
    const updates = personAmounts.filter(p => p.amount > 0);
    if (updates.length === 0) return alert("Please enter at least one amount.");

    try {
      const res = await fetch('https://pos-backend-production-5364.up.railway.app/api/add-investment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          investmentId: state._id,
          personUpdates: updates
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      alert("✅ Investment added successfully!");
      navigate('/dashboard/enter-investment'); // or wherever appropriate
    } catch (err) {
      console.error(err);
      alert("❌ Error adding investment");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-[#033a45] text-white px-4">
      <div className="bg-[#022c36] p-6 rounded-md shadow-md w-full max-w-xl">
        <h2 className="text-2xl font-bold text-[#c0e640] mb-4">Add More Investment</h2>
        
        {personAmounts.map((p, idx) => (
          <div key={p.personId} className="mb-4">
            <label className="block mb-1 text-gray-200">{p.name}</label>
            <input
              type="number"
              min="0"
              value={p.amount}
              onChange={e => handleChange(idx, e.target.value)}
              className="w-full px-4 py-2 rounded bg-white text-black"
              placeholder={`Amount for ${p.name}`}
            />
          </div>
        ))}

        <button
          onClick={handleSubmit}
          className="w-full bg-[#c0e640] hover:bg-[#bde339] text-black font-semibold py-2 rounded mt-4"
        >
          Add Investment
        </button>
      </div>
    </div>
  );
}
