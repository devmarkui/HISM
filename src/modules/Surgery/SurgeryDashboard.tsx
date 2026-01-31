import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Scissors, Calendar, Clock, Users, TrendingUp, AlertTriangle, Plus, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { User as UserType } from '../../App';

interface SurgeryDashboardProps {
  user: UserType;
}

interface SurgeryCase {
  id: string;
  patientName: string;
  patientId: string;
  age: number;
  gender: string;
  surgeryName: string;
  surgeryType: 'General' | 'Orthopedic' | 'ENT' | 'Laparoscopy' | 'Endoscopy' | 'Emergency';
  procedureType: 'Elective' | 'Emergency';
  status: 'Requested' | 'Scheduled' | 'Pre-Op-Check' | 'In-Progress' | 'Completed' | 'Post-Op-Care' | 'Cancelled';
  scheduledDate?: string;
  scheduledTime?: string;
  otRoom?: string;
  primarySurgeon: string;
  anesthetist?: string;
  estimatedDuration?: number; // minutes
  priority: 'Routine' | 'Urgent' | 'Emergency';
  preOpDiagnosis: string;
}

const mockSurgeryCases: SurgeryCase[] = [
  {
    id: 'SURG000001',
    patientName: 'Robert Johnson',
    patientId: 'P000156',
    age: 58,
    gender: 'Male',
    surgeryName: 'Laparoscopic Cholecystectomy',
    surgeryType: 'Laparoscopy',
    procedureType: 'Elective',
    status: 'In-Progress',
    scheduledDate: '2025-01-29',
    scheduledTime: '09:00',
    otRoom: 'OT-1',
    primarySurgeon: 'Dr. Michael Anderson',
    anesthetist: 'Dr. Sarah Chen',
    estimatedDuration: 120,
    priority: 'Routine',
    preOpDiagnosis: 'Cholelithiasis with chronic cholecystitis',
  },
  {
    id: 'SURG000002',
    patientName: 'Emma Davis',
    patientId: 'P000287',
    age: 42,
    gender: 'Female',
    surgeryName: 'Total Knee Replacement',
    surgeryType: 'Orthopedic',
    procedureType: 'Elective',
    status: 'Scheduled',
    scheduledDate: '2025-01-29',
    scheduledTime: '14:00',
    otRoom: 'OT-2',
    primarySurgeon: 'Dr. James Wilson',
    anesthetist: 'Dr. Sarah Chen',
    estimatedDuration: 180,
    priority: 'Routine',
    preOpDiagnosis: 'Severe osteoarthritis right knee',
  },
  {
    id: 'SURG000003',
    patientName: 'David Martinez',
    patientId: 'P000412',
    age: 35,
    gender: 'Male',
    surgeryName: 'Appendectomy',
    surgeryType: 'General',
    procedureType: 'Emergency',
    status: 'Pre-Op-Check',
    scheduledDate: '2025-01-29',
    scheduledTime: '11:30',
    otRoom: 'OT-3',
    primarySurgeon: 'Dr. Emily Thompson',
    anesthetist: 'Dr. Mark Brown',
    estimatedDuration: 60,
    priority: 'Emergency',
    preOpDiagnosis: 'Acute appendicitis',
  },
  {
    id: 'SURG000004',
    patientName: 'Lisa Anderson',
    patientId: 'P000198',
    age: 28,
    gender: 'Female',
    surgeryName: 'Tonsillectomy',
    surgeryType: 'ENT',
    procedureType: 'Elective',
    status: 'Scheduled',
    scheduledDate: '2025-01-30',
    scheduledTime: '10:00',
    otRoom: 'OT-1',
    primarySurgeon: 'Dr. Richard Lee',
    anesthetist: 'Dr. Sarah Chen',
    estimatedDuration: 45,
    priority: 'Routine',
    preOpDiagnosis: 'Chronic tonsillitis',
  },
  {
    id: 'SURG000005',
    patientName: 'Michael Brown',
    patientId: 'P000523',
    age: 65,
    gender: 'Male',
    surgeryName: 'Hernia Repair',
    surgeryType: 'General',
    procedureType: 'Elective',
    status: 'Requested',
    primarySurgeon: 'Dr. Michael Anderson',
    estimatedDuration: 90,
    priority: 'Routine',
    preOpDiagnosis: 'Inguinal hernia',
  },
];

