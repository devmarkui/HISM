import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DollarSign, Clock, CheckCircle2, FileText, Printer, CreditCard, User } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Bill {
  id: string;
  patientName: string;
  patientId: string;
  items: Array<{
    description: string;
    amount: number;
  }>;
  total: number;
  status: 'pending' | 'paid' | 'partial';
  date: string;
  visitType: string;
}

const mockBills: Bill[] = [
  {
    id: 'B001',
    patientName: 'John Doe',
    patientId: 'P001',
    items: [
      { description: 'Consultation Fee', amount: 150 },
      { description: 'ECG Test', amount: 75 },
      { description: 'Medications', amount: 85 },
    ],
    total: 310,
    status: 'pending',
    date: '2025-01-29',
    visitType: 'OPD',
  },
  {
    id: 'B002',
    patientName: 'Jane Smith',
    patientId: 'P002',
    items: [
      { description: 'Consultation Fee', amount: 150 },
      { description: 'Blood Test', amount: 120 },
    ],
    total: 270,
    status: 'paid',
    date: '2025-01-29',
    visitType: 'OPD',
  },
  {
    id: 'B003',
    patientName: 'Bob Johnson',
    patientId: 'P003',
    items: [
      { description: 'Consultation Fee', amount: 150 },
      { description: 'X-Ray', amount: 200 },
      { description: 'Medications', amount: 125 },
      { description: 'Physiotherapy Session', amount: 100 },
    ],
    total: 575,
    status: 'partial',
    date: '2025-01-29',
    visitType: 'OPD',
  },
  {
    id: 'B004',
    patientName: 'Alice Brown',
    patientId: 'P004',
    items: [
      { description: 'Consultation Fee', amount: 150 },
    ],
    total: 150,
    status: 'pending',
    date: '2025-01-29',
    visitType: 'OPD',
  },
];

export default function BillingDashboard() {
  const [bills, setBills] = useState<Bill[]>(mockBills);
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [processingPayment, setProcessingPayment] = useState(false);

  const handlePayment = async () => {
    if (!selectedBill) return;

    setProcessingPayment(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    setBills(prev => prev.map(bill =>
      bill.id === selectedBill.id ? { ...bill, status: 'paid' } : bill
    ));

    setProcessingPayment(false);
    setShowPaymentModal(false);
    toast.success('Payment processed successfully!');
    setSelectedBill(null);
  };

  const printInvoice = () => {
    toast.success('Invoice sent to printer');
  };

  const stats = {
    pending: bills.filter(b => b.status === 'pending').length,
    paid: bills.filter(b => b.status === 'paid').length,
    totalRevenue: bills.filter(b => b.status === 'paid').reduce((sum, b) => sum + b.total, 0),
    pendingAmount: bills.filter(b => b.status === 'pending').reduce((sum, b) => sum + b.total, 0),
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Billing & Payments</h1>
        <p className="text-gray-600">Manage patient billing and payment processing</p>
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
              <p className="text-sm text-gray-600 mb-1">Pending Bills</p>
              <p className="text-3xl font-semibold text-orange-600">{stats.pending}</p>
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
              <p className="text-sm text-gray-600 mb-1">Paid Today</p>
              <p className="text-3xl font-semibold text-green-600">{stats.paid}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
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
              <p className="text-sm text-gray-600 mb-1">Today's Revenue</p>
              <p className="text-3xl font-semibold text-green-600">${stats.totalRevenue}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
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
              <p className="text-sm text-gray-600 mb-1">Pending Amount</p>
              <p className="text-3xl font-semibold text-orange-600">${stats.pendingAmount}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bills List */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Recent Bills</h2>
            </div>

            <div className="divide-y divide-gray-200">
              {bills.map((bill, index) => (
                <motion.div
                  key={bill.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedBill(bill)}
                  className={`
                    p-5 cursor-pointer transition-colors
                    ${selectedBill?.id === bill.id ? 'bg-blue-50' : 'hover:bg-gray-50'}
                  `}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`
                        w-12 h-12 rounded-lg flex items-center justify-center
                        ${bill.status === 'paid' 
                          ? 'bg-green-100' 
                          : bill.status === 'partial'
                            ? 'bg-yellow-100'
                            : 'bg-orange-100'
                        }
                      `}>
                        <FileText className={`
                          w-6 h-6
                          ${bill.status === 'paid' 
                            ? 'text-green-600' 
                            : bill.status === 'partial'
                              ? 'text-yellow-600'
                              : 'text-orange-600'
                          }
                        `} />
                      </div>

                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900">{bill.patientName}</h3>
                          <span className={`
                            px-2 py-0.5 text-xs font-medium rounded-full
                            ${bill.status === 'paid' 
                              ? 'bg-green-100 text-green-700' 
                              : bill.status === 'partial'
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-orange-100 text-orange-700'
                            }
                          `}>
                            {bill.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {bill.id} • {bill.patientId} • {bill.visitType}
                        </p>
                        <p className="text-sm text-gray-600">
                          {bill.items.length} item{bill.items.length > 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-2xl font-semibold text-gray-900">${bill.total}</p>
                      <p className="text-sm text-gray-600">{bill.date}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bill Details Panel */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {selectedBill ? (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6"
              >
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Bill Details</h2>

                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-600">Bill ID</p>
                    <p className="font-medium text-gray-900">{selectedBill.id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Patient</p>
                    <p className="font-medium text-gray-900">{selectedBill.patientName}</p>
                    <p className="text-sm text-gray-600">{selectedBill.patientId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date</p>
                    <p className="font-medium text-gray-900">{selectedBill.date}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Bill Items</h3>
                  <div className="space-y-2">
                    {selectedBill.items.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-gray-600">{item.description}</span>
                        <span className="font-medium text-gray-900">${item.amount}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-gray-200 mt-4 pt-4">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-900">Total Amount</span>
                      <span className="text-2xl font-bold text-gray-900">${selectedBill.total}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  {selectedBill.status === 'pending' && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setShowPaymentModal(true)}
                      className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
                    >
                      <CreditCard className="w-5 h-5" />
                      Process Payment
                    </motion.button>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={printInvoice}
                    className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    <Printer className="w-5 h-5" />
                    Print Invoice
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="no-selection"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center sticky top-6"
              >
                <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="text-gray-500">Select a bill to view details</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Payment Modal */}
      <AnimatePresence>
        {showPaymentModal && selectedBill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => !processingPayment && setShowPaymentModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Process Payment</h2>

              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Patient:</span>
                  <span className="font-medium">{selectedBill.patientName}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Bill ID:</span>
                  <span className="font-medium">{selectedBill.id}</span>
                </div>
                <div className="flex justify-between text-lg font-semibold pt-2 border-t border-gray-200">
                  <span>Total Amount:</span>
                  <span className="text-blue-600">${selectedBill.total}</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Payment Method
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option>Cash</option>
                    <option>Credit Card</option>
                    <option>Debit Card</option>
                    <option>Insurance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount Received
                  </label>
                  <input
                    type="number"
                    defaultValue={selectedBill.total}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <motion.button
                  onClick={() => setShowPaymentModal(false)}
                  disabled={processingPayment}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
                >
                  Cancel
                </motion.button>
                <motion.button
                  onClick={handlePayment}
                  disabled={processingPayment}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {processingPayment ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      Confirm Payment
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
