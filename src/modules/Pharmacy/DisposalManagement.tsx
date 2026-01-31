import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trash2, AlertTriangle, Calendar, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';

interface DisposalManagementProps {
  user: User;
}

interface DisposalItem {
  id: string;
  drugName: string;
  batchNumber: string;
  expiryDate: string;
  quantity: number;
  reason: 'expired' | 'damaged' | 'recalled' | 'near-expiry';
  disposalDate: string;
  disposedBy: string;
  witnessedBy?: string;
  status: 'pending' | 'disposed' | 'verified';
  disposalMethod?: string;
  estimatedLoss: number;
}

const mockDisposalItems: DisposalItem[] = [
  {
    id: 'DIS001',
    drugName: 'Aspirin 75mg',
    batchNumber: 'ASP2022-008',
    expiryDate: '2024-12-31',
    quantity: 150,
    reason: 'expired',
    disposalDate: '2025-01-15',
    disposedBy: 'Sarah Pharmacist',
    witnessedBy: 'John Admin',
    status: 'disposed',
    disposalMethod: 'Incineration',
    estimatedLoss: 22.50,
  },
  {
    id: 'DIS002',
    drugName: 'Ibuprofen 400mg',
    batchNumber: 'IBU2023-012',
    expiryDate: '2025-02-28',
    quantity: 85,
    reason: 'near-expiry',
    disposalDate: '2025-01-29',
    disposedBy: 'Sarah Pharmacist',
    status: 'pending',
    estimatedLoss: 17.00,
  },
  {
    id: 'DIS003',
    drugName: 'Amoxicillin 500mg',
    batchNumber: 'AMX2023-004',
    expiryDate: '2025-06-30',
    quantity: 50,
    reason: 'damaged',
    disposalDate: '2025-01-20',
    disposedBy: 'Sarah Pharmacist',
    witnessedBy: 'Mike Supervisor',
    status: 'verified',
    disposalMethod: 'Chemical Treatment',
    estimatedLoss: 25.00,
  },
];

export default function DisposalManagement({ user }: DisposalManagementProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'disposed' | 'verified'>('all');

  const filteredItems = filterStatus === 'all'
    ? mockDisposalItems
    : mockDisposalItems.filter(item => item.status === filterStatus);

  const totalLoss = mockDisposalItems.reduce((sum, item) => sum + item.estimatedLoss, 0);
  const pendingCount = mockDisposalItems.filter(item => item.status === 'pending').length;

  const getReasonColor = (reason: string) => {
    switch (reason) {
      case 'expired': return 'bg-red-100 text-red-700 border-red-300';
      case 'near-expiry': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'damaged': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'recalled': return 'bg-purple-100 text-purple-700 border-purple-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'disposed': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'verified': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Disposal & Expiry Management</h1>
        <p className="text-gray-600">Track and manage expired and damaged drug disposal</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Pending Disposal</p>
            <AlertTriangle className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-orange-600">{pendingCount}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Disposed</p>
            <Trash2 className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{mockDisposalItems.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Estimated Loss</p>
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-red-600">${totalLoss.toFixed(2)}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Verified</p>
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-green-600">
            {mockDisposalItems.filter(item => item.status === 'verified').length}
          </p>
        </motion.div>
      </div>

      {/* Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({mockDisposalItems.length})
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'pending'
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Pending ({pendingCount})
            </button>
            <button
              onClick={() => setFilterStatus('disposed')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'disposed'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Disposed ({mockDisposalItems.filter(i => i.status === 'disposed').length})
            </button>
            <button
              onClick={() => setFilterStatus('verified')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'verified'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Verified ({mockDisposalItems.filter(i => i.status === 'verified').length})
            </button>
          </div>
        </div>
      </motion.div>

      {/* Disposal Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Disposal Records</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Drug Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Batch Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Expiry Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Quantity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Reason</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Disposal Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Disposed By</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Method</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Loss</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredItems.map((item, index) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.03 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.drugName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-mono">{item.batchNumber}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.expiryDate}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{item.quantity}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded border ${getReasonColor(item.reason)}`}>
                      {item.reason.toUpperCase().replace('-', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.disposalDate}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    <div>{item.disposedBy}</div>
                    {item.witnessedBy && (
                      <div className="text-xs text-gray-500">Witness: {item.witnessedBy}</div>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.disposalMethod || '-'}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-red-600">${item.estimatedLoss.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(item.status)}`}>
                      {item.status.toUpperCase()}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
