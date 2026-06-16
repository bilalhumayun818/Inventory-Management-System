import React, { useState, useEffect } from 'react';

export default function UpdateProfile() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('https://pos-backend-production-5364.up.railway.app/api/admin/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentEmail: email,
          currentPassword: password,
          newEmail,
          newPassword,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed');
      setMessage('Profile updated successfully!');
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#033a45] px-4">
      <form
        onSubmit={handleUpdate}
        className="bg-[#04424f] w-full max-w-md p-8 rounded-xl shadow-2xl"
      >
        <h2 className="text-2xl font-bold text-center text-[#c0e640] mb-6">
          Update Admin Profile
        </h2>

        <div className="mb-4">
          <label className="text-[#c0e640] text-sm mb-1 block">Current Email</label>
          <input
            type="email"
            required
            className="w-full p-2 rounded bg-[#022f36] border border-[#c0e640] text-white"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="text-[#c0e640] text-sm mb-1 block">Current Password</label>
          <input
            type="password"
            required
            className="w-full p-2 rounded bg-[#022f36] border border-[#c0e640] text-white"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="text-[#c0e640] text-sm mb-1 block">New Email</label>
          <input
            type="email"
            required
            className="w-full p-2 rounded bg-[#022f36] border border-[#c0e640] text-white"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="text-[#c0e640] text-sm mb-1 block">New Password</label>
          <input
            type="password"
            required
            className="w-full p-2 rounded bg-[#022f36] border border-[#c0e640] text-white"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#c0e640] text-[#033a45] font-bold py-2 rounded hover:bg-[#b5d930]"
        >
          Update
        </button>

        {message && (
          <p className="text-center mt-4 text-sm text-white">{message}</p>
        )}
      </form>
    </div>
  );
}
