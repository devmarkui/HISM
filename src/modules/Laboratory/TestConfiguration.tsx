import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TestTube, Plus, Edit, Package, DollarSign, Clock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';
import { canCreate, canEdit } from '../../config/permissions';

interface TestConfigurationProps {
  user: User;
}

interface Test {
  id: string;
  testCode: string;
  testName: string;
  category: string;
  department: string;
  sampleType: string;
  sampleVolume: string;
  container: string;
  method: string;
  turnaroundTime: string;
  price: number;
  normalRange?: string;
  units?: string;
  status: 'active' | 'inactive';
}

interface TestPackage {
  id: string;
  packageCode: string;
  packageName: string;
  tests: string[];
  price: number;
  discountPercent: number;
  status: 'active' | 'inactive';
}

const mockTests: Test[] = [
  {
    id: 'T001',
    testCode: 'CBC',
    testName: 'Complete Blood Count',
    category: 'Hematology',
    department: 'Clinical Pathology',
    sampleType: 'Blood',
    sampleVolume: '2ml',
    container: 'EDTA tube (Purple top)',
    method: 'Automated Hematology Analyzer',
    turnaroundTime: '2 hours',
    price: 30.00,
    normalRange: 'Multiple parameters',
    units: 'Various',
    status: 'active',
  },
  {
    id: 'T002',
    testCode: 'LIPID',
    testName: 'Lipid Profile',
    category: 'Clinical Chemistry',
    department: 'Biochemistry',
    sampleType: 'Serum',
    sampleVolume: '3ml',
    container: 'SST tube (Gold top)',
    method: 'Enzymatic Colorimetric',
    turnaroundTime: '4 hours',
    price: 45.00,
    normalRange: 'Cholesterol: <200 mg/dL',
    units: 'mg/dL',
    status: 'active',
  },
  {
    id: 'T003',
    testCode: 'HBA1C',
    testName: 'Glycated Hemoglobin (HbA1c)',
    category: 'Clinical Chemistry',
    department: 'Biochemistry',
    sampleType: 'Blood',
    sampleVolume: '2ml',
    container: 'EDTA tube (Purple top)',
    method: 'HPLC',
    turnaroundTime: '6 hours',
    price: 35.00,
    normalRange: '4.0-5.6%',
    units: '%',
    status: 'active',
  },
  {
    id: 'T004',
    testCode: 'TSH',
    testName: 'Thyroid Stimulating Hormone',
    category: 'Immunology',
    department: 'Immunology',
    sampleType: 'Serum',
    sampleVolume: '2ml',
    container: 'SST tube (Gold top)',
    method: 'Chemiluminescence',
    turnaroundTime: '8 hours',
    price: 40.00,
    normalRange: '0.4-4.0 mIU/L',
    units: 'mIU/L',
    status: 'active',
  },
  {
    id: 'T005',
    testCode: 'URINE',
    testName: 'Urine Analysis (Complete)',
    category: 'Clinical Pathology',
    department: 'Clinical Pathology',
    sampleType: 'Urine',
    sampleVolume: '10ml',
    container: 'Sterile urine container',
    method: 'Dipstick + Microscopy',
    turnaroundTime: '1 hour',
    price: 20.00,
    status: 'active',
  },
];

const mockPackages: TestPackage[] = [
  {
    id: 'PKG001',
    packageCode: 'DIABETIC',
    packageName: 'Diabetic Panel',
    tests: ['Fasting Blood Sugar', 'HbA1c', 'Lipid Profile'],
    price: 100.00,
    discountPercent: 15,
    status: 'active',
  },
  {
    id: 'PKG002',
    packageCode: 'CARDIAC',
    packageName: 'Cardiac Risk Profile',
    tests: ['Lipid Profile', 'CRP', 'Troponin-I'],
    price: 120.00,
    discountPercent: 20,
    status: 'active',
  },
  {
    id: 'PKG003',
    packageCode: 'THYROID',
    packageName: 'Thyroid Function Tests',
    tests: ['TSH', 'T3', 'T4'],
    price: 90.00,
    discountPercent: 10,
    status: 'active',
  },
];

