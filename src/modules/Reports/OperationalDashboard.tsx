import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BarChart3, TrendingUp, Users, Calendar, DollarSign, Activity, Building2, Stethoscope, Download, RefreshCw } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';

interface OperationalDashboardProps {
  user: User;
}

interface DepartmentMetrics {
  department: string;
  patients: number;
  revenue: number;
  utilization: number;
  avgWaitTime: number;
  satisfaction: number;
  trend: 'up' | 'down' | 'stable';
}

const mockDepartmentMetrics: DepartmentMetrics[] = [
  { department: 'Cardiology', patients: 145, revenue: 52400, utilization: 87, avgWaitTime: 25, satisfaction: 4.6, trend: 'up' },
  { department: 'Orthopedics', patients: 128, revenue: 45200, utilization: 82, avgWaitTime: 30, satisfaction: 4.4, trend: 'up' },
  { department: 'General Medicine', patients: 256, revenue: 38900, utilization: 92, avgWaitTime: 35, satisfaction: 4.2, trend: 'stable' },
  { department: 'Pediatrics', patients: 98, revenue: 28600, utilization: 75, avgWaitTime: 22, satisfaction: 4.8, trend: 'up' },
  { department: 'Radiology', patients: 187, revenue: 62100, utilization: 88, avgWaitTime: 18, satisfaction: 4.5, trend: 'stable' },
  { department: 'Laboratory', patients: 342, revenue: 41800, utilization: 95, avgWaitTime: 15, satisfaction: 4.7, trend: 'up' },
  { department: 'Emergency', patients: 89, revenue: 78300, utilization: 78, avgWaitTime: 8, satisfaction: 4.3, trend: 'down' },
  { department: 'Pharmacy', patients: 425, revenue: 92500, utilization: 91, avgWaitTime: 12, satisfaction: 4.6, trend: 'up' },
];

export default function OperationalDashboard({ user }: OperationalDashboardProps) {
  const [refreshing, setRefreshing] = useState(false);
  const [timeRange, setTimeRange] = useState<'today' | 'week' | 'month'>('today');

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      toast.success('Dashboard refreshed');
    }, 1000);
  };

  const handleExport = () => {
    toast.success('Exporting operational report...');
  };

  // Calculate overall metrics
  const totalPatients = mockDepartmentMetrics.reduce((sum, d) => sum + d.patients, 0);
  const totalRevenue = mockDepartmentMetrics.reduce((sum, d) => sum + d.revenue, 0);
  const avgUtilization = Math.round(mockDepartmentMetrics.reduce((sum, d) => sum + d.utilization, 0) / mockDepartmentMetrics.length);
  const avgSatisfaction = (mockDepartmentMetrics.reduce((sum, d) => sum + d.satisfaction, 0) / mockDepartmentMetrics.length).toFixed(1);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'down': return <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />;
      default: return <div className="w-4 h-4 border-t-2 border-gray-600"></div>;
    }
  };

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 90) return 'text-green-600';
    if (utilization >= 70) return 'text-blue-600';
    return 'text-orange-600';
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Real-Time Operational Dashboard</h1>
            <p className="text-gray-600">Live hospital operations and department performance</p>
          </div>
          <div className="flex gap-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              className={`flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors ${refreshing ? 'opacity-50' : ''}`}
              disabled={refreshing}
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Real-Time Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <span className="flex items-center gap-1 text-sm font-medium text-green-600">
              <TrendingUp className="w-4 h-4" />
              +12%
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Patients</p>
          <p className="text-3xl font-bold text-gray-900">{totalPatients}</p>
          <p className="text-xs text-gray-500 mt-1">Across all departments</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <span className="flex items-center gap-1 text-sm font-medium text-green-600">
              <TrendingUp className="w-4 h-4" />
              +8%
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
          <p className="text-3xl font-bold text-gray-900">${(totalRevenue / 1000).toFixed(1)}K</p>
          <p className="text-xs text-gray-500 mt-1">{timeRange === 'today' ? 'Today' : timeRange === 'week' ? 'This week' : 'This month'}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
            <span className="flex items-center gap-1 text-sm font-medium text-green-600">
              <TrendingUp className="w-4 h-4" />
              +3%
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Avg Utilization</p>
          <p className="text-3xl font-bold text-gray-900">{avgUtilization}%</p>
          <p className="text-xs text-gray-500 mt-1">Resource efficiency</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-orange-600" />
            </div>
            <span className="flex items-center gap-1 text-sm font-medium text-green-600">
              <TrendingUp className="w-4 h-4" />
              +5%
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Patient Satisfaction</p>
          <p className="text-3xl font-bold text-gray-900">{avgSatisfaction}/5</p>
          <p className="text-xs text-gray-500 mt-1">Average rating</p>
        </motion.div>
      </div>

      {/* Department Performance Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6"
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Department Performance</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Patients
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilization
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Wait Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Satisfaction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trend
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockDepartmentMetrics.map((dept, index) => (
                <motion.tr
                  key={dept.department}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-gray-400" />
                      <span className="font-medium text-gray-900">{dept.department}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-900 font-semibold">{dept.patients}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-900 font-semibold">${(dept.revenue / 1000).toFixed(1)}K</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 w-20">
                        <div
                          className={`h-2 rounded-full ${
                            dept.utilization >= 90 ? 'bg-green-500' :
                            dept.utilization >= 70 ? 'bg-blue-500' :
                            'bg-orange-500'
                          }`}
                          style={{ width: `${dept.utilization}%` }}
                        />
                      </div>
                      <span className={`font-semibold ${getUtilizationColor(dept.utilization)}`}>
                        {dept.utilization}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-gray-900">{dept.avgWaitTime} min</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="font-semibold text-gray-900">{dept.satisfaction}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      {getTrendIcon(dept.trend)}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Quick Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200"
        >
          <h3 className="font-semibold text-blue-900 mb-2">Top Performing</h3>
          <p className="text-2xl font-bold text-blue-600 mb-1">Laboratory</p>
          <p className="text-sm text-blue-700">95% utilization • 342 patients</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200"
        >
          <h3 className="font-semibold text-green-900 mb-2">Highest Revenue</h3>
          <p className="text-2xl font-bold text-green-600 mb-1">Pharmacy</p>
          <p className="text-sm text-green-700">$92.5K revenue • 425 patients</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200"
        >
          <h3 className="font-semibold text-purple-900 mb-2">Best Satisfaction</h3>
          <p className="text-2xl font-bold text-purple-600 mb-1">Pediatrics</p>
          <p className="text-sm text-purple-700">4.8/5 rating • 98 patients</p>
        </motion.div>
      </div>
    </div>
  );
}
