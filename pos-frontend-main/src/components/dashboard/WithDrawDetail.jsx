import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function WithDrawDetail() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWithdrawLogs = async () => {
      try {
        const res = await axios.get('https://pos-backend-production-5364.up.railway.app/api/investment');
        console.log('Fetched investments:', res.data);

        const allLogs = res.data.flatMap(investment =>
          (investment.withdrawLogs || []).map(log => ({
            ...log,
            investmentName: investment.investmentName,
          }))
        );

        setLogs(allLogs);
      } catch (err) {
        console.error('❌ Failed to fetch withdraw logs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWithdrawLogs();
  }, []);

  const formatDate = (dateString) => new Date(dateString).toLocaleDateString();
  const formatTime = (dateString) => new Date(dateString).toLocaleTimeString();

  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#022c36] text-white">
        <div className="text-center">
          <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-200 h-20 w-20 mb-4 animate-spin border-t-[#c0e640]"></div>
          <p className="text-lg font-medium text-gray-300">Loading withdrawal history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#022c36] text-white py-10 px-4 flex justify-center">
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl font-bold text-center text-[#c0e640] mb-8">
          💸 Withdrawal History
        </h2>

        {logs.length === 0 ? (
          <p className="text-center text-gray-300">No withdrawal records found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse rounded shadow-lg bg-[#033a45] overflow-hidden">
              <thead className="bg-[#044e5a]">
                <tr>
                  <th className="text-left px-6 py-3 text-[#c0e640] border-b border-[#c0e640]">Person</th>
                  <th className="text-left px-6 py-3 text-[#c0e640] border-b border-[#c0e640]">Reason</th>
                  <th className="text-left px-6 py-3 text-[#c0e640] border-b border-[#c0e640]">Amount ($)</th>
                  <th className="text-left px-6 py-3 text-[#c0e640] border-b border-[#c0e640]">Date</th>
                  <th className="text-left px-6 py-3 text-[#c0e640] border-b border-[#c0e640]">Time</th>
                  <th className="text-left px-6 py-3 text-[#c0e640] border-b border-[#c0e640]">Investment</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log, index) => (
                  <tr
                    key={index}
                    className={`hover:bg-[#04454f] transition duration-200 ${
                      index % 2 === 0 ? 'bg-[#033a45]' : 'bg-[#04424e]'
                    }`}
                  >
                    <td className="px-6 py-4 border-b border-[#c0e640] font-semibold">
                      {log.selectedPerson === 'all'
                        ? log.investmentName
                        : log.selectedPerson?.includes(',')
                        ? (
                            <ul className="list-disc list-inside">
                              {log.selectedPerson.split(',').map((name, idx) => (
                                <li key={idx}>{name.trim()}</li>
                              ))}
                            </ul>
                          )
                        : log.selectedPerson}
                    </td>
                    <td className="px-6 py-4 border-b border-[#c0e640]">
                      {log.withdrawReason || '—'}
                    </td>
                    <td className="px-6 py-4 border-b border-[#c0e640] font-bold text-[#c0e640]">
                      $ {log.amount}
                    </td>
                    <td className="px-6 py-4 border-b border-[#c0e640]">
                      {formatDate(log.date)}
                    </td>
                    <td className="px-6 py-4 border-b border-[#c0e640]">
                      {formatTime(log.date)}
                    </td>
                    <td className="px-6 py-4 border-b border-[#c0e640]">
                      {log.investmentName || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
