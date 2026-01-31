import React from 'react';
import { motion } from 'motion/react';
import { TestTube, Clock, CheckCircle2, Settings, Beaker, BarChart3, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../../App';

interface LaboratoryProps {
  user: User;
}

export default function Laboratory({ user }: LaboratoryProps) {
  const navigate = useNavigate();

  const quickActions = [
    { title: 'Sample Collection', icon: TestTube, color: 'blue', count: 24, path: '/laboratory/collection', description: 'Collect and barcode samples' },
    { title: 'Test Processing', icon: Beaker, color: 'purple', count: 8, path: '/laboratory/processing', description: 'Process tests & results' },
    { title: 'Test Configuration', icon: Settings, color: 'indigo', count: null, path: '/laboratory/tests', description: 'Manage tests & packages' },
    { title: 'Quality Control', icon: BarChart3, color: 'green', count: null, path: '/laboratory/qc', description: 'QC data management' },
    { title: 'Lab Inventory', icon: Package, color: 'orange', count: null, path: '/laboratory/inventory', description: 'Stock & consumables' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Laboratory Module</h1>
        <p className="text-gray-600">Manage lab test requests, processing, and results</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Pending Tests</div>
            <Clock className="w-5 h-5 text-orange-600" />
          </div>
          <div className="text-3xl font-semibold text-orange-600">24</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">In Progress</div>
            <TestTube className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-3xl font-semibold text-blue-600">8</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-600">Completed Today</div>
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          </div>
          <div className="text-3xl font-semibold text-green-600">47</div>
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