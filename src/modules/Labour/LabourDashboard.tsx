import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Baby, Heart, Activity, Calendar, Users, TrendingUp, AlertCircle, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { User as UserType } from '../../App';

interface LabourDashboardProps {
  user: UserType;
}

interface LabourCaseCard {
  id: string;
  motherName: string;
  motherId: string;
  age: number;
  gravida: number;
  para: number;
  gestationalAge: number;
  admissionTime: string;
  status: 'Antenatal' | 'Admitted' | 'In-Labour' | 'Delivery' | 'Post-Partum' | 'Discharged';
  labourDuration?: number; // hours
  cervicalDilation?: number; // cm
  priority: 'Normal' | 'High-Risk';
  attendingDoctor: string;
}

const mockLabourCases: LabourCaseCard[] = [
  {
    id: 'LAB000001',
    motherName: 'Sarah Williams',
    motherId: 'P000245',
    age: 28,
    gravida: 2,
    para: 1,
    gestationalAge: 39,
    admissionTime: '2025-01-29T08:30:00',
    status: 'In-Labour',
    labourDuration: 4.5,
    cervicalDilation: 6,
    priority: 'Normal',
    attendingDoctor: 'Dr. Emily Johnson',
  },
  {
    id: 'LAB000002',
    motherName: 'Maria Rodriguez',
    motherId: 'P000312',
    age: 35,
    gravida: 3,
    para: 2,
    gestationalAge: 38,
    admissionTime: '2025-01-29T14:15:00',
    status: 'Admitted',
    priority: 'High-Risk',
    attendingDoctor: 'Dr. Emily Johnson',
  },
  {
    id: 'LAB000003',
    motherName: 'Jennifer Chen',
    motherId: 'P000198',
    age: 26,
    gravida: 1,
    para: 0,
    gestationalAge: 40,
    admissionTime: '2025-01-29T18:45:00',
    status: 'Delivery',
    labourDuration: 8.2,
    cervicalDilation: 10,
    priority: 'Normal',
    attendingDoctor: 'Dr. Michael Brown',
  },
  {
    id: 'LAB000004',
    motherName: 'Lisa Thompson',
    motherId: 'P000421',
    age: 32,
    gravida: 2,
    para: 1,
    gestationalAge: 37,
    admissionTime: '2025-01-28T22:00:00',
    status: 'Post-Partum',
    priority: 'Normal',
    attendingDoctor: 'Dr. Emily Johnson',
  },
];

