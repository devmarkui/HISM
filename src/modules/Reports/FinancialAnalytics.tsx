import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DollarSign, TrendingUp, TrendingDown, PieChart, Calendar, Download, CreditCard, Wallet, ArrowUpRight } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';

interface FinancialAnalyticsProps {
  user: User;
}

interface RevenueData {
  category: string;
  amount: number;
  percentage: number;
  change: number;
  color: string;
}

interface MonthlyData {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

const mockRevenueData: RevenueData[] = [
  { category: 'OPD Consultations', amount: 145200, percentage: 32, change: 8.5, color: 'blue' },
  { category: 'Pharmacy Sales', amount: 128500, percentage: 28, change: 12.3, color: 'green' },
  { category: 'Laboratory Tests', amount: 95800, percentage: 21, change: 5.2, color: 'purple' },
  { category: 'Radiology', amount: 52300, percentage: 11, change: -2.1, color: 'orange' },
  { category: 'IPD Services', amount: 36200, percentage: 8, change: 15.8, color: 'red' },
];

const mockMonthlyData: MonthlyData[] = [
  { month: 'Jan', revenue: 420000, expenses: 285000, profit: 135000 },
  { month: 'Feb', revenue: 395000, expenses: 270000, profit: 125000 },
  { month: 'Mar', revenue: 445000, expenses: 295000, profit: 150000 },
  { month: 'Apr', revenue: 465000, expenses: 305000, profit: 160000 },
  { month: 'May', revenue: 458000, expenses: 298000, profit: 160000 },
  { month: 'Jun', revenue: 480000, expenses: 310000, profit: 170000 },
];

export default function FinancialAnalytics({ user }: FinancialAnalyticsProps) {
  const [timeRange, setTimeRange] = useState<'month' | 'quarter' | 'year'>('month');
  const [activeTab, setActiveTab] = useState<'revenue' | 'expenses' | 'profit'>('revenue');

  const handleExport = () => {
    toast.success('Exporting financial report...');
  };

  // Calculate totals
  const totalRevenue = mockRevenueData.reduce((sum, item) => sum + item.amount, 0);
  const totalMonthlyRevenue = mockMonthlyData.reduce((sum, m) => sum + m.revenue, 0);
  const totalMonthlyExpenses = mockMonthlyData.reduce((sum, m) => sum + m.expenses, 0);
  const totalMonthlyProfit = mockMonthlyData.reduce((sum, m) => sum + m.profit, 0);

  const avgMonthlyRevenue = Math.round(totalMonthlyRevenue / mockMonthlyData.length);
  const profitMargin = ((totalMonthlyProfit / totalMonthlyRevenue) * 100).toFixed(1);

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Financial Analytics</h1>
            <p className="text-gray-600">Revenue, expenses, and profitability analysis</p>
          </div>
          <div className="flex gap-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export Report
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
            <span className="flex items-center gap-1 text-sm font-medium bg-white bg-opacity-20 px-2 py-1 rounded">
              <TrendingUp className="w-4 h-4" />
              +8.2%
            </span>
          </div>
          <p className="text-sm text-blue-100 mb-1">Total Revenue</p>
          <p className="text-3xl font-bold">${(totalMonthlyRevenue / 1000).toFixed(0)}K</p>
          <p className="text-xs text-blue-100 mt-2">Last 6 months</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <span className="flex items-center gap-1 text-sm font-medium bg-white bg-opacity-20 px-2 py-1 rounded">
              <TrendingUp className="w-4 h-4" />
              +12.5%
            </span>
          </div>
          <p className="text-sm text-green-100 mb-1">Net Profit</p>
          <p className="text-3xl font-bold">${(totalMonthlyProfit / 1000).toFixed(0)}K</p>
          <p className="text-xs text-green-100 mt-2">Margin: {profitMargin}%</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <CreditCard className="w-6 h-6" />
            </div>
            <span className="flex items-center gap-1 text-sm font-medium bg-white bg-opacity-20 px-2 py-1 rounded">
              <TrendingDown className="w-4 h-4" />
              -3.2%
            </span>
          </div>
          <p className="text-sm text-orange-100 mb-1">Total Expenses</p>
          <p className="text-3xl font-bold">${(totalMonthlyExpenses / 1000).toFixed(0)}K</p>
          <p className="text-xs text-orange-100 mt-2">Operational costs</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <span className="flex items-center gap-1 text-sm font-medium bg-white bg-opacity-20 px-2 py-1 rounded">
              <TrendingUp className="w-4 h-4" />
              +5.8%
            </span>
          </div>
          <p className="text-sm text-purple-100 mb-1">Avg Monthly Revenue</p>
          <p className="text-3xl font-bold">${(avgMonthlyRevenue / 1000).toFixed(0)}K</p>
          <p className="text-xs text-purple-100 mt-2">6-month average</p>
        </motion.div>
      </div>

      {/* Revenue Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Revenue by Category</h2>
          <div className="space-y-4">
            {mockRevenueData.map((item, index) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 bg-${item.color}-500 rounded-full`}></div>
                    <span className="font-medium text-gray-900">{item.category}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-gray-900 font-semibold">
                      ${(item.amount / 1000).toFixed(1)}K
                    </span>
                    <span className={`text-sm font-medium ${item.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {item.change >= 0 ? '+' : ''}{item.change}%
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percentage}%` }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className={`h-2 rounded-full bg-${item.color}-500`}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-12 text-right">{item.percentage}%</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-900">Total Revenue</span>
              <span className="text-2xl font-bold text-blue-600">
                ${(totalRevenue / 1000).toFixed(1)}K
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Top Revenue Sources</h2>
          <div className="space-y-4">
            {mockRevenueData.slice(0, 3).map((item, index) => (
              <motion.div
                key={item.category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 bg-${item.color}-50 border border-${item.color}-200 rounded-lg`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-medium text-${item.color}-700 uppercase`}>
                    #{index + 1}
                  </span>
                  <span className={`flex items-center gap-1 text-xs font-medium text-${item.change >= 0 ? 'green' : 'red'}-600`}>
                    <ArrowUpRight className="w-3 h-3" />
                    {item.change >= 0 ? '+' : ''}{item.change}%
                  </span>
                </div>
                <p className={`font-semibold text-${item.color}-900 mb-1`}>{item.category}</p>
                <p className={`text-2xl font-bold text-${item.color}-600`}>
                  ${(item.amount / 1000).toFixed(1)}K
                </p>
                <p className={`text-xs text-${item.color}-600 mt-1`}>
                  {item.percentage}% of total revenue
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Monthly Trend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">6-Month Financial Trend</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('revenue')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'revenue' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Revenue
            </button>
            <button
              onClick={() => setActiveTab('expenses')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'expenses' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Expenses
            </button>
            <button
              onClick={() => setActiveTab('profit')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'profit' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Profit
            </button>
          </div>
        </div>

        {/* Simple Bar Chart */}
        <div className="space-y-4">
          {mockMonthlyData.map((data, index) => {
            const value = activeTab === 'revenue' ? data.revenue : activeTab === 'expenses' ? data.expenses : data.profit;
            const maxValue = Math.max(...mockMonthlyData.map(d => 
              activeTab === 'revenue' ? d.revenue : activeTab === 'expenses' ? d.expenses : d.profit
            ));
            const percentage = (value / maxValue) * 100;
            const color = activeTab === 'revenue' ? 'blue' : activeTab === 'expenses' ? 'orange' : 'green';

            return (
              <motion.div
                key={data.month}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4"
              >
                <span className="w-12 text-sm font-medium text-gray-700">{data.month}</span>
                <div className="flex-1 flex items-center gap-3">
                  <div className="flex-1 bg-gray-200 rounded-full h-8">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className={`h-8 rounded-full bg-${color}-500 flex items-center justify-end px-3`}
                    >
                      <span className="text-white text-sm font-semibold">
                        ${(value / 1000).toFixed(0)}K
                      </span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Average</p>
            <p className="text-xl font-bold text-gray-900">
              ${(
                activeTab === 'revenue' ? avgMonthlyRevenue :
                activeTab === 'expenses' ? totalMonthlyExpenses / mockMonthlyData.length :
                totalMonthlyProfit / mockMonthlyData.length
              ) / 1000}K
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Highest</p>
            <p className="text-xl font-bold text-green-600">
              ${Math.max(...mockMonthlyData.map(d => 
                activeTab === 'revenue' ? d.revenue : activeTab === 'expenses' ? d.expenses : d.profit
              )) / 1000}K
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Lowest</p>
            <p className="text-xl font-bold text-orange-600">
              ${Math.min(...mockMonthlyData.map(d => 
                activeTab === 'revenue' ? d.revenue : activeTab === 'expenses' ? d.expenses : d.profit
              )) / 1000}K
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
