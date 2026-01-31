import React from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Calendar,
  Activity,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  DollarSign,
  TestTube,
  Pill,
  Bed,
  ArrowRight,
} from 'lucide-react';
import type { User } from '../../App';
import { getAccessibleModules, hasModuleAccess } from '../../config/permissions';

interface UnifiedDashboardProps {
  user: User;
}

export default function UnifiedDashboard({ user }: UnifiedDashboardProps) {
  const navigate = useNavigate();
  const accessibleModules = getAccessibleModules(user.role);

  // Aggregate stats based on accessible modules
  const stats = [];

  if (hasModuleAccess(user.role, 'patient-management')) {
    stats.push({ 
      label: 'Total Patients', 
      value: '1,248', 
      change: '+12%', 
      icon: Users, 
      color: 'blue',
      module: '/patients'
    });
  }

  if (hasModuleAccess(user.role, 'appointments')) {
    stats.push({ 
      label: 'Today\'s Appointments', 
      value: '42', 
      change: '+8%', 
      icon: Calendar, 
      color: 'green',
      module: '/appointments'
    });
  }

  if (hasModuleAccess(user.role, 'opd-consultation')) {
    stats.push({ 
      label: 'Pending Consultations', 
      value: '15', 
      change: '-3%', 
      icon: Activity, 
      color: 'orange',
      module: '/opd'
    });
  }

  if (hasModuleAccess(user.role, 'laboratory')) {
    stats.push({ 
      label: 'Lab Tests Pending', 
      value: '24', 
      change: '+5%', 
      icon: TestTube, 
      color: 'purple',
      module: '/laboratory'
    });
  }

  if (hasModuleAccess(user.role, 'pharmacy')) {
    stats.push({ 
      label: 'Prescriptions Queue', 
      value: '31', 
      change: '+7%', 
      icon: Pill, 
      color: 'pink',
      module: '/pharmacy'
    });
  }

  if (hasModuleAccess(user.role, 'billing')) {
    stats.push({ 
      label: 'Pending Bills', 
      value: '18', 
      change: '+4%', 
      icon: DollarSign, 
      color: 'emerald',
      module: '/billing'
    });
  }

  if (hasModuleAccess(user.role, 'ipd-ward')) {
    stats.push({ 
      label: 'Occupied Beds', 
      value: '78%', 
      change: '+2%', 
      icon: Bed, 
      color: 'indigo',
      module: '/ipd'
    });
  }

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">
          Welcome back, {user.name}
        </h1>
        <p className="text-gray-600">
          {getRoleGreeting(user.role)}
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4, cursor: 'pointer' }}
              onClick={() => navigate(stat.module)}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <span className={`text-sm font-medium ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
              <div className="text-3xl font-semibold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Access Modules */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6"
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Access</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {accessibleModules.slice(0, 8).map((module, index) => {
            const Icon = getModuleIcon(module.icon);
            return (
              <motion.button
                key={module.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(module.path)}
                className="flex flex-col items-center gap-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-gray-900 text-center">{module.name}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View All
          </button>
        </div>
        <div className="space-y-3">
          {getRelevantActivities(user.role).map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${activity.color}`}></div>
                <div>
                  <div className="font-medium text-gray-900">{activity.title}</div>
                  <div className="text-sm text-gray-600">{activity.description}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">{activity.time}</span>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function getRoleGreeting(role: string): string {
  const greetings: Record<string, string> = {
    admin: 'System overview and administrative controls',
    receptionist: 'Manage patient registration and appointments',
    doctor: 'Your consultation queue and patient records',
    nurse: 'Ward management and patient care tasks',
    lab: 'Laboratory test requests and results',
    pharmacist: 'Prescription queue and inventory',
  };
  return greetings[role] || 'Here\'s your dashboard overview';
}

function getModuleIcon(iconName: string) {
  const icons: Record<string, React.ElementType> = {
    Users,
    Calendar,
    Stethoscope: Activity,
    TestTube,
    Pill,
    DollarSign,
    Bed,
    Settings: Activity,
  };
  return icons[iconName] || Activity;
}

function getRelevantActivities(role: string) {
  const allActivities = {
    admin: [
      { title: 'System Backup Completed', description: 'Daily backup finished successfully', time: '5 min ago', color: 'bg-green-500' },
      { title: 'New User Added', description: 'Dr. Sarah Johnson registered', time: '15 min ago', color: 'bg-blue-500' },
      { title: 'Report Generated', description: 'Monthly revenue report ready', time: '1 hour ago', color: 'bg-purple-500' },
    ],
    receptionist: [
      { title: 'Patient Registered', description: 'John Doe - P001248', time: '2 min ago', color: 'bg-green-500' },
      { title: 'Token Generated', description: 'Token #106 for OPD', time: '8 min ago', color: 'bg-blue-500' },
      { title: 'Payment Received', description: 'Bill #B453 - $310', time: '12 min ago', color: 'bg-emerald-500' },
    ],
    doctor: [
      { title: 'New Patient in Queue', description: 'Jane Smith waiting', time: '3 min ago', color: 'bg-orange-500' },
      { title: 'Lab Results Ready', description: 'John Doe - CBC Report', time: '10 min ago', color: 'bg-blue-500' },
      { title: 'Consultation Completed', description: 'Bob Johnson - Follow-up scheduled', time: '25 min ago', color: 'bg-green-500' },
    ],
    nurse: [
      { title: 'Vitals Recorded', description: 'Ward 3 - Bed 12', time: '5 min ago', color: 'bg-blue-500' },
      { title: 'Medication Administered', description: 'Patient P001 - Antibiotics', time: '18 min ago', color: 'bg-green-500' },
      { title: 'Task Assigned', description: 'Wound dressing - Ward 2', time: '32 min ago', color: 'bg-orange-500' },
    ],
    lab: [
      { title: 'Sample Collected', description: 'CBC - Patient P045', time: '4 min ago', color: 'bg-blue-500' },
      { title: 'Test Completed', description: 'Lipid Profile ready', time: '15 min ago', color: 'bg-green-500' },
      { title: 'Urgent Request', description: 'Blood Glucose - STAT', time: '22 min ago', color: 'bg-red-500' },
    ],
    pharmacist: [
      { title: 'Prescription Dispensed', description: '3 medications - Patient P023', time: '6 min ago', color: 'bg-green-500' },
      { title: 'Stock Alert', description: 'Amoxicillin running low', time: '28 min ago', color: 'bg-orange-500' },
      { title: 'New Prescription', description: 'Dr. Chen - 2 items', time: '35 min ago', color: 'bg-blue-500' },
    ],
  };

  return allActivities[role] || allActivities.admin;
}
