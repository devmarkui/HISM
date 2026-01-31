import React from 'react';
import { motion } from 'motion/react';
import type { User } from '../../App';

interface WardManagementProps {
  user: User;
}

export default function WardManagement({ user }: WardManagementProps) {
  return (
    <div className="max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Ward Management</h1>
        <p className="text-gray-600">Manage ward allocation and nursing care</p>
      </motion.div>
    </div>
  );
}
