import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DollarSign, TrendingUp, TrendingDown, Calendar, Download, Printer, User } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';

interface CashierOperationsProps {
  user: UserType;
}

interface Transaction {
  id: string;
  time: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  method: 'cash' | 'card' | 'upi';
  patientId?: string;
  patientName?: string;
  description: string;
}

interface CashierSummary {
  cashierName: string;
  shiftStart: string;
  shiftEnd?: string;
  openingBalance: number;
  totalIncome: number;
  totalExpense: number;
  closingBalance: number;
  transactions: Transaction[];
  paymentBreakdown: {
    cash: number;
    card: number;
    upi: number;
  };
}

const mockTransactions: Transaction[] = [
  {
    id: 'T001',
    time: '09:15 AM',
    type: 'income',
    category: 'OPD Payment',
    amount: 125,
    method: 'cash',
    patientId: 'P001',
    patientName: 'John Doe',
    description: 'Consultation + Lab Tests',
  },
  {
    id: 'T002',
    time: '09:45 AM',
    type: 'income',
    category: 'Pharmacy Payment',
    amount: 85,
    method: 'card',
    patientId: 'P002',
    patientName: 'Jane Smith',
    description: 'Medications',
  },
  {
    id: 'T003',
    time: '10:20 AM',
    type: 'expense',
    category: 'Refund',
    amount: 30,
    method: 'cash',
    patientId: 'P003',
    patientName: 'Bob Johnson',
    description: 'Cancelled appointment refund',
  },
  {
    id: 'T004',
    time: '11:00 AM',
    type: 'income',
    category: 'IPD Payment',
    amount: 470,
    method: 'upi',
    patientId: 'P004',
    patientName: 'Alice Brown',
    description: 'Admission advance',
  },
  {
    id: 'T005',
    time: '11:30 AM',
    type: 'expense',
    category: 'Petty Cash',
    amount: 50,
    method: 'cash',
    description: 'Office supplies',
  },
];

