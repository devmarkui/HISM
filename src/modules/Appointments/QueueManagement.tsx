import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Clock, CheckCircle2, Printer, Calendar } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';
import { canCreate, canEdit } from '../../config/permissions';

interface QueueManagementProps {
  user: User;
}

interface QueueItem {
  id: string;
  tokenNumber: number;
  patientName: string;
  patientId: string;
  department: string;
  status: 'waiting' | 'in-progress' | 'completed';
  checkInTime: string;
}

const mockQueue: QueueItem[] = [
  { id: '1', tokenNumber: 101, patientName: 'John Doe', patientId: 'P001', department: 'General', status: 'in-progress', checkInTime: '09:00 AM' },
  { id: '2', tokenNumber: 102, patientName: 'Jane Smith', patientId: 'P002', department: 'Cardiology', status: 'waiting', checkInTime: '09:15 AM' },
  { id: '3', tokenNumber: 103, patientName: 'Bob Johnson', patientId: 'P003', department: 'Orthopedics', status: 'waiting', checkInTime: '09:30 AM' },
];

export default function QueueManagement({ user }: QueueManagementProps) {
  const [queue, setQueue] = useState<QueueItem[]>(mockQueue);
  const [nextToken, setNextToken] = useState(104);
  const canCreateToken = canCreate(user.role, 'appointments');
  const canUpdateQueue = canEdit(user.role, 'appointments');

  const generateToken = () => {
    if (!canCreateToken) {
      toast.error('You don\'t have permission to generate tokens');
      return;
    }
    toast.success(`Token ${nextToken} generated!`);
    setNextToken(prev => prev + 1);
  };

  const updateStatus = (id: string, status: QueueItem['status']) => {
    if (!canUpdateQueue) {
      toast.error('You don\'t have permission to update queue');
      return;
    }
    setQueue(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    toast.success('Status updated');
  };

  const stats = {
    waiting: queue.filter(q => q.status === 'waiting').length,
    inProgress: queue.filter(q => q.status === 'in-progress').length,
    completed: queue.filter(q => q.status === 'completed').length,
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Queue Management</h1>
            <p className="text-gray-600">Monitor and manage patient queue</p>
          </div>
          {canCreateToken && (
            <motion.button
              onClick={generateToken}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <Printer className="w-5 h-5" />
              Generate Token
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Waiting</p>
              <p className="text-3xl font-semibold text-orange-600">{stats.waiting}</p>
            </div>
            <Clock className="w-12 h-12 text-orange-600 opacity-20" />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">In Progress</p>
              <p className="text-3xl font-semibold text-blue-600">{stats.inProgress}</p>
            </div>
            <Users className="w-12 h-12 text-blue-600 opacity-20" />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Completed</p>
              <p className="text-3xl font-semibold text-green-600">{stats.completed}</p>
            </div>
            <CheckCircle2 className="w-12 h-12 text-green-600 opacity-20" />
          </div>
        </motion.div>
      </div>

      {/* Queue List */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Current Queue</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {queue.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-6 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center font-semibold text-blue-700">
                    {item.tokenNumber}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.patientName}</h3>
                    <p className="text-sm text-gray-600">{item.patientId} • {item.department} • {item.checkInTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                    item.status === 'waiting' ? 'bg-orange-100 text-orange-700' :
                    item.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {item.status}
                  </span>
                  {canUpdateQueue && item.status !== 'completed' && (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => updateStatus(item.id, item.status === 'waiting' ? 'in-progress' : 'completed')}
                      className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      {item.status === 'waiting' ? 'Start' : 'Complete'}
                    </motion.button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
