import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Package, AlertCircle, TrendingDown, TrendingUp, Clock, Edit } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';
import { canEdit } from '../../config/permissions';

interface DepartmentStockProps {
  user: User;
}

interface StockItem {
  id: string;
  itemName: string;
  category: 'consumable' | 'equipment' | 'medication' | 'supplies';
  department: string;
  currentStock: number;
  unit: string;
  minStock: number;
  maxStock: number;
  lastRestocked: string;
  usageRate: number; // per day
  status: 'adequate' | 'low' | 'critical';
}

interface StockUsage {
  id: string;
  itemName: string;
  department: string;
  quantity: number;
  unit: string;
  usedBy: string;
  usedFor: string;
  patientId?: string;
  usedAt: string;
}

const mockStockItems: StockItem[] = [
  {
    id: 'ST001',
    itemName: 'Disposable Syringes (5ml)',
    category: 'consumable',
    department: 'Cardiology OPD',
    currentStock: 50,
    unit: 'pieces',
    minStock: 100,
    maxStock: 500,
    lastRestocked: '2025-01-25',
    usageRate: 25,
    status: 'critical',
  },
  {
    id: 'ST002',
    itemName: 'Sterile Gloves (Medium)',
    category: 'consumable',
    department: 'Cardiology OPD',
    currentStock: 150,
    unit: 'pairs',
    minStock: 100,
    maxStock: 500,
    lastRestocked: '2025-01-28',
    usageRate: 30,
    status: 'adequate',
  },
  {
    id: 'ST003',
    itemName: 'ECG Electrodes',
    category: 'consumable',
    department: 'Cardiology OPD',
    currentStock: 80,
    unit: 'pieces',
    minStock: 50,
    maxStock: 300,
    lastRestocked: '2025-01-26',
    usageRate: 15,
    status: 'adequate',
  },
  {
    id: 'ST004',
    itemName: 'Cotton Swabs',
    category: 'supplies',
    department: 'General OPD',
    currentStock: 200,
    unit: 'pieces',
    minStock: 150,
    maxStock: 1000,
    lastRestocked: '2025-01-27',
    usageRate: 40,
    status: 'adequate',
  },
  {
    id: 'ST005',
    itemName: 'Bandages (Assorted)',
    category: 'supplies',
    department: 'Orthopedics OPD',
    currentStock: 45,
    unit: 'rolls',
    minStock: 50,
    maxStock: 200,
    lastRestocked: '2025-01-20',
    usageRate: 8,
    status: 'low',
  },
];

const mockStockUsage: StockUsage[] = [
  {
    id: 'US001',
    itemName: 'Disposable Syringes (5ml)',
    department: 'Cardiology OPD',
    quantity: 2,
    unit: 'pieces',
    usedBy: 'Nurse Sarah',
    usedFor: 'Blood sample collection',
    patientId: 'P001',
    usedAt: '2025-01-29 10:30',
  },
  {
    id: 'US002',
    itemName: 'ECG Electrodes',
    department: 'Cardiology OPD',
    quantity: 10,
    unit: 'pieces',
    usedBy: 'Dr. Michael Chen',
    usedFor: 'ECG procedure',
    patientId: 'P002',
    usedAt: '2025-01-29 09:45',
  },
  {
    id: 'US003',
    itemName: 'Sterile Gloves (Medium)',
    department: 'Cardiology OPD',
    quantity: 4,
    unit: 'pairs',
    usedBy: 'Nurse John',
    usedFor: 'Minor procedure',
    patientId: 'P003',
    usedAt: '2025-01-29 11:15',
  },
];

