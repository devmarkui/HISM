import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, DollarSign, User, Calendar, CreditCard, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canEdit } from '../../config/permissions';

interface PendingPaymentsProps {
  user: UserType;
}

interface PendingBill {
  id: string;
  patientName: string;
  patientId: string;
  invoiceNumber: string;
  invoiceDate: string;
  services: { name: string; department: string; amount: number }[];
  totalAmount: number;
  status: 'pending' | 'partial' | 'overdue';
  daysOverdue?: number;
}

const mockPendingBills: PendingBill[] = [
  {
    id: 'B001',
    patientName: 'John Doe',
    patientId: 'P001',
    invoiceNumber: 'INV-2025-001',
    invoiceDate: '2025-01-29',
    services: [
      { name: 'OPD Consultation', department: 'General Medicine', amount: 50 },
      { name: 'Blood Test (CBC)', department: 'Laboratory', amount: 30 },
      { name: 'Medications', department: 'Pharmacy', amount: 45 },
    ],
    totalAmount: 125,
    status: 'pending',
  },
  {
    id: 'B002',
    patientName: 'Jane Smith',
    patientId: 'P002',
    invoiceNumber: 'INV-2025-002',
    invoiceDate: '2025-01-28',
    services: [
      { name: 'X-Ray Chest', department: 'Radiology', amount: 80 },
      { name: 'Consultation', department: 'Orthopedics', amount: 75 },
    ],
    totalAmount: 155,
    status: 'pending',
  },
  {
    id: 'B003',
    patientName: 'Bob Johnson',
    patientId: 'P003',
    invoiceNumber: 'INV-2025-003',
    invoiceDate: '2025-01-27',
    services: [
      { name: 'IPD Admission', department: 'IPD Ward', amount: 200 },
      { name: 'Medications', department: 'Pharmacy', amount: 150 },
      { name: 'Lab Tests', department: 'Laboratory', amount: 120 },
    ],
    totalAmount: 470,
    status: 'overdue',
    daysOverdue: 2,
  },
];

export default function PendingPayments({ user }: PendingPaymentsProps) {
  const [selectedBill, setSelectedBill] = useState<PendingBill | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const canProcessPayment = canEdit(user.role, 'billing');

  const handleProcessPayment = async () => {
    if (!selectedBill || !paymentAmount || !paymentMethod) {
      toast.error('Please fill all payment details');
      return;
    }

    if (parseFloat(paymentAmount) > selectedBill.totalAmount) {
      toast.error('Payment amount cannot exceed bill amount');
      return;
    }

    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsProcessing(false);
    
    toast.success(`Payment of $${paymentAmount} processed successfully!`);
    setSelectedBill(null);
    setPaymentAmount('');
    setPaymentMethod('');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'overdue': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const totalPending = mockPendingBills.reduce((sum, bill) => sum + bill.totalAmount, 0);
  const overdueCount = mockPendingBills.filter(b => b.status === 'overdue').length;

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Pending Payments</h1>
        <p className="text-gray-600">Process pending bills and payments</p>
      </motion.div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pending Bills</p>
              <p className="text-3xl font-semibold text-gray-900">{mockPendingBills.length}</p>
            </div>
            <Clock className="w-12 h-12 text-orange-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Total Pending Amount</p>
              <p className="text-3xl font-semibold text-blue-600">${totalPending.toFixed(2)}</p>
            </div>
            <DollarSign className="w-12 h-12 text-blue-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Overdue Bills</p>
              <p className="text-3xl font-semibold text-red-600">{overdueCount}</p>
            </div>
            <AlertCircle className="w-12 h-12 text-red-600 opacity-20" />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Bills List */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Pending Bills</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {mockPendingBills.map((bill, index) => (
                <motion.div
                  key={bill.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedBill(bill)}
                  className={`
                    p-6 cursor-pointer transition-all hover:bg-gray-50
                    ${selectedBill?.id === bill.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''}
                  `}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <User className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{bill.patientName}</h3>
                        <p className="text-sm text-gray-600">{bill.patientId} • {bill.invoiceNumber}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">${bill.totalAmount.toFixed(2)}</p>
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded border ${getStatusColor(bill.status)}`}>
                        {bill.status.toUpperCase()}
                        {bill.daysOverdue && ` (${bill.daysOverdue}d)`}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      Invoice Date: {bill.invoiceDate}
                    </div>
                    <div className="text-sm text-gray-700">
                      <span className="font-medium">Services:</span>
                      <div className="mt-1 space-y-1">
                        {bill.services.map((service, idx) => (
                          <div key={idx} className="flex justify-between pl-4">
                            <span>• {service.name} ({service.department})</span>
                            <span>${service.amount.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Payment Processing Panel */}
        <div className="lg:col-span-1">
          {selectedBill ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Process Payment</h2>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-gray-600">Patient</p>
                  <p className="font-medium text-gray-900">{selectedBill.patientName}</p>
                  <p className="text-sm text-gray-600">{selectedBill.patientId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Invoice Number</p>
                  <p className="font-medium text-gray-900">{selectedBill.invoiceNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Amount</p>
                  <p className="text-2xl font-bold text-blue-600">${selectedBill.totalAmount.toFixed(2)}</p>
                </div>
              </div>

              {canProcessPayment && (
                <>
                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Payment Amount *
                      </label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="number"
                          value={paymentAmount}
                          onChange={(e) => setPaymentAmount(e.target.value)}
                          placeholder="0.00"
                          step="0.01"
                          max={selectedBill.totalAmount}
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Payment Method *
                      </label>
                      <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select method</option>
                        <option value="cash">Cash</option>
                        <option value="card">Credit/Debit Card</option>
                        <option value="upi">UPI</option>
                        <option value="insurance">Insurance</option>
                        <option value="cheque">Cheque</option>
                      </select>
                    </div>

                    {paymentAmount && parseFloat(paymentAmount) < selectedBill.totalAmount && (
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-sm text-yellow-800">
                          <span className="font-medium">Partial Payment:</span> Remaining balance will be ${(selectedBill.totalAmount - parseFloat(paymentAmount)).toFixed(2)}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <motion.button
                      onClick={handleProcessPayment}
                      disabled={!paymentAmount || !paymentMethod || isProcessing}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-5 h-5" />
                          Process Payment
                        </>
                      )}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                    >
                      <CreditCard className="w-5 h-5" />
                      View Invoice
                    </motion.button>
                  </div>
                </>
              )}
            </motion.div>
          ) : (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center sticky top-6">
              <DollarSign className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-500">Select a bill to process payment</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
