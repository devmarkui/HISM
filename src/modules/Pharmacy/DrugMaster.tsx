import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Pill, Search, Plus, Edit, Trash2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';
import { canCreate, canEdit, canDelete } from '../../config/permissions';

interface DrugMasterProps {
  user: User;
}

interface Drug {
  id: string;
  name: string;
  genericName: string;
  category: string;
  manufacturer: string;
  unitType: string;
  reorderLevel: number;
  currentStock: number;
  status: 'active' | 'inactive';
}

const mockDrugs: Drug[] = [
  { id: 'D001', name: 'Amoxicillin 500mg', genericName: 'Amoxicillin', category: 'Antibiotics', manufacturer: 'PharmaCo', unitType: 'Capsule', reorderLevel: 100, currentStock: 450, status: 'active' },
  { id: 'D002', name: 'Paracetamol 650mg', genericName: 'Paracetamol', category: 'Analgesics', manufacturer: 'MediLab', unitType: 'Tablet', reorderLevel: 200, currentStock: 850, status: 'active' },
  { id: 'D003', name: 'Metformin 500mg', genericName: 'Metformin', category: 'Antidiabetic', manufacturer: 'DiabCare', unitType: 'Tablet', reorderLevel: 150, currentStock: 280, status: 'active' },
  { id: 'D004', name: 'Atorvastatin 20mg', genericName: 'Atorvastatin', category: 'Statins', manufacturer: 'CardioMed', unitType: 'Tablet', reorderLevel: 100, currentStock: 75, status: 'active' },
  { id: 'D005', name: 'Lisinopril 10mg', genericName: 'Lisinopril', category: 'ACE Inhibitors', manufacturer: 'HeartCare', unitType: 'Tablet', reorderLevel: 80, currentStock: 195, status: 'active' },
];

export default function DrugMaster({ user }: DrugMasterProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedDrug, setSelectedDrug] = useState<Drug | null>(null);
  
  const canCreateDrug = canCreate(user.role, 'pharmacy');
  const canEditDrug = canEdit(user.role, 'pharmacy');
  const canDeleteDrug = canDelete(user.role, 'pharmacy');

  const filteredDrugs = mockDrugs.filter(drug =>
    drug.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    drug.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    drug.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getLowStockWarning = (drug: Drug) => {
    if (drug.currentStock < drug.reorderLevel) {
      return { show: true, level: 'critical', message: 'Below reorder level' };
    }
    if (drug.currentStock < drug.reorderLevel * 1.5) {
      return { show: true, level: 'warning', message: 'Low stock' };
    }
    return { show: false, level: '', message: '' };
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Drug Master</h1>
            <p className="text-gray-600">Manage drug inventory and specifications</p>
          </div>
          {canCreateDrug && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add New Drug
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Total Drugs</p>
          <p className="text-3xl font-bold text-gray-900">{mockDrugs.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Active Drugs</p>
          <p className="text-3xl font-bold text-green-600">
            {mockDrugs.filter(d => d.status === 'active').length}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Low Stock Items</p>
          <p className="text-3xl font-bold text-orange-600">
            {mockDrugs.filter(d => d.currentStock < d.reorderLevel).length}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Categories</p>
          <p className="text-3xl font-bold text-purple-600">
            {new Set(mockDrugs.map(d => d.category)).size}
          </p>
        </motion.div>
      </div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6"
      >
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by drug name, generic name, or category..."
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </motion.div>

      {/* Drug List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Drug Inventory</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Drug ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Drug Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Generic Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Unit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Reorder Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredDrugs.map((drug, index) => {
                const stockWarning = getLowStockWarning(drug);
                return (
                  <motion.tr
                    key={drug.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.03 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{drug.id}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Pill className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-gray-900">{drug.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{drug.genericName}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-700 rounded">
                        {drug.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{drug.unitType}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-semibold ${
                          stockWarning.level === 'critical' ? 'text-red-600' :
                          stockWarning.level === 'warning' ? 'text-orange-600' :
                          'text-green-600'
                        }`}>
                          {drug.currentStock}
                        </span>
                        {stockWarning.show && (
                          <AlertCircle className={`w-4 h-4 ${
                            stockWarning.level === 'critical' ? 'text-red-600' : 'text-orange-600'
                          }`} />
                        )}
                      </div>
                      {stockWarning.show && (
                        <p className={`text-xs mt-1 ${
                          stockWarning.level === 'critical' ? 'text-red-600' : 'text-orange-600'
                        }`}>
                          {stockWarning.message}
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{drug.reorderLevel}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded ${
                        drug.status === 'active' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {drug.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {canEditDrug && (
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            onClick={() => setSelectedDrug(drug)}
                          >
                            <Edit className="w-4 h-4" />
                          </motion.button>
                        )}
                        {canDeleteDrug && (
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            onClick={() => toast.error('Delete functionality - Backend integration needed')}
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Add/Edit Form Modal Placeholder */}
      <AnimatePresence>
        {(showAddForm || selectedDrug) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => {
              setShowAddForm(false);
              setSelectedDrug(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl p-6 max-w-2xl w-full"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {selectedDrug ? 'Edit Drug' : 'Add New Drug'}
              </h2>
              <p className="text-gray-600 mb-4">
                Drug master form would appear here with all fields for creating/editing drug entries.
              </p>
              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setSelectedDrug(null);
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    toast.success(selectedDrug ? 'Drug updated!' : 'Drug added!');
                    setShowAddForm(false);
                    setSelectedDrug(null);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {selectedDrug ? 'Update' : 'Add'} Drug
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