export default function CashierOperations({ user }: CashierOperationsProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showExpenseForm, setShowExpenseForm] = useState(false);

  const openingBalance = 500;
  const totalIncome = mockTransactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = mockTransactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const closingBalance = openingBalance + totalIncome - totalExpense;

  const paymentBreakdown = {
    cash: mockTransactions.filter(t => t.method === 'cash' && t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
    card: mockTransactions.filter(t => t.method === 'card' && t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
    upi: mockTransactions.filter(t => t.method === 'upi' && t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
  };

  const handlePrintReport = () => {
    const reportContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Cashier Daily Report - ${selectedDate}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
              font-family: Arial, sans-serif;
              padding: 20mm;
              font-size: 11pt;
            }
            .header {
              text-align: center;
              margin-bottom: 20px;
              border-bottom: 2px solid #2563eb;
              padding-bottom: 10px;
            }
            .title {
              font-size: 20pt;
              font-weight: bold;
              color: #2563eb;
            }
            .info-section {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
              margin: 20px 0;
              padding: 15px;
              background: #f3f4f6;
              border-radius: 8px;
            }
            .info-label {
              font-weight: bold;
              color: #666;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
            }
            th {
              background: #f3f4f6;
              padding: 10px 8px;
              text-align: left;
              font-weight: bold;
              border-bottom: 2px solid #ddd;
            }
            td {
              padding: 8px;
              border-bottom: 1px solid #eee;
            }
            .income { color: #059669; }
            .expense { color: #dc2626; }
            .summary-box {
              margin-top: 20px;
              padding: 15px;
              border: 2px solid #2563eb;
              border-radius: 8px;
            }
            .summary-row {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              border-bottom: 1px solid #eee;
            }
            .summary-row.total {
              font-size: 14pt;
              font-weight: bold;
              border-top: 2px solid #2563eb;
              border-bottom: 2px solid #2563eb;
              margin-top: 10px;
            }
            .footer {
              margin-top: 40px;
              padding-top: 20px;
              border-top: 1px solid #ddd;
              text-align: center;
              font-size: 9pt;
              color: #666;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="title">Cashier Daily Report</div>
            <div style="margin-top: 5px; color: #666;">Hospital Name</div>
          </div>

          <div class="info-section">
            <div>
              <div class="info-label">Cashier:</div>
              <div>${user.name}</div>
            </div>
            <div>
              <div class="info-label">Date:</div>
              <div>${selectedDate}</div>
            </div>
            <div>
              <div class="info-label">Shift Start:</div>
              <div>09:00 AM</div>
            </div>
            <div>
              <div class="info-label">Shift End:</div>
              <div>05:00 PM</div>
            </div>
          </div>

          <h3 style="margin-top: 20px;">Transaction Details</h3>
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Type</th>
                <th>Category</th>
                <th>Patient</th>
                <th>Method</th>
                <th style="text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${mockTransactions.map(t => `
                <tr>
                  <td>${t.time}</td>
                  <td class="${t.type}">${t.type.toUpperCase()}</td>
                  <td>${t.category}</td>
                  <td>${t.patientName || '-'}</td>
                  <td>${t.method.toUpperCase()}</td>
                  <td style="text-align: right;" class="${t.type}">
                    ${t.type === 'income' ? '+' : '-'}$${t.amount.toFixed(2)}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="summary-box">
            <h3 style="margin-bottom: 15px;">Financial Summary</h3>
            <div class="summary-row">
              <span>Opening Balance:</span>
              <span>$${openingBalance.toFixed(2)}</span>
            </div>
            <div class="summary-row">
              <span>Total Income:</span>
              <span class="income">+$${totalIncome.toFixed(2)}</span>
            </div>
            <div class="summary-row">
              <span>Total Expense:</span>
              <span class="expense">-$${totalExpense.toFixed(2)}</span>
            </div>
            <div class="summary-row total">
              <span>Closing Balance:</span>
              <span>$${closingBalance.toFixed(2)}</span>
            </div>
          </div>

          <div style="margin-top: 20px;">
            <h3 style="margin-bottom: 10px;">Payment Method Breakdown</h3>
            <div class="summary-row">
              <span>Cash Collected:</span>
              <span>$${paymentBreakdown.cash.toFixed(2)}</span>
            </div>
            <div class="summary-row">
              <span>Card Payments:</span>
              <span>$${paymentBreakdown.card.toFixed(2)}</span>
            </div>
            <div class="summary-row">
              <span>UPI Payments:</span>
              <span>$${paymentBreakdown.upi.toFixed(2)}</span>
            </div>
          </div>

          <div class="footer">
            <p>This is a computer generated report.</p>
            <p>Signature: ____________________ Date: __________</p>
          </div>
        </body>
      </html>
    `;

    const printWindow = window.open('', '', 'width=800,height=600');
    if (!printWindow) {
      toast.error('Please allow popups to print reports');
      return;
    }

    printWindow.document.write(reportContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
      toast.success('Report sent to printer');
    }, 250);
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Cashier Operations</h1>
            <p className="text-gray-600">Daily cash management and reconciliation</p>
          </div>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrintReport}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print Report
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Cashier Info & Date */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Cashier on Duty</p>
              <p className="font-semibold text-gray-900">{user.name}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Shift Start</p>
              <p className="font-medium">09:00 AM</p>
            </div>
            <div>
              <p className="text-gray-600">Shift End</p>
              <p className="font-medium">05:00 PM</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Report Date</p>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="font-semibold text-gray-900 border-none focus:outline-none focus:ring-0"
              />
            </div>
          </div>
          <div className="text-sm">
            <p className="text-gray-600">Total Transactions</p>
            <p className="font-semibold text-2xl text-gray-900">{mockTransactions.length}</p>
          </div>
        </motion.div>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Opening Balance</p>
          <p className="text-2xl font-bold text-gray-900">${openingBalance.toFixed(2)}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-1">
            <p className="text-sm text-gray-600">Total Income</p>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-2xl font-bold text-green-600">+${totalIncome.toFixed(2)}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-1">
            <p className="text-sm text-gray-600">Total Expense</p>
            <TrendingDown className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-2xl font-bold text-red-600">-${totalExpense.toFixed(2)}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-6 shadow-sm"
        >
          <p className="text-sm text-blue-100 mb-1">Closing Balance</p>
          <p className="text-2xl font-bold text-white">${closingBalance.toFixed(2)}</p>
        </motion.div>
      </div>

      {/* Payment Method Breakdown */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6"
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Method Breakdown</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Cash Collected</p>
            <p className="text-2xl font-bold text-green-700">${paymentBreakdown.cash.toFixed(2)}</p>
          </div>
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Card Payments</p>
            <p className="text-2xl font-bold text-blue-700">${paymentBreakdown.card.toFixed(2)}</p>
          </div>
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">UPI Payments</p>
            <p className="text-2xl font-bold text-purple-700">${paymentBreakdown.upi.toFixed(2)}</p>
          </div>
        </div>
      </motion.div>

      {/* Transaction History */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Transaction History</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowExpenseForm(!showExpenseForm)}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm"
          >
            Record Expense
          </motion.button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Time</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Patient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Method</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Description</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockTransactions.map((transaction, index) => (
                <motion.tr
                  key={transaction.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.03 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-gray-900">{transaction.time}</td>
                  <td className="px-6 py-4">
                    <span className={`
                      px-2 py-1 text-xs font-medium rounded
                      ${transaction.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}
                    `}>
                      {transaction.type.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{transaction.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{transaction.patientName || '-'}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded">
                      {transaction.method.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{transaction.description}</td>
                  <td className={`
                    px-6 py-4 text-sm font-semibold text-right
                    ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}
                  `}>
                    {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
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
