import React, { useEffect, useState } from 'react';

export default function Summery() {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://pos-backend-production-5364.up.railway.app/api/investment')
      .then((res) => res.json())
      .then((data) => setInvestments(data))
      .catch((err) => console.error('❌ Failed to fetch:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#033a45] text-white">
        <div className="text-center">
          <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-20 w-20 mb-4 animate-spin border-t-[#c0e640]"></div>
          <p className="text-lg font-medium text-gray-300">Loading summary data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#033a45] text-white p-6">
      <h2 className="text-3xl font-bold text-center mb-8 text-[#c0e640]">
        📊 Full Investment Summary
      </h2>

      {investments.length === 0 ? (
        <p className="text-center text-gray-300">No data available.</p>
      ) : (
        investments.map((inv) => {
          const totalAmount = inv.persons.reduce((sum, p) => sum + (p.amount || 0), 0);

          return (
            <div
              key={inv._id}
              className="bg-[#022c36] p-6 rounded-lg mb-8 shadow-lg border border-gray-600"
            >
              <h3 className="text-2xl text-[#c0e640] font-bold mb-4">
                💼 Investment: {inv.investmentName}
              </h3>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-white mb-2">👥 Persons:</h4>
                <table className="w-full text-sm border-collapse">
                  <thead className="bg-[#04424f] text-[#c0e640]">
                    <tr>
                      <th className="border border-gray-600 px-4 py-2 text-left">Name</th>
                      <th className="border border-gray-600 px-4 py-2 text-left">Invested Amount</th>
                      <th className="border border-gray-600 px-4 py-2 text-left">Withdrawn</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inv.persons.map((p, i) => (
                      <tr key={i} className="bg-[#033a45] text-white">
                        <td className="border border-gray-600 px-4 py-2">{p.name}</td>
                        <td className="border border-gray-600 px-4 py-2 text-[#c0e640]">
                          $ {p.amount}
                        </td>
                        <td className="border border-gray-600 px-4 py-2 text-red-400">
                          $ {p.withdrawAmount || 0}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mb-6">
                <h4 className="text-lg font-semibold text-white mb-2">📁 Sub-Investments:</h4>
                <div className="overflow-x-auto">
                  <table className="min-w-full text-sm border-collapse rounded-lg">
                    <thead className="bg-[#04424f] text-[#c0e640]">
                      <tr>
                        <th className="border border-gray-600 px-4 py-2">Name</th>
                        <th className="border border-gray-600 px-4 py-2">Shares</th>
                        <th className="border border-gray-600 px-4 py-2">Buy Price</th>
                        <th className="border border-gray-600 px-4 py-2">Invested</th>
                        <th className="border border-gray-600 px-4 py-2">Current</th>
                        <th className="border border-gray-600 px-4 py-2 text-green-400">Profit</th>
                        <th className="border border-gray-600 px-4 py-2 text-red-400">Loss</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inv.subInvestments.map((sub, i) => {
                        const profit = sub.profitOrLoss > 0 ? sub.profitOrLoss : 0;
                        const loss = sub.profitOrLoss < 0 ? Math.abs(sub.profitOrLoss) : 0;
                        const initialShares =
                          sub.initialShareCount ||
                          (sub.shareCount || 0) + (sub.soldShareCount || 0);

                        return (
                          <tr key={i} className="bg-[#033a45] text-white text-center">
                            <td className="border border-gray-600 px-4 py-2">{sub.subInvestment}</td>
                            <td className="border border-gray-600 px-4 py-2">
                              {sub.shareCount} / {initialShares}
                            </td>
                            <td className="border border-gray-600 px-4 py-2">$ {sub.oneShareValue}</td>
                            <td className="border border-gray-600 px-4 py-2 text-[#c0e640]">
                              $ {sub.investedMoney}
                            </td>
                            <td className="border border-gray-600 px-4 py-2 text-[#c0e640]">
                              $ {sub.currentInvestment}
                            </td>
                            <td className="border border-gray-600 px-4 py-2 text-green-400 font-semibold">
                              {profit ? `$ ${profit}` : '-'}
                            </td>
                            <td className="border border-gray-600 px-4 py-2 text-red-400 font-semibold">
                              {loss ? `$ ${loss}` : '-'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="text-right text-[#c0e640] font-semibold text-md mt-4">
                ✅ Total Investment Amount: $ {totalAmount}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