export default function TestConfiguration({ user }: TestConfigurationProps) {
  const [activeTab, setActiveTab] = useState<'tests' | 'packages'>('tests');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);

  const canCreateTest = canCreate(user.role, 'laboratory');
  const canEditTest = canEdit(user.role, 'laboratory');

  const filteredTests = mockTests.filter(test =>
    test.testName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.testCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPackages = mockPackages.filter(pkg =>
    pkg.packageName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    pkg.packageCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Test Configuration</h1>
            <p className="text-gray-600">Manage lab tests and packages</p>
          </div>
          {canCreateTest && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              {activeTab === 'tests' ? 'Add Test' : 'Add Package'}
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('tests')}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'tests'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          Individual Tests ({mockTests.length})
        </button>
        <button
          onClick={() => setActiveTab('packages')}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'packages'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          Test Packages ({mockPackages.length})
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Total Tests</p>
          <p className="text-3xl font-bold text-blue-600">{mockTests.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Active Tests</p>
          <p className="text-3xl font-bold text-green-600">
            {mockTests.filter(t => t.status === 'active').length}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Test Packages</p>
          <p className="text-3xl font-bold text-purple-600">{mockPackages.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Categories</p>
          <p className="text-3xl font-bold text-orange-600">
            {new Set(mockTests.map(t => t.category)).size}
          </p>
        </motion.div>
      </div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6"
      >
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={`Search ${activeTab === 'tests' ? 'tests' : 'packages'}...`}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </motion.div>

      {/* Tests Tab */}
      {activeTab === 'tests' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Laboratory Tests</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Test Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Test Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Sample Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Container</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">TAT</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTests.map((test, index) => (
                  <motion.tr
                    key={test.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.03 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-mono text-gray-900">{test.testCode}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <TestTube className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-gray-900">{test.testName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 text-xs font-medium bg-purple-100 text-purple-700 rounded">
                        {test.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{test.sampleType}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{test.container}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Clock className="w-3 h-3" />
                        {test.turnaroundTime}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">${test.price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded ${
                        test.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {test.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {canEditTest && (
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setSelectedTest(test)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </motion.button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* Packages Tab */}
      {activeTab === 'packages' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{pkg.packageName}</h3>
                    <p className="text-sm text-gray-600">{pkg.packageCode}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded ${
                  pkg.status === 'active'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {pkg.status.toUpperCase()}
                </span>
              </div>

              <div className="mb-4">
                <p className="text-xs font-medium text-gray-600 mb-2">Included Tests ({pkg.tests.length})</p>
                <ul className="space-y-1">
                  {pkg.tests.map((test, idx) => (
                    <li key={idx} className="text-sm text-gray-700">• {test}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Discount</span>
                  <span className="text-sm font-semibold text-green-600">{pkg.discountPercent}% OFF</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Package Price</span>
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-blue-600" />
                    <span className="text-xl font-bold text-blue-600">${pkg.price.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {canEditTest && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  Edit Package
                </motion.button>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal Placeholder */}
      <AnimatePresence>
        {(showAddForm || selectedTest) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => {
              setShowAddForm(false);
              setSelectedTest(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {selectedTest ? 'Edit Test' : `Add New ${activeTab === 'tests' ? 'Test' : 'Package'}`}
              </h2>
              <p className="text-gray-600 mb-4">
                Test configuration form with all parameters (code, name, category, sample type, container, TAT, pricing, normal ranges, units, etc.)
              </p>
              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setSelectedTest(null);
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    toast.success(selectedTest ? 'Test updated!' : 'Test added!');
                    setShowAddForm(false);
                    setSelectedTest(null);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {selectedTest ? 'Update' : 'Add'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
