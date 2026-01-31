import React from 'react';
import { motion } from 'motion/react';
import { Pill, Clock, CheckCircle2, Package, FileText, AlertTriangle, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../../App';

interface PharmacyProps {
  user: User;
}

export default function Pharmacy({ user }: PharmacyProps) {
  const navigate = useNavigate();

  const quickActions = [
    { title: 'Prescription Queue', icon: Pill, color: 'blue', count: 31, path: '/pharmacy/queue', description: 'Process prescriptions' },
    { title: 'Drug Master', icon: Package, color: 'purple', count: null, path: '/pharmacy/drugs', description: 'Manage drug inventory' },
    { title: 'Stock Management', icon: TrendingUp, color: 'green', count: null, path: '/pharmacy/stock', description: 'Batch & expiry tracking' },
    { title: 'Purchase Orders', icon: FileText, color: 'indigo', count: null, path: '/pharmacy/purchase-orders', description: 'PO & GRN management' },
    { title: 'Disposal & Expiry', icon: AlertTriangle, color: 'orange', count: 5, path: '/pharmacy/disposal', description: 'Manage disposal' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Pharmacy Module</h1>
        <p className="text-gray-600">Manage prescriptions, inventory, and dispensing</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Pending Prescriptions</div>
            <Clock className="w-5 h-5 text-orange-600" />
          </div>
          <div className="text-3xl font-semibold text-orange-600">31</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Being Dispensed</div>
            <Pill className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-3xl font-semibold text-blue-600">12</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Dispensed Today</div>
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-3xl font-semibold text-green-600">89</div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + index * 0.05 }}
              onClick={() => navigate(action.path)}
              whileHover={{ scale: 1.02, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-all"
            >
              <div className={`w-12 h-12 bg-${action.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                <Icon className={`w-6 h-6 text-${action.color}-600`} />
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{action.title}</h3>
                {action.count !== null && (
                  <span className={`px-3 py-1 text-sm font-bold rounded-full bg-${action.color}-100 text-${action.color}-700`}>
                    {action.count}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600">{action.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}