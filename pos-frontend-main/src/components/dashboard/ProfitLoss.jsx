import React, { useEffect, useState } from 'react';

export default function ProfitLoss() {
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
          <p className="text-lg font-medium text-gray-300">Loading profit/loss data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#033a45] text-white px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-10 text-[#c0e640]">
        📈 Gain & Loss Report
      </h2>

      {investments.length === 0 ? (
        <p className="text-center text-gray-300">No records found.</p>
      ) : (
        investments.map((inv) => {
          const totalInitialInvestment = inv.persons.reduce((sum, p) => sum + p.amount, 0);

          return (
            <div
              key={inv._id}
              className="bg-[#022c36] p-6 rounded-lg shadow-lg mb-10 border border-gray-600"
            >
              <h3 className="text-2xl font-semibold mb-4 text-[#c0e640]">
                💼 Investment: {inv.investmentName}
              </h3>

              <div className="mb-4">
                <h4 className="font-semibold mb-2 text-white text-lg">👥 Investors:</h4>
                <ul className="list-disc list-inside text-sm text-gray-200">
                  {inv.persons.map((p, i) => (
                    <li key={i}>
                      {p.name} — <span className="text-[#c0e640]">${p.amount}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm border-collapse rounded-lg overflow-hidden">
                  <thead className="bg-[#04424f] text-[#c0e640]">
                    <tr>
                      <th className="border border-gray-600 px-4 py-2">Sub Investment</th>
                      <th className="border border-gray-600 px-4 py-2">Initial Investment</th>
                      <th className="border border-gray-600 px-4 py-2">Initial Shares</th>
                      <th className="border border-gray-600 px-4 py-2">Buy Price</th>
                      <th className="border border-gray-600 px-4 py-2">Sold Shares</th>
                      <th className="border border-gray-600 px-4 py-2">Sold Amount</th>
                      <th className="border border-gray-600 px-4 py-2">Remaining Shares</th>
                      <th className="border border-gray-600 px-4 py-2 text-green-400">Profit</th>
                      <th className="border border-gray-600 px-4 py-2 text-red-400">Loss</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inv.subInvestments.map((sub, index) => {
                      const profitOrLoss = sub.profitOrLoss || 0;
                      const profit = profitOrLoss > 0 ? profitOrLoss : 0;
                      const loss = profitOrLoss < 0 ? Math.abs(profitOrLoss) : 0;
                      const initialShares =
                        sub.initialShareCount || (sub.shareCount || 0) + (sub.soldShareCount || 0);

                      return (
                        <tr key={index} className="bg-[#033a45] text-white text-center">
                          <td className="border border-gray-600 px-4 py-2">{sub.subInvestment}</td>
                          <td className="border border-gray-600 px-4 py-2">${sub.investedMoney}</td>
                          <td className="border border-gray-600 px-4 py-2">{initialShares}</td>
                          <td className="border border-gray-600 px-4 py-2">${sub.oneShareValue}</td>
                          <td className="border border-gray-600 px-4 py-2">{sub.soldShareCount || 0}</td>
                          <td className="border border-gray-600 px-4 py-2">${sub.soldAmount || 0}</td>
                          <td className="border border-gray-600 px-4 py-2">{sub.shareCount}</td>
                          <td className="border border-gray-600 px-4 py-2 text-green-400 font-semibold">
                            {profit > 0 ? `$${profit}` : '-'}
                          </td>
                          <td className="border border-gray-600 px-4 py-2 text-red-400 font-semibold">
                            {loss > 0 ? `$${loss}` : '-'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Person-wise Summary */}
              {inv.subInvestments.map((sub, idx) => (
                <div key={idx} className="mt-6">
                  <h5 className="text-md font-semibold mb-2 text-[#c0e640]">
                    💡 Individual Earnings Report – "{sub.subInvestment}"
                  </h5>

                  <div className="bg-[#033a45] p-4 rounded-md border border-[#c0e640] text-sm">
                    {inv.persons.map((person, i) => {
                      const percent = totalInitialInvestment
                        ? (person.amount / totalInitialInvestment) * 100
                        : 0;

                      const personProfitLoss = totalInitialInvestment
                        ? (person.amount / totalInitialInvestment) * (sub.profitOrLoss || 0)
                        : 0;

                      return (
                        <div
                          key={i}
                          className="flex justify-between py-1 border-b border-gray-600 last:border-0"
                        >
                          <span>{person.name}</span>
                          <span>
                            {personProfitLoss >= 0
                              ? `Profit: $${personProfitLoss.toFixed(2)} (${percent.toFixed(1)}%)`
                              : `Loss: $${Math.abs(personProfitLoss).toFixed(2)} (${percent.toFixed(1)}%)`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          );
        })
      )}
    </div>
  );
}
