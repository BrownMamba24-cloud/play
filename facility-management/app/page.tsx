'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { users } from '@/lib/data';
import { UserRole } from '@/types';

export default function LoginPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<UserRole | ''>('');
  const [selectedUser, setSelectedUser] = useState('');

  const handleLogin = () => {
    if (selectedUser && selectedRole) {
      localStorage.setItem('currentUser', selectedUser);
      router.push(`/${selectedRole}`);
    }
  };

  const roleUsers = selectedRole ? users.filter(u => u.role === selectedRole) : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4">
              <span className="text-3xl">🏢</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Facility Management
            </h1>
            <p className="text-gray-600">
              Select your role to access the dashboard
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Role
              </label>
              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={() => {
                    setSelectedRole('reporter');
                    setSelectedUser('');
                  }}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    selectedRole === 'reporter'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">👨‍🏫</span>
                    <div>
                      <div className="font-semibold text-gray-900">Reporter</div>
                      <div className="text-sm text-gray-600">Teachers / Staff</div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setSelectedRole('technician');
                    setSelectedUser('');
                  }}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    selectedRole === 'technician'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🔧</span>
                    <div>
                      <div className="font-semibold text-gray-900">Technician</div>
                      <div className="text-sm text-gray-600">Maintenance Team</div>
                    </div>
                  </div>
                </button>

                <button
                  onClick={() => {
                    setSelectedRole('admin');
                    setSelectedUser('');
                  }}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    selectedRole === 'admin'
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">👔</span>
                    <div>
                      <div className="font-semibold text-gray-900">Admin</div>
                      <div className="text-sm text-gray-600">Manager / Administrator</div>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {selectedRole && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select User
                </label>
                <select
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
                >
                  <option value="">Choose a user...</option>
                  {roleUsers.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.email})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              onClick={handleLogin}
              disabled={!selectedUser || !selectedRole}
              className="w-full py-3 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              Access Dashboard
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Demo System - Select any user to explore the dashboard
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
