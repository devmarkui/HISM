import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Activity, Calendar, TrendingUp, UserPlus, UserCheck, Clock, BarChart3, Download } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';

interface PatientStatisticsProps {
  user: User;
}

interface DemographicData {
  ageGroup: string;
  male: number;
  female: number;
  total: number;
}

interface ServiceUtilization {
  service: string;
  visits: number;
  uniquePatients: number;
  avgDuration: number;
  satisfaction: number;
}

const mockDemographics: DemographicData[] = [
  { ageGroup: '0-18', male: 145, female: 132, total: 277 },
  { ageGroup: '19-30', male: 189, female: 212, total: 401 },
  { ageGroup: '31-45', male: 234, female: 245, total: 479 },
  { ageGroup: '46-60', male: 198, female: 187, total: 385 },
  { ageGroup: '61+', male: 156, female: 178, total: 334 },
];

const mockUtilization: ServiceUtilization[] = [
  { service: 'OPD Consultation', visits: 1845, uniquePatients: 1234, avgDuration: 25, satisfaction: 4.5 },
  { service: 'Laboratory Tests', visits: 2156, uniquePatients: 987, avgDuration: 15, satisfaction: 4.6 },
  { service: 'Radiology', visits: 892, uniquePatients: 765, avgDuration: 20, satisfaction: 4.4 },
  { service: 'Pharmacy', visits: 2389, uniquePatients: 1456, avgDuration: 12, satisfaction: 4.7 },
  { service: 'Emergency', visits: 445, uniquePatients: 421, avgDuration: 45, satisfaction: 4.2 },
  { service: 'IPD Admission', visits: 234, uniquePatients: 234, avgDuration: 480, satisfaction: 4.5 },
];

export default function PatientStatistics({ user }: PatientStatisticsProps) {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  const handleExport = () => {
    toast.success('Exporting patient statistics report...');
  };

  // Calculate totals
  const totalPatients = mockDemographics.reduce((sum, d) => sum + d.total, 0);
  const totalMale = mockDemographics.reduce((sum, d) => sum + d.male, 0);
  const totalFemale = mockDemographics.reduce((sum, d) => sum + d.female, 0);
  const totalVisits = mockUtilization.reduce((sum, s) => sum + s.visits, 0);
  const avgSatisfaction = (mockUtilization.reduce((sum, s) => sum + s.satisfaction, 0) / mockUtilization.length).toFixed(1);

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Patient Statistics & Analytics</h1>
            <p className="text-gray-600">Demographics, service utilization, and patient trends</p>
          </div>
          <div className="flex gap-2">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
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

      {/* Overview Stats */}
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
          <p className="text-3xl font-bold text-gray-900">{totalPatients.toLocaleString()}</p>
          <p className="text-xs text-gray-500 mt-1">Active records</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <UserPlus className="w-6 h-6 text-green-600" />
            </div>
            <span className="flex items-center gap-1 text-sm font-medium text-green-600">
              <TrendingUp className="w-4 h-4" />
              +18%
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-1">New Registrations</p>
          <p className="text-3xl font-bold text-gray-900">342</p>
          <p className="text-xs text-gray-500 mt-1">This month</p>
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
              +8%
            </span>
          </div>
          <p className="text-sm text-gray-600 mb-1">Total Visits</p>
          <p className="text-3xl font-bold text-gray-900">{totalVisits.toLocaleString()}</p>
          <p className="text-xs text-gray-500 mt-1">All services</p>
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
          <p className="text-sm text-gray-600 mb-1">Avg Satisfaction</p>
          <p className="text-3xl font-bold text-gray-900">{avgSatisfaction}/5</p>
          <p className="text-xs text-gray-500 mt-1">Patient ratings</p>
        </motion.div>
      </div>

      {/* Demographics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Patient Demographics by Age & Gender</h2>
          <div className="space-y-4">
            {mockDemographics.map((demo, index) => {
              const maxTotal = Math.max(...mockDemographics.map(d => d.total));
              const malePercent = (demo.male / demo.total) * 100;
              const femalePercent = (demo.female / demo.total) * 100;
              
              return (
                <motion.div
                  key={demo.ageGroup}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900 w-20">{demo.ageGroup} years</span>
                    <span className="text-sm text-gray-600 font-semibold">{demo.total} patients</span>
                  </div>
                  <div className="flex gap-2 mb-1">
                    <div className="flex-1 flex">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${malePercent}%` }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="bg-blue-500 h-8 flex items-center justify-center rounded-l"
                      >
                        <span className="text-white text-xs font-medium">{demo.male}M</span>
                      </motion.div>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${femalePercent}%` }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="bg-pink-500 h-8 flex items-center justify-center rounded-r"
                      >
                        <span className="text-white text-xs font-medium">{demo.female}F</span>
                      </motion.div>
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Male: {malePercent.toFixed(0)}%</span>
                    <span>Female: {femalePercent.toFixed(0)}%</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-600 mb-1">Total Male</p>
              <p className="text-2xl font-bold text-blue-700">{totalMale}</p>
              <p className="text-xs text-blue-600 mt-1">{((totalMale / totalPatients) * 100).toFixed(1)}%</p>
            </div>
            <div className="text-center p-3 bg-pink-50 rounded-lg">
              <p className="text-sm text-pink-600 mb-1">Total Female</p>
              <p className="text-2xl font-bold text-pink-700">{totalFemale}</p>
              <p className="text-xs text-pink-600 mt-1">{((totalFemale / totalPatients) * 100).toFixed(1)}%</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Age Distribution</h2>
          <div className="space-y-3">
            {mockDemographics.map((demo, index) => {
              const percentage = (demo.total / totalPatients) * 100;
              return (
                <motion.div
                  key={demo.ageGroup}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <span className="w-16 text-sm font-medium text-gray-700">{demo.ageGroup}</span>
                  <div className="flex-1 flex items-center gap-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="h-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-12 text-right">{percentage.toFixed(1)}%</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 p-4 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg border border-purple-200">
            <h3 className="font-semibold text-purple-900 mb-2">Most Common Age Group</h3>
            <p className="text-3xl font-bold text-purple-600">
              {mockDemographics.reduce((max, demo) => demo.total > max.total ? demo : max).ageGroup} years
            </p>
            <p className="text-sm text-purple-700 mt-1">
              {mockDemographics.reduce((max, demo) => demo.total > max.total ? demo : max).total} patients
            </p>
          </div>
        </motion.div>
      </div>

      {/* Service Utilization */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Service Utilization</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Service
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Visits
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Unique Patients
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Duration
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Satisfaction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilization
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockUtilization.map((service, index) => {
                const utilizationPercent = (service.visits / totalVisits) * 100;
                return (
                  <motion.tr
                    key={service.service}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-medium text-gray-900">{service.service}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-gray-900 font-semibold">{service.visits.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-gray-900">{service.uniquePatients.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-900">{service.avgDuration} min</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="font-semibold text-gray-900">{service.satisfaction}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 w-20">
                          <div
                            className="h-2 rounded-full bg-blue-500"
                            style={{ width: `${utilizationPercent}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">{utilizationPercent.toFixed(1)}%</span>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
