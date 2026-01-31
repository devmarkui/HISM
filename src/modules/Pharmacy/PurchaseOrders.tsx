import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Plus, Eye, CheckCircle2, Clock, XCircle, Package } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';
import { canCreate } from '../../config/permissions';

interface PurchaseOrdersProps {
  user: User;
}

interface PurchaseOrder {
  id: string;
  poNumber: string;
  poDate: string;
  supplier: string;
  items: { drugName: string; quantity: number; unitPrice: number }[];
  totalAmount: number;
  status: 'pending' | 'approved' | 'received' | 'cancelled';
  createdBy: string;
  expectedDelivery: string;
}

interface GRN {
  id: string;
  grnNumber: string;
  grnDate: string;
  poNumber: string;
  supplier: string;
  receivedBy: string;
  items: { drugName: string; ordered: number; received: number; batchNumber: string; expiryDate: string }[];
  status: 'partial' | 'complete';
}

const mockPOs: PurchaseOrder[] = [
  {
    id: 'PO001',
    poNumber: 'PO-2025-001',
    poDate: '2025-01-25',
    supplier: 'MedSupply Inc',
    items: [
      { drugName: 'Amoxicillin 500mg', quantity: 500, unitPrice: 0.50 },
      { drugName: 'Paracetamol 650mg', quantity: 1000, unitPrice: 0.20 },
    ],
    totalAmount: 450,
    status: 'approved',
    createdBy: 'John Admin',
    expectedDelivery: '2025-02-05',
  },
  {
    id: 'PO002',
    poNumber: 'PO-2025-002',
    poDate: '2025-01-28',
    supplier: 'PharmaDist',
    items: [
      { drugName: 'Metformin 500mg', quantity: 300, unitPrice: 0.35 },
      { drugName: 'Atorvastatin 20mg', quantity: 200, unitPrice: 1.20 },
    ],
    totalAmount: 345,
    status: 'pending',
    createdBy: 'Sarah Pharmacist',
    expectedDelivery: '2025-02-10',
  },
];

const mockGRNs: GRN[] = [
  {
    id: 'GRN001',
    grnNumber: 'GRN-2025-001',
    grnDate: '2025-01-29',
    poNumber: 'PO-2025-001',
    supplier: 'MedSupply Inc',
    receivedBy: 'Sarah Pharmacist',
    items: [
      { drugName: 'Amoxicillin 500mg', ordered: 500, received: 500, batchNumber: 'AMX2024-001', expiryDate: '2026-12-31' },
      { drugName: 'Paracetamol 650mg', ordered: 1000, received: 950, batchNumber: 'PCM2024-003', expiryDate: '2025-06-30' },
    ],
    status: 'partial',
  },
];

export default function PurchaseOrders({ user }: PurchaseOrdersProps) {
  const [activeTab, setActiveTab] = useState<'po' | 'grn'>('po');
  const [showCreatePO, setShowCreatePO] = useState(false);
  const [selectedPO, setSelectedPO] = useState<PurchaseOrder | null>(null);
  
  const canCreatePO = canCreate(user.role, 'pharmacy');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-700 border-green-300';
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'received': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-300';
      case 'complete': return 'bg-green-100 text-green-700 border-green-300';
      case 'partial': return 'bg-orange-100 text-orange-700 border-orange-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle2 className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'received': return <Package className="w-4 h-4" />;
      case 'cancelled': return <XCircle className="w-4 h-4" />;
      default: return null;
    }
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Purchase Orders & GRN</h1>
            <p className="text-gray-600">Manage procurement and goods receipt</p>
          </div>
          {canCreatePO && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCreatePO(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create Purchase Order
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('po')}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'po' 
              ? 'bg-blue-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          Purchase Orders ({mockPOs.length})
        </button>
        <button
          onClick={() => setActiveTab('grn')}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'grn' 
              ? 'bg-blue-600 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          Goods Receipt Notes ({mockGRNs.length})
        </button>
      </div>

      {/* Purchase Orders Tab */}
      {activeTab === 'po' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Purchase Orders</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {mockPOs.map((po, index) => (
              <motion.div
                key={po.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{po.poNumber}</h3>
                      <p className="text-sm text-gray-600">Supplier: {po.supplier}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gray-900">${po.totalAmount.toFixed(2)}</p>
                    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded border ${getStatusColor(po.status)}`}>
                      {getStatusIcon(po.status)}
                      {po.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-600">PO Date</p>
                    <p className="text-sm font-medium text-gray-900">{po.poDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Expected Delivery</p>
                    <p className="text-sm font-medium text-gray-900">{po.expectedDelivery}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Created By</p>
                    <p className="text-sm font-medium text-gray-900">{po.createdBy}</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <p className="text-xs font-medium text-gray-700 mb-2">Items ({po.items.length})</p>
                  <div className="space-y-2">
                    {po.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-900">{item.drugName}</span>
                        <span className="text-gray-600">
                          Qty: {item.quantity} @ ${item.unitPrice.toFixed(2)} = ${(item.quantity * item.unitPrice).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedPO(po)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View Details
                  </motion.button>
                  {po.status === 'approved' && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toast.success('GRN creation initiated')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm flex items-center gap-2"
                    >
                      <Package className="w-4 h-4" />
                      Create GRN
                    </motion.button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* GRN Tab */}
      {activeTab === 'grn' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Goods Receipt Notes</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {mockGRNs.map((grn, index) => (
              <motion.div
                key={grn.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Package className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{grn.grnNumber}</h3>
                      <p className="text-sm text-gray-600">Against PO: {grn.poNumber}</p>
                      <p className="text-sm text-gray-600">Supplier: {grn.supplier}</p>
                    </div>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(grn.status)}`}>
                    {grn.status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-600">GRN Date</p>
                    <p className="text-sm font-medium text-gray-900">{grn.grnDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Received By</p>
                    <p className="text-sm font-medium text-gray-900">{grn.receivedBy}</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs font-medium text-gray-700 mb-3">Received Items</p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left pb-2 text-xs font-medium text-gray-600">Drug Name</th>
                          <th className="text-center pb-2 text-xs font-medium text-gray-600">Ordered</th>
                          <th className="text-center pb-2 text-xs font-medium text-gray-600">Received</th>
                          <th className="text-left pb-2 text-xs font-medium text-gray-600">Batch Number</th>
                          <th className="text-left pb-2 text-xs font-medium text-gray-600">Expiry Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {grn.items.map((item, idx) => (
                          <tr key={idx} className="border-b border-gray-100">
                            <td className="py-2">{item.drugName}</td>
                            <td className="text-center py-2">{item.ordered}</td>
                            <td className="text-center py-2">
                              <span className={item.received < item.ordered ? 'text-orange-600 font-semibold' : 'text-green-600 font-semibold'}>
                                {item.received}
                              </span>
                            </td>
                            <td className="py-2 font-mono text-xs">{item.batchNumber}</td>
                            <td className="py-2">{item.expiryDate}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Create PO Modal */}
      <AnimatePresence>
        {showCreatePO && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowCreatePO(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl p-6 max-w-2xl w-full"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Create Purchase Order</h2>
              <p className="text-gray-600 mb-4">
                PO creation form would include supplier selection, drug items, quantities, and pricing.
              </p>
              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => setShowCreatePO(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    toast.success('Purchase Order created!');
                    setShowCreatePO(false);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Create PO
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
