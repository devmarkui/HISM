import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Activity, User, Lock, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';

interface LoginProps {
  onLogin: (user: UserType) => void;
}

// Mock users for demo
const mockUsers = [
  { id: '1', name: 'Sarah Johnson', role: 'receptionist' as const, username: 'reception', password: 'demo' },
  { id: '2', name: 'Dr. Michael Chen', role: 'doctor' as const, username: 'doctor', password: 'demo' },
  { id: '3', name: 'Emily Martinez', role: 'nurse' as const, username: 'nurse', password: 'demo' },
  { id: '4', name: 'James Wilson', role: 'lab' as const, username: 'lab', password: 'demo' },
  { id: '5', name: 'Lisa Anderson', role: 'pharmacist' as const, username: 'pharmacy', password: 'demo' },
  { id: '6', name: 'Admin User', role: 'admin' as const, username: 'admin', password: 'demo' },
];

export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    const user = mockUsers.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      toast.success(`Welcome, ${user.name}!`);
      onLogin({ id: user.id, name: user.name, role: user.role });
    } else {
      setError('Invalid username or password');
      setIsLoading(false);
    }
  };

  const quickLogin = (role: string) => {
    const user = mockUsers.find(u => u.role === role);
    if (user) {
      setUsername(user.username);
      setPassword(user.password);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl mb-4"
          >
            <Activity className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">
            Hospital Management System
          </h1>
          <p className="text-gray-600">Sign in to access your dashboard</p>
        </div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-8"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p className="text-sm">{error}</p>
              </motion.div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Enter your username"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </motion.button>
          </form>

          {/* Quick Login Demo */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-3 text-center">Quick Demo Login:</p>
            <div className="grid grid-cols-3 gap-2">
              {['receptionist', 'doctor', 'nurse', 'lab', 'pharmacist', 'admin'].map((role) => (
                <motion.button
                  key={role}
                  onClick={() => quickLogin(role)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-2 text-xs bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors capitalize"
                >
                  {role}
                </motion.button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-3 text-center">
              All demo accounts use password: <span className="font-mono font-semibold">demo</span>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
