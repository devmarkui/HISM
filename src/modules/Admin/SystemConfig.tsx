import React from 'react';
import { motion } from 'motion/react';
import type { User } from '../../App';

interface SystemConfigProps {
  user: User;
}

export default function SystemConfig({ user }: SystemConfigProps) {
  return (
    <div className="max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">System Configuration</h1>
        <p className="text-gray-600">Configure system settings and preferences</p>
      </motion.div>
    </div>
  );
}