export default function DepartmentStock({ user }: DepartmentStockProps) {
  const [activeTab, setActiveTab] = useState<'stock' | 'usage'>('stock');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'critical' | 'low' | 'adequate'>('all');

  const canManageStock = canEdit(user.role, 'opd-consultation');

  const departments = Array.from(new Set(mockStockItems.map(item => item.department)));

  const filteredStock = mockStockItems.filter(item => {
    const matchesDept = selectedDepartment === 'all' || item.department === selectedDepartment;
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    return matchesDept && matchesStatus;
  });

  const filteredUsage = selectedDepartment === 'all'
    ? mockStockUsage
    : mockStockUsage.filter(usage => usage.department === selectedDepartment);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-100 text-red-700 border-red-300';
      case 'low': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'adequate': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStockPercentage = (item: StockItem) => {
    return (item.currentStock / item.maxStock) * 100;
  };

  const stats = {
    total: mockStockItems.length,
    critical: mockStockItems.filter(i => i.status === 'critical').length,
    low: mockStockItems.filter(i => i.status === 'low').length,
    adequate: mockStockItems.filter(i => i.status === 'adequate').length,
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Department Stock & Consumables</h1>
        <p className="text-gray-600">Track consumables and department stock usage</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Items</p>
              <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
            </div>
            <Package className="w-10 h-10 text-blue-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Critical Stock</p>
              <p className="text-3xl font-bold text-red-600">{stats.critical}</p>
            </div>
            <AlertCircle className="w-10 h-10 text-red-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Low Stock</p>
              <p className="text-3xl font-bold text-orange-600">{stats.low}</p>
            </div>
            <TrendingDown className="w-10 h-10 text-orange-600 opacity-20" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Adequate</p>
              <p className="text-3xl font-bold text-green-600">{stats.adequate}</p>
            </div>
            <TrendingUp className="w-10 h-10 text-green-600 opacity-20" />
          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('stock')}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'stock'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          Current Stock
        </button>
        <button
          onClick={() => setActiveTab('usage')}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'usage'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          Usage Log
        </button>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700 mb-2 block">Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          {activeTab === 'stock' && (
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700 mb-2 block">Stock Status</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilterStatus('critical')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === 'critical' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Critical
                </button>
                <button
                  onClick={() => setFilterStatus('low')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filterStatus === 'low' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Low
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Stock Tab */}
      {activeTab === 'stock' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Stock Items ({filteredStock.length})</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {filteredStock.map((item, index) => {
              const stockPercent = getStockPercentage(item);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="p-6 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{item.itemName}</h3>
                        <p className="text-sm text-gray-600">{item.department}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(item.status)}`}>
                      {item.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-gray-600">Current Stock</p>
                      <p className="text-sm font-semibold text-gray-900">{item.currentStock} {item.unit}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Min / Max</p>
                      <p className="text-sm font-medium text-gray-900">{item.minStock} / {item.maxStock}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Usage Rate</p>
                      <p className="text-sm font-medium text-gray-900">{item.usageRate} / day</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Last Restocked</p>
                      <p className="text-sm font-medium text-gray-900">{item.lastRestocked}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Category</p>
                      <p className="text-sm font-medium text-gray-900 capitalize">{item.category}</p>
                    </div>
                  </div>

                  {/* Stock Level Bar */}
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Stock Level</span>
                      <span>{stockPercent.toFixed(0)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          item.status === 'critical' ? 'bg-red-500' :
                          item.status === 'low' ? 'bg-orange-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${stockPercent}%` }}
                      />
                    </div>
                  </div>

                  {canManageStock && (
                    <div className="flex gap-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => toast.info('Restock functionality - Backend integration needed')}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                      >
                        Request Restock
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </motion.button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Usage Tab */}
      {activeTab === 'usage' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Usage ({filteredUsage.length})</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {filteredUsage.map((usage, index) => (
              <motion.div
                key={usage.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{usage.itemName}</h3>
                  <span className="text-sm font-bold text-blue-600">{usage.quantity} {usage.unit}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-gray-600">Used By</p>
                    <p className="font-medium text-gray-900">{usage.usedBy}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Used For</p>
                    <p className="font-medium text-gray-900">{usage.usedFor}</p>
                  </div>
                  {usage.patientId && (
                    <div>
                      <p className="text-xs text-gray-600">Patient</p>
                      <p className="font-medium text-gray-900">{usage.patientId}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-xs text-gray-600">Time</p>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-gray-500" />
                      <p className="font-medium text-gray-900">{usage.usedAt}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
