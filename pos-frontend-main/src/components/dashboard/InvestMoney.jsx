import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function InvestMoney() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [subInvestment, setSubInvestment] = useState('');
  const [shareCount, setShareCount] = useState('');
  const [oneShareValue, setOneShareValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState({
    availableAmount: 0,
    investedMoney: 0,
  });

  const totalAmount = Number(shareCount) * Number(oneShareValue);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await fetch(`https://pos-backend-production-5364.up.railway.app/api/investment/summary/${state?._id}`);
        const data = await res.json();
        setSummary({
          availableAmount: data.availableAmount,
          investedMoney: data.investedMoney,
        });
      } catch (err) {
        console.error('❌ Failed to fetch summary:', err);
      }
    };

    if (state?._id) {
      fetchSummary();
    }
  }, [state]);

  const handleSave = async () => {
    const shareAmt = Number(shareCount);
    const shareValue = Number(oneShareValue);
    const total = shareAmt * shareValue;

    if (!subInvestment || !shareAmt || !shareValue) {
      alert('❌ Please fill all fields correctly.');
      return;
    }

    if (total > summary.availableAmount) {
      alert(`❌ You only have $${summary.availableAmount} available to invest.`);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('https://pos-backend-production-5364.up.railway.app/api/investment/add-sub', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          investmentId: state?._id,
          subInvestment,
          shareCount: shareAmt,
          oneShareValue: shareValue,
        }),
      });

      const result = await res.json();
      console.log('✅ Saved Sub Investment:', result);

      const userChoice = window.confirm("✅ Sub investment saved successfully.\n\nDo you want to sell shares now?");
      if (userChoice) {
        navigate('/dashboard/sold-share');
      } else {
        navigate('/dashboard/investment-detail');
      }
    } catch (error) {
      console.error('❌ Save Failed:', error);
      alert('❌ Server error, please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-start bg-[#033a45] text-white p-4 m-0">
      <div className="w-full max-w-2xl bg-[#022c36] rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#c0e640]">
          💰 Invest Money
        </h2>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Main Investment:</label>
          <input
            type="text"
            value={state?.investmentName || ''}
            readOnly
            className="w-full p-2 rounded bg-[#033a45] text-white border border-gray-500 cursor-not-allowed"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Sub Investment:</label>
          <input
            type="text"
            value={subInvestment}
            onChange={(e) => setSubInvestment(e.target.value)}
            placeholder="Enter sub investment name"
            className="w-full p-2 rounded bg-[#022c36] text-white border border-gray-500 focus:outline-none focus:ring-2 focus:ring-[#c0e640]"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">Shares Quantity:</label>
          <input
            type="number"
            min="1"
            value={shareCount}
            onChange={(e) => setShareCount(e.target.value)}
            className="w-full p-2 rounded bg-[#022c36] text-white border border-gray-500 focus:outline-none focus:ring-2 focus:ring-[#c0e640]"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-medium">One Share Value:</label>
          <input
            type="number"
            min="1"
            value={oneShareValue}
            onChange={(e) => setOneShareValue(e.target.value)}
            className="w-full p-2 rounded bg-[#022c36] text-white border border-gray-500 focus:outline-none focus:ring-2 focus:ring-[#c0e640]"
          />
        </div>

        <div className="mb-2 font-semibold">
          Invested Money: ${summary.investedMoney}
        </div>
        <div className="mb-2 font-semibold">
          Available Amount: ${summary.availableAmount}
        </div>
        <div className="mb-4 font-semibold text-[#c0e640]">
          ➕ Total Buying Amount: ${totalAmount || 0}
        </div>

        <button
          onClick={handleSave}
          disabled={loading}
          className={`w-full bg-[#c0e640] hover:bg-[#b5d92d] text-black font-semibold py-2 rounded transition-all duration-200 flex justify-center items-center ${
            loading ? 'opacity-75 cursor-not-allowed' : ''
          }`}
        >
          {loading ? (
            <svg
              className="animate-spin h-5 w-5 text-black"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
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
