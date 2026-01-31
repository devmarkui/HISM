import React from 'react';
import { motion } from 'motion/react';
import { DollarSign, Clock, CheckCircle2, TrendingUp, FileText, CreditCard, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../../App';

interface BillingProps {
  user: User;
}

export default function Billing({ user }: BillingProps) {
  const navigate = useNavigate();

  const quickActions = [
    { 
      title: 'Pending Payments', 
      icon: Clock, 
      color: 'orange', 
      count: 18,
      description: 'Process pending bills',
      path: '/billing/pending'
    },
    { 
      title: 'Cashier Operations', 
      icon: CreditCard, 
      color: 'purple', 
      count: null,
      description: 'Daily cash management',
      path: '/billing/cashier'
    },
    { 
      title: 'Generate Invoice', 
      icon: FileText, 
      color: 'blue', 
      count: null,
      description: 'Create new invoice',
      path: '/billing/invoices'
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Billing & Finance</h1>
        <p className="text-gray-600">Manage invoices, payments, and receipts</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Pending Bills</div>
            <Clock className="w-5 h-5 text-orange-600" />
          </div>
          <div className="text-3xl font-semibold text-orange-600">18</div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.05 }} 
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Paid Today</div>
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-3xl font-semibold text-green-600">45</div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.1 }} 
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Revenue Today</div>
            <DollarSign className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-3xl font-semibold text-blue-600">$12.5k</div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.15 }} 
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Overdue</div>
            <AlertCircle className="w-5 h-5 text-red-600" />
          </div>
          <div className="text-3xl font-semibold text-red-600">3</div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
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