export default function SurgeryDashboard({ user }: SurgeryDashboardProps) {
  const navigate = useNavigate();
  const [surgeryCases] = useState<SurgeryCase[]>(mockSurgeryCases);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterDate, setFilterDate] = useState<string>('today');

  const today = new Date().toISOString().split('T')[0];
  
  const filteredCases = surgeryCases.filter(c => {
    const statusMatch = filterStatus === 'all' || c.status === filterStatus;
    const dateMatch = filterDate === 'all' || 
                      (filterDate === 'today' && c.scheduledDate === today) ||
                      (filterDate === 'upcoming' && c.scheduledDate && c.scheduledDate > today);
    return statusMatch && dateMatch;
  });

  const stats = {
    todaySurgeries: surgeryCases.filter(c => c.scheduledDate === today).length,
    inProgress: surgeryCases.filter(c => c.status === 'In-Progress').length,
    scheduled: surgeryCases.filter(c => c.status === 'Scheduled').length,
    emergency: surgeryCases.filter(c => c.priority === 'Emergency').length,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Requested': return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'Scheduled': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'Pre-Op-Check': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'In-Progress': return 'bg-green-100 text-green-700 border-green-300';
      case 'Completed': return 'bg-teal-100 text-teal-700 border-teal-300';
      case 'Post-Op-Care': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'Cancelled': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'Emergency': return 'bg-red-500 text-white';
      case 'Urgent': return 'bg-orange-500 text-white';
      default: return 'bg-blue-500 text-white';
    }
  };

  const getSurgeryTypeIcon = (type: string) => {
    // All use Scissors for simplicity, but with different colors
    return <Scissors className="w-5 h-5" />;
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
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-teal-600 rounded-xl flex items-center justify-center">
              <Scissors className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Operation Theatre</h1>
              <p className="text-gray-600">Surgical procedures and OT management</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/surgery/request')}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Request Surgery
          </motion.button>
        </div>
      </motion.div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 opacity-80" />
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-sm opacity-90 mb-1">Today's Surgeries</p>
          <p className="text-3xl font-bold">{stats.todaySurgeries}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-2">
            <Activity className="w-8 h-8 opacity-80" />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-3 h-3 bg-white rounded-full"
            />
          </div>
          <p className="text-sm opacity-90 mb-1">In Progress</p>
          <p className="text-3xl font-bold">{stats.inProgress}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 opacity-80" />
            <Users className="w-5 h-5" />
          </div>
          <p className="text-sm opacity-90 mb-1">Scheduled</p>
          <p className="text-3xl font-bold">{stats.scheduled}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-6 text-white shadow-lg"
        >
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="w-8 h-8 opacity-80" />
            <span className="text-sm font-medium bg-white bg-opacity-20 px-2 py-1 rounded">URGENT</span>
          </div>
          <p className="text-sm opacity-90 mb-1">Emergency Cases</p>
          <p className="text-3xl font-bold">{stats.emergency}</p>
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6 bg-white rounded-xl p-4 shadow-sm border border-gray-200"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Status Filter</label>
            <div className="flex gap-2 overflow-x-auto">
              {['all', 'Scheduled', 'Pre-Op-Check', 'In-Progress', 'Post-Op-Care'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                    filterStatus === status
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {status === 'all' ? 'All' : status.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
          <div className="w-full md:w-48">
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Filter</label>
            <select
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="today">Today</option>
              <option value="upcoming">Upcoming</option>
              <option value="all">All Dates</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Surgery Cases Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCases.map((surgery, index) => (
          <motion.div
            key={surgery.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.02, y: -4 }}
            onClick={() => navigate(`/surgery/case/${surgery.id}`)}
            className="bg-white rounded-xl p-6 shadow-sm border-2 border-gray-200 hover:border-blue-400 cursor-pointer transition-all"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-teal-500 rounded-full flex items-center justify-center text-white font-bold">
                  {surgery.patientName.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{surgery.patientName}</h3>
                  <p className="text-sm text-gray-600">{surgery.patientId} • {surgery.age}Y • {surgery.gender}</p>
                </div>
              </div>
              <span className={`px-2 py-1 text-xs font-bold rounded ${getPriorityBadge(surgery.priority)}`}>
                {surgery.priority === 'Emergency' ? '🚨 EMERGENCY' : surgery.priority.toUpperCase()}
              </span>
            </div>

            {/* Surgery Details */}
            <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-teal-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                {getSurgeryTypeIcon(surgery.surgeryType)}
                <h4 className="font-semibold text-gray-900">{surgery.surgeryName}</h4>
              </div>
              <p className="text-sm text-gray-700">{surgery.preOpDiagnosis}</p>
            </div>

            {/* Status Badge */}
            <div className="mb-4">
              <span className={`inline-block px-3 py-1 text-sm font-semibold rounded border-2 ${getStatusColor(surgery.status)}`}>
                {surgery.status === 'In-Progress' && (
                  <motion.span
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="inline-block mr-2"
                  >
                    ⚡
                  </motion.span>
                )}
                {surgery.status.replace('-', ' ').toUpperCase()}
              </span>
            </div>

            {/* Schedule & Team */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {surgery.scheduledDate && (
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">Scheduled</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(surgery.scheduledDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                  {surgery.scheduledTime && (
                    <p className="text-sm text-gray-600">{surgery.scheduledTime}</p>
                  )}
                </div>
              )}
              {surgery.otRoom && (
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">OT Room</p>
                  <p className="font-semibold text-gray-900">{surgery.otRoom}</p>
                </div>
              )}
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600 mb-1">Type</p>
                <p className="font-semibold text-gray-900">{surgery.surgeryType}</p>
              </div>
              {surgery.estimatedDuration && (
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">Duration</p>
                  <p className="font-semibold text-gray-900">{surgery.estimatedDuration} min</p>
                </div>
              )}
            </div>

            {/* Team */}
            <div className="pt-4 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-gray-600">Surgeon:</p>
                  <p className="font-medium text-gray-900">Dr. {surgery.primarySurgeon.split(' ')[1]}</p>
                </div>
                {surgery.anesthetist && (
                  <div>
                    <p className="text-gray-600">Anesthetist:</p>
                    <p className="font-medium text-gray-900">Dr. {surgery.anesthetist.split(' ')[1]}</p>
                  </div>
                )}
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
          <Scissors className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500 text-lg mb-2">No surgeries found</p>
          <p className="text-gray-400 text-sm">Try adjusting your filters</p>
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
          onClick={() => navigate('/surgery/request')}
          className="p-4 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-50 transition-colors text-left"
        >
          <p className="font-semibold text-blue-700 mb-1">Request Surgery</p>
          <p className="text-xs text-blue-600">Schedule new surgical procedure</p>
        </button>
        <button
          onClick={() => navigate('/surgery/ot-schedule')}
          className="p-4 bg-white border-2 border-green-300 rounded-lg hover:bg-green-50 transition-colors text-left"
        >
          <p className="font-semibold text-green-700 mb-1">OT Schedule</p>
          <p className="text-xs text-green-600">View operation theatre calendar</p>
        </button>
        <button
          onClick={() => navigate('/surgery/reports')}
          className="p-4 bg-white border-2 border-purple-300 rounded-lg hover:bg-purple-50 transition-colors text-left"
        >
          <p className="font-semibold text-purple-700 mb-1">Surgery Reports</p>
          <p className="text-xs text-purple-600">Analytics and statistics</p>
        </button>
      </motion.div>
    </div>
  );
}
