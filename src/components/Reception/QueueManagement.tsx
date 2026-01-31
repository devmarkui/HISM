import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Clock, CheckCircle2, XCircle, User, Printer } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface QueueItem {
  id: string;
  tokenNumber: number;
  patientName: string;
  patientId: string;
  department: string;
  status: 'waiting' | 'in-progress' | 'completed' | 'cancelled';
  checkInTime: string;
  priority: 'normal' | 'urgent';
}

const mockQueue: QueueItem[] = [
  { id: '1', tokenNumber: 101, patientName: 'John Doe', patientId: 'P001', department: 'General', status: 'in-progress', checkInTime: '09:00 AM', priority: 'normal' },
  { id: '2', tokenNumber: 102, patientName: 'Jane Smith', patientId: 'P002', department: 'Cardiology', status: 'waiting', checkInTime: '09:15 AM', priority: 'urgent' },
  { id: '3', tokenNumber: 103, patientName: 'Bob Johnson', patientId: 'P003', department: 'Orthopedics', status: 'waiting', checkInTime: '09:30 AM', priority: 'normal' },
  { id: '4', tokenNumber: 104, patientName: 'Alice Brown', patientId: 'P004', department: 'General', status: 'waiting', checkInTime: '09:45 AM', priority: 'normal' },
  { id: '5', tokenNumber: 105, patientName: 'Charlie Wilson', patientId: 'P005', department: 'Pediatrics', status: 'waiting', checkInTime: '10:00 AM', priority: 'normal' },
];

export default function QueueManagement() {
  const [queue, setQueue] = useState<QueueItem[]>(mockQueue);
  const [nextToken, setNextToken] = useState(106);
  const [showTokenModal, setShowTokenModal] = useState(false);
  const [newToken, setNewToken] = useState<number | null>(null);

  const generateToken = () => {
    const token = nextToken;
    setNewToken(token);
    setNextToken(prev => prev + 1);
    setShowTokenModal(true);
    toast.success(`Token ${token} generated!`);

    // Auto-hide modal after 3 seconds
    setTimeout(() => {
      setShowTokenModal(false);
      setNewToken(null);
    }, 3000);
  };

  const updateStatus = (id: string, status: QueueItem['status']) => {
    setQueue(prev => prev.map(item =>
      item.id === id ? { ...item, status } : item
    ));
    toast.success('Status updated');
  };

  const getStatusColor = (status: QueueItem['status']) => {
    switch (status) {
      case 'waiting': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'in-progress': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'completed': return 'text-green-600 bg-green-50 border-green-200';
      case 'cancelled': return 'text-red-600 bg-red-50 border-red-200';
    }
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
          <motion.button
            onClick={generateToken}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Printer className="w-5 h-5" />
            Generate Token
          </motion.button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Waiting</p>
              <p className="text-3xl font-semibold text-orange-600">{stats.waiting}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">In Progress</p>
              <p className="text-3xl font-semibold text-blue-600">{stats.inProgress}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Completed Today</p>
              <p className="text-3xl font-semibold text-green-600">{stats.completed}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Queue List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Current Queue</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Token
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Patient
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Check-in Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <AnimatePresence mode="popLayout">
                {queue.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className={`
                          w-10 h-10 rounded-lg flex items-center justify-center font-semibold
                          ${item.priority === 'urgent' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}
                        `}>
                          {item.tokenNumber}
                        </div>
                        {item.priority === 'urgent' && (
                          <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded">
                            Urgent
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium text-gray-900">{item.patientName}</div>
                        <div className="text-sm text-gray-500">{item.patientId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.department}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {item.checkInTime}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`
                        px-3 py-1 text-xs font-medium rounded-full border
                        ${getStatusColor(item.status)}
                      `}>
                        {item.status.replace('-', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {item.status === 'waiting' && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateStatus(item.id, 'in-progress')}
                            className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                          >
                            Start
                          </motion.button>
                        )}
                        {item.status === 'in-progress' && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateStatus(item.id, 'completed')}
                            className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                          >
                            Complete
                          </motion.button>
                        )}
                        {(item.status === 'waiting' || item.status === 'in-progress') && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateStatus(item.id, 'cancelled')}
                            className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                          >
                            Cancel
                          </motion.button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Token Modal */}
      <AnimatePresence>
        {showTokenModal && newToken && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full text-center shadow-2xl"
            >
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Printer className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">Token Generated</h2>
              <div className="text-7xl font-bold text-blue-600 my-8">
                {newToken}
              </div>
              <p className="text-gray-600 mb-6">Please wait for your token to be called</p>
              <motion.button
                onClick={() => setShowTokenModal(false)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Print Token
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
