import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Users, Search, UserPlus, FileText, Activity } from 'lucide-react';
import type { User } from '../../App';
import { canCreate } from '../../config/permissions';

interface PatientManagementProps {
  user: User;
}

export default function PatientManagement({ user }: PatientManagementProps) {
  const navigate = useNavigate();
  const canCreatePatient = canCreate(user.role, 'patient-management');

  const stats = [
    { label: 'Total Patients', value: '1,248', icon: Users, color: 'blue' },
    { label: 'New Today', value: '24', icon: UserPlus, color: 'green' },
    { label: 'Active Records', value: '987', icon: FileText, color: 'purple' },
    { label: 'Visits Today', value: '87', icon: Activity, color: 'orange' },
  ];

  const quickActions = [
    {
      label: 'Search Patient',
      description: 'Find existing patient records',
      icon: Search,
      action: () => navigate('/patients/search'),
      color: 'blue',
      enabled: true,
    },
    {
      label: 'Register New Patient',
      description: 'Add new patient to system',
      icon: UserPlus,
      action: () => navigate('/patients/register'),
      color: 'green',
      enabled: canCreatePatient,
    },
    {
      label: 'Patient Records',
      description: 'View all patient files',
      icon: FileText,
      action: () => navigate('/patients/search'),
      color: 'purple',
      enabled: true,
    },
  ];

  const recentPatients = [
    { id: 'P001', name: 'John Doe', age: 45, lastVisit: '2025-01-29', status: 'Active' },
    { id: 'P002', name: 'Jane Smith', age: 32, lastVisit: '2025-01-29', status: 'Active' },
    { id: 'P003', name: 'Bob Johnson', age: 58, lastVisit: '2025-01-28', status: 'Active' },
    { id: 'P004', name: 'Alice Brown', age: 28, lastVisit: '2025-01-29', status: 'Active' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Patient Management</h1>
        <p className="text-gray-600">Search, register, and manage patient records</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
            >
              <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                <Icon className={`w-6 h-6 text-${stat.color}-600`} />
              </div>
              <div className="text-3xl font-semibold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6"
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                whileHover={{ scale: action.enabled ? 1.02 : 1 }}
                whileTap={{ scale: action.enabled ? 0.98 : 1 }}
                onClick={action.action}
                disabled={!action.enabled}
                className={`
                  p-6 rounded-xl border-2 text-left transition-all
                  ${action.enabled 
                    ? `border-${action.color}-200 hover:border-${action.color}-300 bg-${action.color}-50 hover:bg-${action.color}-100` 
                    : 'border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed'
                  }
                `}
              >
                <Icon className={`w-8 h-8 text-${action.color}-600 mb-3`} />
                <h3 className="font-semibold text-gray-900 mb-1">{action.label}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
                {!action.enabled && (
                  <p className="text-xs text-red-600 mt-2">No permission</p>
                )}
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Recent Patients */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Recent Patients</h2>
          <button
            onClick={() => navigate('/patients/search')}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Patient ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Age</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Last Visit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentPatients.map((patient, index) => (
                <motion.tr
                  key={patient.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {patient.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {patient.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {patient.age} years
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {patient.lastVisit}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
                      {patient.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button
                      onClick={() => navigate(`/patients/${patient.id}`)}
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      View
                    </button>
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
