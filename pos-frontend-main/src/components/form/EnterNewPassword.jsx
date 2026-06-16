import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function EnterNewPassword() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      return setError("Passwords do not match");
    }

    setLoading(true);
    const email = localStorage.getItem('resetEmail');

    try {
      const res = await fetch('https://pos-backend-production-5364.up.railway.app/api/admin/update-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to update password');
      }

      localStorage.removeItem('resetEmail');
      alert('Password updated');
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#033a45] px-4 animate-fadeIn">
      <form
        className="bg-[#04424f] w-full max-w-md p-8 rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
        onSubmit={handleSubmit}
      >
        <h2 className="text-3xl font-bold text-center text-[#c0e640] mb-6">
          Enter New Password
        </h2>

        {/* New Password */}
        <div className="mb-5 relative">
          <label className="block text-sm font-medium text-[#c0e640] mb-2">
            New Password
          </label>
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-4 py-3 pr-12 bg-[#022f36] text-white border border-[#c0e640] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c0e640] placeholder:text-gray-400"
            required
          />
          <span
            className="absolute top-[42px] right-4 text-[#c0e640] cursor-pointer select-none"
            onClick={() => setShowPassword(!showPassword)}
            title={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? '👁️‍🗨️' : '👁️'}
          </span>
        </div>

        {/* Confirm Password */}
        <div className="mb-5 relative">
          <label className="block text-sm font-medium text-[#c0e640] mb-2">
            Confirm Password
          </label>
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-4 py-3 pr-12 bg-[#022f36] text-white border border-[#c0e640] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c0e640] placeholder:text-gray-400"
            required
          />
          <span
            className="absolute top-[42px] right-4 text-[#c0e640] cursor-pointer select-none"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            title={showConfirmPassword ? 'Hide password' : 'Show password'}
          >
            {showConfirmPassword ? '👁️‍🗨️' : '👁️'}
          </span>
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
          {loading ? 'Updating...' : 'Update Password'}
        </button>

        <div className="mt-4 text-center">
          <a
            href="/login"
            className="text-sm text-[#c0e640] hover:underline transition duration-200"
          >
            Back to Login
          </a>
        </div>
      </form>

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
