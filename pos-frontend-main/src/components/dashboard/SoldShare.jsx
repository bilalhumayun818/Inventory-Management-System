import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function SoldShare() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [soldShareCount, setSoldShareCount] = useState('');
  const [soldSharePrice, setSoldSharePrice] = useState('');
  const [loading, setLoading] = useState(false); // <-- Loading state

  const handleSave = async () => {
    const shareCount = Number(soldShareCount);
    const sharePrice = Number(soldSharePrice);

    if (!shareCount || !sharePrice) {
      alert("Please enter both share count and share price.");
      return;
    }

    const payload = {
      investmentId: state?.investment?._id,
      subInvestmentIndex: state?.subInvestmentIndex,
      soldShareCount: shareCount,
      soldSharePrice: sharePrice,
    };

    try {
      setLoading(true); // Start loading
      const res = await fetch('https://pos-backend-production-5364.up.railway.app/api/sell-share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await res.json();

      if (!res.ok) {
        alert(result.message || "Something went wrong!");
        setLoading(false);
        return;
      }

      alert("✅ Shares sold successfully!");
      console.log("Updated sub investment:", result.updatedSubInvestment);

      // Navigate to /profit-loss
      navigate('/dashboard/profit-loss');
    } catch (error) {
      console.error("❌ Error saving sold share:", error);
      alert("Server error, please try again.");
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#033a45] text-white flex justify-center items-center px-4 py-10">
      <div className="w-full max-w-lg bg-[#022c36] p-8 rounded-xl shadow-lg border border-gray-600">
        <h2 className="text-3xl font-bold text-center mb-6 text-[#c0e640] tracking-wide">
          📉 Sell Shares
        </h2>

        {/* Input: Share Count */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-200 mb-1">How Many Shares</label>
          <input
            type="number"
            min="1"
            value={soldShareCount}
            onChange={(e) => setSoldShareCount(e.target.value)}
            className="w-full px-4 py-2 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-[#c0e640]"
            placeholder="Enter share count"
          />
        </div>

        {/* Input: Share Price */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-200 mb-1">Price per Share</label>
          <input
            type="number"
            min="1"
            value={soldSharePrice}
            onChange={(e) => setSoldSharePrice(e.target.value)}
            className="w-full px-4 py-2 rounded-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-[#c0e640]"
            placeholder="Enter share price"
          />
        </div>

        {/* Total */}
        <div className="text-right mb-4 font-semibold text-[#c0e640] text-lg">
          Total Amount: ${Number(soldShareCount) * Number(soldSharePrice) || 0}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSave}
          disabled={loading}
          className={`w-full font-semibold py-2 rounded-md transition-all ${
            loading ? 'bg-gray-500 cursor-not-allowed' : 'bg-[#c0e640] hover:bg-[#b5d92d] text-black'
          }`}
        >
          {loading ? 'Processing...' : 'Save'}
        </button>
      </div>
    </div>
  );
}
