import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TestTube, Pill, FileText, Plus, X, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Order {
  id: string;
  type: 'lab' | 'pharmacy' | 'procedure';
  name: string;
  instructions?: string;
  priority: 'routine' | 'urgent' | 'stat';
}

interface OrdersPanelProps {
  patientId: string;
  onOrdersChange?: (orders: Order[]) => void;
}

const labTests = [
  'Complete Blood Count (CBC)',
  'Lipid Profile',
  'Liver Function Test',
  'Kidney Function Test',
  'Blood Glucose',
  'HbA1c',
  'Thyroid Profile',
  'ECG',
  'X-Ray Chest',
  'Ultrasound Abdomen',
];

const medications = [
  'Amoxicillin 500mg',
  'Ibuprofen 400mg',
  'Paracetamol 650mg',
  'Metformin 500mg',
  'Atorvastatin 20mg',
  'Lisinopril 10mg',
  'Omeprazole 20mg',
  'Aspirin 75mg',
];

export default function OrdersPanel({ patientId, onOrdersChange }: OrdersPanelProps) {
  const [activeTab, setActiveTab] = useState<'lab' | 'pharmacy'>('lab');
  const [orders, setOrders] = useState<Order[]>([]);
  const [newOrder, setNewOrder] = useState({ name: '', instructions: '', priority: 'routine' as const });

  const addOrder = () => {
    if (!newOrder.name) {
      toast.error('Please select an item');
      return;
    }

    const order: Order = {
      id: `ORD${Date.now()}`,
      type: activeTab,
      name: newOrder.name,
      instructions: newOrder.instructions,
      priority: newOrder.priority,
    };

    const updatedOrders = [...orders, order];
    setOrders(updatedOrders);
    onOrdersChange?.(updatedOrders);
    setNewOrder({ name: '', instructions: '', priority: 'routine' });
    toast.success(`${activeTab === 'lab' ? 'Lab test' : 'Medication'} added to orders`);
  };

  const removeOrder = (id: string) => {
    const updatedOrders = orders.filter(o => o.id !== id);
    setOrders(updatedOrders);
    onOrdersChange?.(updatedOrders);
  };

  const labOrders = orders.filter(o => o.type === 'lab');
  const pharmacyOrders = orders.filter(o => o.type === 'pharmacy');

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('lab')}
          className={`
            flex items-center gap-2 px-4 py-3 font-medium transition-all relative
            ${activeTab === 'lab' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'}
          `}
        >
          <TestTube className="w-5 h-5" />
          Lab Tests ({labOrders.length})
          {activeTab === 'lab' && (
            <motion.div
              layoutId="orderTab"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
            />
          )}
        </button>
        <button
          onClick={() => setActiveTab('pharmacy')}
          className={`
            flex items-center gap-2 px-4 py-3 font-medium transition-all relative
            ${activeTab === 'pharmacy' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'}
          `}
        >
          <Pill className="w-5 h-5" />
          Medications ({pharmacyOrders.length})
          {activeTab === 'pharmacy' && (
            <motion.div
              layoutId="orderTab"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
            />
          )}
        </button>
      </div>

      {/* Add New Order */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 bg-gray-50 rounded-lg"
      >
        <h3 className="font-semibold text-gray-900 mb-3">
          Add {activeTab === 'lab' ? 'Lab Test' : 'Medication'}
        </h3>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {activeTab === 'lab' ? 'Test Name' : 'Medication'}
            </label>
            <select
              value={newOrder.name}
              onChange={(e) => setNewOrder({ ...newOrder, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select {activeTab === 'lab' ? 'test' : 'medication'}</option>
              {(activeTab === 'lab' ? labTests : medications).map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          {activeTab === 'pharmacy' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dosage Instructions
              </label>
              <input
                type="text"
                value={newOrder.instructions}
                onChange={(e) => setNewOrder({ ...newOrder, instructions: e.target.value })}
                placeholder="e.g., 1 tablet twice daily after meals"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
            <div className="flex gap-2">
              {(['routine', 'urgent', 'stat'] as const).map((priority) => (
                <button
                  key={priority}
                  onClick={() => setNewOrder({ ...newOrder, priority })}
                  className={`
                    px-3 py-1 rounded text-sm font-medium transition-all
                    ${newOrder.priority === priority
                      ? priority === 'stat' ? 'bg-red-600 text-white' :
                        priority === 'urgent' ? 'bg-orange-600 text-white' :
                        'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }
                  `}
                >
                  {priority.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <motion.button
            onClick={addOrder}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add to Orders
          </motion.button>
        </div>
      </motion.div>

      {/* Current Orders */}
      <div>
        <h3 className="font-semibold text-gray-900 mb-3">Current Orders</h3>
        <AnimatePresence mode="popLayout">
          {orders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-8 text-gray-500"
            >
              <FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>No orders added yet</p>
            </motion.div>
          ) : (
            <div className="space-y-2">
              {orders.map((order, index) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.03 }}
                  className="flex items-start gap-3 p-3 bg-white border border-gray-200 rounded-lg"
                >
                  <div className={`
                    w-8 h-8 rounded flex items-center justify-center flex-shrink-0
                    ${order.type === 'lab' ? 'bg-purple-100' : 'bg-green-100'}
                  `}>
                    {order.type === 'lab' ? (
                      <TestTube className="w-4 h-4 text-purple-600" />
                    ) : (
                      <Pill className="w-4 h-4 text-green-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">{order.name}</h4>
                        {order.instructions && (
                          <p className="text-sm text-gray-600 mt-1">{order.instructions}</p>
                        )}
                      </div>
                      <span className={`
                        px-2 py-0.5 text-xs font-medium rounded
                        ${order.priority === 'stat' ? 'bg-red-100 text-red-700' :
                          order.priority === 'urgent' ? 'bg-orange-100 text-orange-700' :
                          'bg-blue-100 text-blue-700'}
                      `}>
                        {order.priority.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <motion.button
                    onClick={() => removeOrder(order.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-1 hover:bg-red-50 rounded transition-colors"
                  >
                    <X className="w-4 h-4 text-red-600" />
                  </motion.button>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Summary */}
      {orders.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 bg-blue-50 border border-blue-200 rounded-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-gray-900">Total Orders: {orders.length}</p>
              <p className="text-sm text-gray-600">
                {labOrders.length} Lab Tests • {pharmacyOrders.length} Medications
              </p>
            </div>
            <CheckCircle2 className="w-6 h-6 text-blue-600" />
          </div>
        </motion.div>
      )}
    </div>
  );
}
