import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function EnterInvestment() {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true); // <-- Loading state
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInvestments = async () => {
      try {
        const res = await fetch('https://pos-backend-production-5364.up.railway.app/api/investment');
        const data = await res.json();
        setInvestments(data);
      } catch (err) {
        console.error('Failed to fetch investments:', err);
      } finally {
        setLoading(false); // Stop loading regardless of success or failure
      }
    };

    fetchInvestments();
  }, []);

  const getTotalCurrentInvestment = (subInvestments = []) =>
    subInvestments.reduce((sum, sub) => sum + (sub.currentInvestment || 0), 0);

  const getTotalInitialInvestment = (persons = []) =>
    persons.reduce((sum, p) => sum + (p.amount || 0), 0);

  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#033a45] text-white">
        <div className="text-center">
          <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-20 w-20 mb-4 animate-spin border-t-[#c0e640]"></div>
          <p className="text-lg font-medium text-gray-300">Loading investments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#033a45] text-white px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 text-[#c0e640]">Investment Contributions</h2>

        {investments.length === 0 ? (
          <p className="text-center text-gray-300">No investments found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm bg-[#022c36] border border-gray-600 rounded-lg">
              <thead className="bg-[#04424f] text-[#c0e640] uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 border border-gray-600 text-left">#</th>
                  <th className="px-4 py-3 border border-gray-600 text-left">Investment Name</th>
                  <th className="px-4 py-3 border border-gray-600 text-left">Investor(s)</th>
                  <th className="px-4 py-3 border border-gray-600 text-left">Initial Investment ($)</th>
                  <th className="px-4 py-3 border border-gray-600 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {investments.map((investment, index) => {
                  const totalInitial = getTotalInitialInvestment(investment.persons);
                  return (
                    <tr
                      key={investment._id}
                      className="border-t border-gray-700 hover:bg-[#03313a] transition-all"
                    >
                      <td className="px-4 py-3 border border-gray-600">{index + 1}</td>
                      <td className="px-4 py-3 border border-gray-600 font-medium text-[#c0e640]">
                        {investment.investmentName}
                      </td>
                      <td className="px-4 py-3 border border-gray-600">
                        {investment.persons.map((p, i) => (
                          <div key={i}>{p.name}</div>
                        ))}
                      </td>
                      <td className="px-4 py-3 border border-gray-600 text-green-400 font-semibold">
                        $ {totalInitial.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 border border-gray-600 space-y-2">
                        <button
                          onClick={() => navigate('/dashboard/invest-Now', { state: investment })}
                          className="w-full bg-[#c0e640] text-black font-semibold px-3 py-1 rounded hover:bg-[#bde339] transition-all"
                        >
                          Invest Now
                        </button>
                        <button
                          onClick={() => navigate('/dashboard/add-investment', { state: investment })}
                          className="w-full bg-blue-400 hover:bg-blue-500 text-white font-semibold px-3 py-1 rounded"
                        >
                          Add More
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
