import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ForgetPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); // ✅ loading state
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true); // ✅ show loader while waiting

    try {
      const res = await fetch('https://pos-backend-production-5364.up.railway.app/api/admin/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send OTP');
      }

      localStorage.setItem('resetEmail', email);
      navigate('/enter-otp');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false); // ✅ hide loader
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#033a45] px-4 animate-fadeIn">
      <form
        className="bg-[#04424f] w-full max-w-md p-8 rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
        onSubmit={handleSubmit}
      >
        <h2 className="text-3xl font-bold text-center text-[#c0e640] mb-6">
          Forgot Password
        </h2>

        <div className="mb-5">
          <label className="block text-sm font-medium text-[#c0e640] mb-2">
            Enter your email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@example.com"
            className="w-full px-4 py-3 bg-[#022f36] text-white border border-[#c0e640] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c0e640] placeholder:text-gray-400"
            required
          />
        </div>

        {error && <p className="text-red-400 text-sm mb-4 text-center">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className={`w-full font-bold py-3 rounded-lg transition duration-200 ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-[#c0e640] text-[#033a45] hover:bg-[#b5d930]'
          }`}
        >
          {loading ? 'Sending OTP...' : 'Send OTP'}
        </button>

        <div className="mt-4 text-center">
          <a
            href="/"
            className="text-sm text-[#c0e640] hover:underline transition duration-200"
          >
            Back to Login
          </a>
        </div>
      </form>

      {/* Tailwind fade-in animation (add to globals or component scope) */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; transform: scale(0.95); }
            100% { opacity: 1; transform: scale(1); }
          }

          .animate-fadeIn {
            animation: fadeIn 0.6s ease-out;
          }
        `}
      </style>
    </div>
  );
}
