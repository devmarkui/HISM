import React from 'react';
import { motion } from 'motion/react';
import { Bed, Users, Activity } from 'lucide-react';
import type { User } from '../../App';

interface IPDWardProps {
  user: User;
}

export default function IPDWard({ user }: IPDWardProps) {
  return (
    <div className="max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">IPD / Ward Management</h1>
        <p className="text-gray-600">Inpatient admissions and ward management</p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <Bed className="w-12 h-12 text-blue-600 mb-4 opacity-20" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">78%</div>
          <div className="text-sm text-gray-600">Bed Occupancy</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <Users className="w-12 h-12 text-green-600 mb-4 opacity-20" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">47</div>
          <div className="text-sm text-gray-600">Admitted Patients</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <Activity className="w-12 h-12 text-orange-600 mb-4 opacity-20" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">12</div>
          <div className="text-sm text-gray-600">Critical Care</div>
        </motion.div>
      </div>
    </div>
  );
}
