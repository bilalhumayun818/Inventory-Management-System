import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // 👁️ State for toggling visibility
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(
        'https://pos-backend-production-5364.up.railway.app/api/admin/login',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      localStorage.setItem('admin', JSON.stringify(data.email));
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#033a45] px-4">
      <form
        onSubmit={handleLogin}
        className="bg-[#04424f] w-full max-w-md p-8 rounded-xl shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-center text-[#c0e640] mb-6">
          BroshTech POS Login
        </h2>

        <div className="mb-5">
          <label className="block text-sm font-medium text-[#c0e640] mb-2">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@example.com"
            className="w-full px-4 py-3 bg-[#022f36] text-white border border-[#c0e640] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c0e640]"
            required
          />
        </div>

        <div className="mb-5 relative">
          <label className="block text-sm font-medium text-[#c0e640] mb-2">
            Password
          </label>
          <input
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-4 py-3 bg-[#022f36] text-white border border-[#c0e640] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c0e640] pr-12"
            required
          />
          <span
            className="absolute top-10 right-4 text-[#c0e640] cursor-pointer select-none"
            onClick={() => setShowPassword(!showPassword)}
            title={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? '👁️‍🗨️' : '👁️'}
          </span>
        </div>

        {error && (
          <p className="text-red-400 text-sm mb-4 text-center">{error}</p>
        )}

        <button
          type="submit"
          className="w-full bg-[#c0e640] text-[#033a45] font-bold py-3 rounded-lg hover:bg-[#b5d930] transition duration-200"
          disabled={loading}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <div className="mt-4 text-center">
          <a
            href="/forgot-password"
            className="text-sm text-[#c0e640] hover:underline"
          >
            Forgot Password?
          </a>
        </div>
      </form>
    </div>
  );
}