export default function LabourDashboard({ user }: LabourDashboardProps) {
  const navigate = useNavigate();
  const [labourCases] = useState<LabourCaseCard[]>(mockLabourCases);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredCases = filterStatus === 'all' 
    ? labourCases 
    : labourCases.filter(c => c.status === filterStatus);

  const stats = {
    totalAdmitted: labourCases.filter(c => ['Admitted', 'In-Labour', 'Delivery'].includes(c.status)).length,
    inLabour: labourCases.filter(c => c.status === 'In-Labour').length,
    deliveriesToday: labourCases.filter(c => c.status === 'Delivery' || c.status === 'Post-Partum').length,
    highRisk: labourCases.filter(c => c.priority === 'High-Risk').length,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Antenatal': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'Admitted': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'In-Labour': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'Delivery': return 'bg-red-100 text-red-700 border-red-300';
      case 'Post-Partum': return 'bg-green-100 text-green-700 border-green-300';
      case 'Discharged': return 'bg-gray-100 text-gray-700 border-gray-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getPriorityBadge = (priority: string) => {
    return priority === 'High-Risk' 
      ? 'bg-red-500 text-white' 
      : 'bg-green-500 text-white';
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Baby className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Labour & Delivery</h1>
              <p className="text-gray-600">Maternity care and childbirth management</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/labour/admit')}
            className="flex items-center gap-2 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Admit Mother
          </motion.button>
        </div>
      </motion.div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 opacity-80" />
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-sm opacity-90 mb-1">Currently Admitted</p>
          <p className="text-3xl font-bold">{stats.totalAdmitted}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-2">
            <Activity className="w-8 h-8 opacity-80" />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-3 h-3 bg-white rounded-full"
            />
          </div>
          <p className="text-sm opacity-90 mb-1">Active Labour</p>
          <p className="text-3xl font-bold">{stats.inLabour}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-2">
            <Baby className="w-8 h-8 opacity-80" />
            <Calendar className="w-5 h-5" />
          </div>
          <p className="text-sm opacity-90 mb-1">Deliveries Today</p>
          <p className="text-3xl font-bold">{stats.deliveriesToday}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-2">
            <AlertCircle className="w-8 h-8 opacity-80" />
            <Heart className="w-5 h-5" />
          </div>
          <p className="text-sm opacity-90 mb-1">High-Risk Cases</p>
          <p className="text-3xl font-bold">{stats.highRisk}</p>
        </motion.div>
      </div>

      {/* Filter Tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6 bg-white rounded-xl p-4 shadow-sm border border-gray-200"
      >
        <div className="flex gap-2 overflow-x-auto">
          {['all', 'Admitted', 'In-Labour', 'Delivery', 'Post-Partum'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                filterStatus === status
                  ? 'bg-pink-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status === 'all' ? 'All Cases' : status.replace('-', ' ')}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Labour Cases Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCases.map((labourCase, index) => (
          <motion.div
            key={labourCase.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02, y: -4 }}
            onClick={() => navigate(`/labour/case/${labourCase.id}`)}
            className="bg-white rounded-xl p-6 shadow-sm border-2 border-gray-200 hover:border-pink-400 cursor-pointer transition-all"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  {labourCase.motherName.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{labourCase.motherName}</h3>
                  <p className="text-sm text-gray-600">{labourCase.motherId} • {labourCase.age}Y</p>
                </div>
              </div>
              <span className={`px-2 py-1 text-xs font-bold rounded ${getPriorityBadge(labourCase.priority)}`}>
                {labourCase.priority === 'High-Risk' ? '⚠️ HIGH RISK' : '✓ NORMAL'}
              </span>
            </div>

            {/* Status Badge */}
            <div className="mb-4">
              <span className={`inline-block px-3 py-1 text-sm font-semibold rounded border-2 ${getStatusColor(labourCase.status)}`}>
                {labourCase.status.replace('-', ' ').toUpperCase()}
              </span>
            </div>

            {/* Clinical Info */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">Obstetric History</p>
                <p className="font-semibold text-gray-900">G{labourCase.gravida}P{labourCase.para}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">Gestational Age</p>
                <p className="font-semibold text-gray-900">{labourCase.gestationalAge} weeks</p>
              </div>
            </div>

            {/* Labour Progress (if in labour) */}
            {labourCase.status === 'In-Labour' && (
              <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-900">Labour Progress</span>
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    <Activity className="w-4 h-4 text-orange-600" />
                  </motion.div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600">Duration:</span>
                    <span className="ml-2 font-semibold text-gray-900">{labourCase.labourDuration}h</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Dilation:</span>
                    <span className="ml-2 font-semibold text-gray-900">{labourCase.cervicalDilation}cm</span>
                  </div>
                </div>
              </div>
            )}

            {/* Delivery Status */}
            {labourCase.status === 'Delivery' && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="flex items-center gap-2"
                >
                  <Heart className="w-5 h-5 text-red-600" />
                  <span className="font-semibold text-red-900">DELIVERY IN PROGRESS</span>
                </motion.div>
              </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Admitted {new Date(labourCase.admissionTime).toLocaleString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}</span>
              </div>
              <div className="text-sm text-gray-600">
                Dr. {labourCase.attendingDoctor.split(' ')[1]}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredCases.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-200"
        >
          <Baby className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500 text-lg mb-2">No cases in this category</p>
          <p className="text-gray-400 text-sm">Cases will appear here when available</p>
        </motion.div>
      )}

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <button
          onClick={() => navigate('/labour/admit')}
          className="p-4 bg-white border-2 border-pink-300 rounded-lg hover:bg-pink-50 transition-colors text-left"
        >
          <p className="font-semibold text-pink-700 mb-1">Admit New Mother</p>
          <p className="text-xs text-pink-600">Register labour admission</p>
        </button>
        <button
          onClick={() => navigate('/labour/antenatal')}
          className="p-4 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-50 transition-colors text-left"
        >
          <p className="font-semibold text-blue-700 mb-1">Antenatal Clinic</p>
          <p className="text-xs text-blue-600">Schedule checkups and scans</p>
        </button>
        <button
          onClick={() => navigate('/labour/reports')}
          className="p-4 bg-white border-2 border-purple-300 rounded-lg hover:bg-purple-50 transition-colors text-left"
        >
          <p className="font-semibold text-purple-700 mb-1">Delivery Reports</p>
          <p className="text-xs text-purple-600">View statistics and outcomes</p>
        </button>
      </motion.div>
    </div>
  );
}
