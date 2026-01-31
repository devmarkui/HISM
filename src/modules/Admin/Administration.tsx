import React from 'react';
import { motion } from 'motion/react';
import { Settings, Users, BarChart3, Shield } from 'lucide-react';
import type { User } from '../../App';

interface AdministrationProps {
  user: User;
}

export default function Administration({ user }: AdministrationProps) {
  return (
    <div className="max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Administration</h1>
        <p className="text-gray-600">System configuration and analytics</p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <Users className="w-12 h-12 text-blue-600 mb-4 opacity-20" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">47</div>
          <div className="text-sm text-gray-600">Total Staff</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <Shield className="w-12 h-12 text-green-600 mb-4 opacity-20" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">6</div>
          <div className="text-sm text-gray-600">User Roles</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <BarChart3 className="w-12 h-12 text-purple-600 mb-4 opacity-20" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">25</div>
          <div className="text-sm text-gray-600">Reports</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <Settings className="w-12 h-12 text-gray-600 mb-4 opacity-20" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">Active</div>
          <div className="text-sm text-gray-600">System Status</div>
        </motion.div>
      </div>
    </div>
  );
}
