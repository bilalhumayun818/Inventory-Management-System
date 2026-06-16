import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function InvestmentDetail() {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://pos-backend-production-5364.up.railway.app/api/investment')
      .then((res) => res.json())
      .then((data) => setInvestments(data))
      .catch((err) => console.error('❌ Error fetching investments:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#033a45] text-white">
        <div className="text-center">
          <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-20 w-20 mb-4 animate-spin border-t-[#c0e640]"></div>
          <p className="text-lg font-medium text-gray-300">Loading investment details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#033a45] text-white px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10 text-[#c0e640]">
          Investment Breakdown
        </h2>

        {investments.length === 0 ? (
          <p className="text-center text-gray-300">No investments found.</p>
        ) : (
          investments.map((inv, index) => {
            const totalInitialInvestment = inv.persons.reduce((sum, p) => sum + p.amount, 0);
            return (
              <div
                key={inv._id}
                className="bg-[#022c36] border border-gray-600 rounded-lg shadow-md mb-10 p-6"
              >
                <h3 className="text-xl font-semibold mb-6 text-[#c0e640]">
                  Investment Name: {inv.investmentName}
                </h3>

                {/* Persons Table */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-3 text-white">👤 Investor</h4>
                  <table className="min-w-full text-sm border border-gray-700 bg-[#033a45] rounded">
                    <thead className="bg-[#04424f] text-[#c0e640] uppercase">
                      <tr>
                        <th className="py-2 px-4 border border-gray-600 text-left">#</th>
                        <th className="py-2 px-4 border border-gray-600 text-left">Name</th>
                        <th className="py-2 px-4 border border-gray-600 text-left">Amount ($)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inv.persons.map((person, idx) => (
                        <tr key={idx} className="hover:bg-[#032e3a]">
                          <td className="py-2 px-4 border border-gray-600">{idx + 1}</td>
                          <td className="py-2 px-4 border border-gray-600">{person.name}</td>
                          <td className="py-2 px-4 border border-gray-600 font-semibold text-[#c0e640]">
                            ${person.amount.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Sub-Investments Table */}
                <div>
                  <h4 className="text-lg font-semibold mb-3 text-white">📈 Where Invest</h4>
                  {inv.subInvestments.length === 0 ? (
                    <p className="text-sm text-gray-300">No sub-investments yet.</p>
                  ) : (
                    inv.subInvestments.map((sub, subIndex) => (
                      <div
                        key={subIndex}
                        className="bg-[#033a45] p-5 rounded border border-gray-600 mb-6"
                      >
                        <table className="min-w-full text-sm">
                          <tbody>
                            <tr>
                              <td className="font-semibold text-[#c0e640] py-1 pr-4">Invest at:</td>
                              <td>{sub.subInvestment}</td>
                            </tr>
                            <tr>
                              <td className="font-semibold text-[#c0e640] py-1 pr-4">Share Count:</td>
                              <td>{sub.shareCount}</td>
                            </tr>
                            <tr>
                              <td className="font-semibold text-[#c0e640] py-1 pr-4">One Share Value:</td>
                              <td>${sub.oneShareValue}</td>
                            </tr>
                            <tr>
                              <td className="font-semibold text-[#c0e640] py-1 pr-4">Invested Money:</td>
                              <td>${sub.investedMoney}</td>
                            </tr>
                          </tbody>
                        </table>

                        {/* Per Person Share */}
                        <div className="mt-4">
                          <h5 className="text-sm font-semibold text-[#c0e640] mb-2">
                            💡 Share of Each Person:
                          </h5>
                          <table className="min-w-full text-xs border border-gray-700 bg-[#022c36]">
                            <thead className="bg-[#04424f] text-[#c0e640]">
                              <tr>
                                <th className="py-2 px-3 border border-gray-600 text-left">Name</th>
                                <th className="py-2 px-3 border border-gray-600 text-left">Percent</th>
                                <th className="py-2 px-3 border border-gray-600 text-left">Share ($)</th>
                              </tr>
                            </thead>
                            <tbody>
                              {inv.persons.map((person, i) => {
                                const percent = totalInitialInvestment
                                  ? (person.amount / totalInitialInvestment) * 100
                                  : 0;
                                const share = totalInitialInvestment
                                  ? (person.amount / totalInitialInvestment) * sub.investedMoney
                                  : 0;

                                return (
                                  <tr key={i} className="hover:bg-[#032e3a]">
                                    <td className="py-1 px-3 border border-gray-600">{person.name}</td>
                                    <td className="py-1 px-3 border border-gray-600">{percent.toFixed(2)}%</td>
                                    <td className="py-1 px-3 border border-gray-600">
                                      ${share.toFixed(2)}
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>

                        {/* Sell Button */}
                        <div className="mt-4">
                          <button
                            onClick={() =>
                              navigate('/dashboard/sold-share', {
                                state: {
                                  investment: inv,
                                  subInvestment: sub,
                                  subInvestmentIndex: subIndex,
                                },
                              })
                            }
                            className="bg-[#c0e640] text-black font-semibold px-4 py-2 rounded hover:bg-[#b5d92d] transition"
                          >
                            Sell
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
