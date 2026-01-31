import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Package, Calendar, AlertTriangle, TrendingDown, Filter } from 'lucide-react';
import type { User } from '../../App';

interface StockManagementProps {
  user: User;
}

interface StockItem {
  id: string;
  drugName: string;
  batchNumber: string;
  expiryDate: string;
  quantity: number;
  purchasePrice: number;
  sellingPrice: number;
  manufacturer: string;
  supplier: string;
  manufactureDate: string;
  receivedDate: string;
  status: 'active' | 'expiring-soon' | 'expired';
}

const mockStock: StockItem[] = [
  {
    id: 'ST001',
    drugName: 'Amoxicillin 500mg',
    batchNumber: 'AMX2024-001',
    expiryDate: '2026-12-31',
    quantity: 450,
    purchasePrice: 0.50,
    sellingPrice: 0.75,
    manufacturer: 'PharmaCo',
    supplier: 'MedSupply Inc',
    manufactureDate: '2024-01-15',
    receivedDate: '2024-02-01',
    status: 'active',
  },
  {
    id: 'ST002',
    drugName: 'Paracetamol 650mg',
    batchNumber: 'PCM2024-003',
    expiryDate: '2025-06-30',
    quantity: 850,
    purchasePrice: 0.20,
    sellingPrice: 0.30,
    manufacturer: 'MediLab',
    supplier: 'HealthDist Co',
    manufactureDate: '2023-12-10',
    receivedDate: '2024-01-05',
    status: 'expiring-soon',
  },
  {
    id: 'ST003',
    drugName: 'Metformin 500mg',
    batchNumber: 'MET2023-012',
    expiryDate: '2025-03-15',
    quantity: 280,
    purchasePrice: 0.35,
    sellingPrice: 0.55,
    manufacturer: 'DiabCare',
    supplier: 'MedSupply Inc',
    manufactureDate: '2023-09-20',
    receivedDate: '2023-10-15',
    status: 'expiring-soon',
  },
  {
    id: 'ST004',
    drugName: 'Atorvastatin 20mg',
    batchNumber: 'ATV2024-005',
    expiryDate: '2027-08-20',
    quantity: 75,
    purchasePrice: 1.20,
    sellingPrice: 1.80,
    manufacturer: 'CardioMed',
    supplier: 'PharmaDist',
    manufactureDate: '2024-02-10',
    receivedDate: '2024-03-01',
    status: 'active',
  },
];

export default function StockManagement({ user }: StockManagementProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'expiring-soon' | 'expired'>('all');

  const filteredStock = filterStatus === 'all' 
    ? mockStock 
    : mockStock.filter(item => item.status === filterStatus);

  const totalValue = mockStock.reduce((sum, item) => sum + (item.quantity * item.sellingPrice), 0);
  const expiringSoonCount = mockStock.filter(item => item.status === 'expiring-soon').length;
  const expiredCount = mockStock.filter(item => item.status === 'expired').length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700 border-green-300';
      case 'expiring-soon': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'expired': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getDaysUntilExpiry = (expiryDate: string) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Stock Management</h1>
        <p className="text-gray-600">Track inventory with batch and expiry control</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Stock Items</p>
            <Package className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{mockStock.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Stock Value</p>
            <TrendingDown className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-green-600">${totalValue.toFixed(2)}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Expiring Soon</p>
            <Calendar className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-orange-600">{expiringSoonCount}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Expired Items</p>
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-red-600">{expiredCount}</p>
        </motion.div>
      </div>

      {/* Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex items-center gap-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'all' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({mockStock.length})
            </button>
            <button
              onClick={() => setFilterStatus('active')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'active' 
                  ? 'bg-green-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Active ({mockStock.filter(s => s.status === 'active').length})
            </button>
            <button
              onClick={() => setFilterStatus('expiring-soon')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'expiring-soon' 
                  ? 'bg-orange-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Expiring Soon ({expiringSoonCount})
            </button>
            <button
              onClick={() => setFilterStatus('expired')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'expired' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Expired ({expiredCount})
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stock Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Stock Inventory - Batch & Expiry Tracking</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Drug Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Batch Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Quantity</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Expiry Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Days Until Expiry</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Purchase Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Selling Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Manufacturer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredStock.map((item, index) => {
                const daysUntilExpiry = getDaysUntilExpiry(item.expiryDate);
                return (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.03 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.drugName}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 font-mono">{item.batchNumber}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{item.quantity}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.expiryDate}</td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-medium ${
                        daysUntilExpiry < 90 ? 'text-red-600' :
                        daysUntilExpiry < 180 ? 'text-orange-600' :
                        'text-green-600'
                      }`}>
                        {daysUntilExpiry} days
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">${item.purchasePrice.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">${item.sellingPrice.toFixed(2)}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.manufacturer}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(item.status)}`}>
                        {item.status.toUpperCase().replace('-', ' ')}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
