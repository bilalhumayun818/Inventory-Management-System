import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function EnterOtp() {
  const [otp, setOtp] = useState(new Array(6).fill(''));
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const handleChange = (element, index) => {
    const value = element.value.replace(/[^0-9]/g, '');
    if (!value) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input
    if (index < 5 && value) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      const newOtp = [...otp];
      newOtp[index] = '';
      setOtp(newOtp);

      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const email = localStorage.getItem('resetEmail');
    const finalOtp = otp.join('');

    try {
      const res = await fetch('https://pos-backend-production-5364.up.railway.app/api/admin/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp: finalOtp })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'OTP verification failed');
      }

      navigate('/enter-new-password');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#033a45] px-4 animate-fadeIn">
      <form
        onSubmit={handleSubmit}
        className="bg-[#04424f] w-full max-w-md p-8 rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.02]"
      >
        <h2 className="text-3xl font-bold text-center text-[#c0e640] mb-6">Enter OTP</h2>

        <div className="flex justify-center gap-3 mb-5">
          {otp.map((digit, idx) => (
            <input
              key={idx}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target, idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              ref={(el) => (inputRefs.current[idx] = el)}
              className="w-12 h-12 text-center text-white text-xl bg-[#022f36] border border-[#c0e640] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c0e640] transition duration-200"
            />
          ))}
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
          {loading ? 'Verifying OTP...' : 'Verify OTP'}
        </button>

        <div className="mt-4 text-center">
          <a
            href="/forgot-password"
            className="text-sm text-[#c0e640] hover:underline transition duration-200"
          >
            Resend OTP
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
