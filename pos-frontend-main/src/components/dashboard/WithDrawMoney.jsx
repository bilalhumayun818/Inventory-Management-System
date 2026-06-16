import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function WithDrawMoney() {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://pos-backend-production-5364.up.railway.app/api/investment')
      .then((res) => res.json())
      .then((data) => setInvestments(data))
      .catch((err) => console.error('❌ Failed to fetch:', err))
      .finally(() => setLoading(false));
  }, []);

  const handleWithdraw = (inv) => {
    console.log('Selected Record:', inv);
    navigate('/dashboard/withdraw-form', { state: inv });
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#033a45] text-white">
        <div className="text-center">
          <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-20 w-20 mb-4 animate-spin border-t-[#c0e640]"></div>
          <p className="text-lg font-medium text-gray-300">Loading investment records...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#033a45] text-white px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-10 text-[#c0e640]">
        📤 Investment Withdrawal Panel
      </h2>

      {investments.length === 0 ? (
        <p className="text-center text-gray-300">No records found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-sm rounded-lg overflow-hidden">
            <thead className="bg-[#04424f] text-[#c0e640]">
              <tr>
                <th className="border border-gray-600 px-4 py-2 text-left">Investment</th>
                <th className="border border-gray-600 px-4 py-2 text-left">Investors</th>
                <th className="border border-gray-600 px-4 py-2 text-left">Total Amount</th>
                <th className="border border-gray-600 px-4 py-2 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {investments.map((inv) => {
                const totalAmount = inv.persons.reduce((sum, p) => sum + (p.amount || 0), 0);

                return (
                  <tr key={inv._id} className="bg-[#022c36] text-white">
                    <td className="border border-gray-600 px-4 py-3 font-semibold text-[#c0e640]">
                      {inv.investmentName}
                    </td>
                    <td className="border border-gray-600 px-4 py-3 text-sm text-gray-200">
                      <ul className="list-disc list-inside">
                        {inv.persons.map((p, i) => (
                          <li key={i}>
                            {p.name} — <span className="text-[#c0e640]">${p.amount}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="border border-gray-600 px-4 py-3 text-[#c0e640] font-medium">
                      ${totalAmount.toLocaleString()}
                    </td>
                    <td className="border border-gray-600 px-4 py-3 text-center">
                      <button
                        className="bg-[#c0e640] text-[#022c36] px-4 py-1 rounded font-semibold hover:bg-lime-300 transition duration-200"
                        onClick={() => handleWithdraw(inv)}
                      >
                        Withdraw Money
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
  );
}
