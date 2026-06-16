import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function InvestmentName() {
  const [investmentName, setInvestmentName] = useState('');
  const [numPersons, setNumPersons] = useState('');
  const [personFields, setPersonFields] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleNumPersonsChange = (e) => {
    const value = parseInt(e.target.value, 10);
    setNumPersons(value);
    const newFields = Array.from({ length: value }, () => ({ name: '', amount: '' }));
    setPersonFields(newFields);
  };

  const handlePersonChange = (index, field, value) => {
    const updatedFields = [...personFields];
    updatedFields[index][field] = value;
    setPersonFields(updatedFields);
  };

  const handleSave = async () => {
    const data = {
      investmentName,
      persons: personFields.map((person) => ({
        name: person.name,
        amount: parseFloat(person.amount), // directly as dollar
      })),
    };

    setLoading(true);

    try {
      const res = await fetch('https://pos-backend-production-5364.up.railway.app/api/investment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      console.log('Server Response:', result);
      navigate('/dashboard/enter-investment');
    } catch (err) {
      console.error('Error submitting investment:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#033a45] flex items-center justify-center py-10 px-4">
      <div className="w-full max-w-2xl bg-[#022c36] p-8 rounded-lg shadow-xl text-white">
        <h2 className="text-3xl font-bold mb-6 text-center text-[#c0e640]">💼 Investment Form</h2>

        {/* Investment Name */}
        <div className="mb-4">
          <label className="block mb-1 text-[#c0e640]">Investment Name:</label>
          <input
            type="text"
            value={investmentName}
            onChange={(e) => setInvestmentName(e.target.value)}
            className="w-full p-2 rounded-md bg-white text-black focus:ring-2 focus:ring-[#c0e640] focus:outline-none"
            placeholder="Enter investment name"
          />
        </div>

        {/* Number of Persons */}
        <div className="mb-4">
          <label className="block mb-1 text-[#c0e640]">How Many Persons:</label>
          <input
            type="number"
            min="1"
            value={numPersons}
            onChange={handleNumPersonsChange}
            className="w-full p-2 rounded-md bg-white text-black focus:ring-2 focus:ring-[#c0e640] focus:outline-none"
            placeholder="Enter number of persons"
          />
        </div>

        {/* Dynamic Person Fields */}
        {personFields.map((person, index) => (
          <div key={index} className="mb-4 bg-[#04424f] p-4 rounded-md border border-[#c0e640]">
            <h3 className="text-lg font-semibold mb-2 text-[#c0e640]">👤 Person {index + 1}</h3>
            <input
              type="text"
              placeholder="Name"
              value={person.name}
              onChange={(e) => handlePersonChange(index, 'name', e.target.value)}
              className="w-full mb-3 p-2 rounded-md bg-white text-black focus:ring-2 focus:ring-[#c0e640] focus:outline-none"
            />
            <input
              type="number"
              placeholder="How many dollars do you want to invest?"
              value={person.amount}
              onChange={(e) => handlePersonChange(index, 'amount', e.target.value)}
              className="w-full p-2 rounded-md bg-white text-black focus:ring-2 focus:ring-[#c0e640] focus:outline-none"
            />
          </div>
        ))}

        {/* Submit Button */}
        <button
          onClick={handleSave}
          disabled={loading}
          className={`w-full bg-[#c0e640] text-[#022c36] hover:bg-[#d4f14f] font-bold py-2 mt-4 rounded-md transition-all duration-200 ${
            loading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {loading ? (
            <svg
              className="animate-spin h-5 w-5 text-[#022c36] mx-auto"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              />
            </svg>
          ) : (
            'Save'
          )}
        </button>
      </div>
    </div>
  );
}
