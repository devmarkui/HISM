import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Clock, CheckCircle2, Activity, AlertCircle, User, Stethoscope } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canEdit } from '../../config/permissions';

interface DepartmentQueueProps {
  user: UserType;
}

interface QueuePatient {
  id: string;
  tokenNumber: string;
  patientName: string;
  patientId: string;
  department: string;
  doctor: string;
  checkInTime: string;
  appointmentTime?: string;
  priority: 'routine' | 'urgent' | 'emergency';
  status: 'waiting' | 'in-consultation' | 'service-pending' | 'completed';
  chiefComplaint: string;
  waitingTime: number; // minutes
}

const mockDepartmentQueue: QueuePatient[] = [
  {
    id: 'Q001',
    tokenNumber: 'CARD-101',
    patientName: 'John Doe',
    patientId: 'P001',
    department: 'Cardiology',
    doctor: 'Dr. Michael Chen',
    checkInTime: '09:00',
    appointmentTime: '09:15',
    priority: 'urgent',
    status: 'in-consultation',
    chiefComplaint: 'Chest pain, shortness of breath',
    waitingTime: 15,
  },
  {
    id: 'Q002',
    tokenNumber: 'CARD-102',
    patientName: 'Jane Smith',
    patientId: 'P002',
    department: 'Cardiology',
    doctor: 'Dr. Michael Chen',
    checkInTime: '09:30',
    appointmentTime: '09:45',
    priority: 'routine',
    status: 'waiting',
    chiefComplaint: 'Follow-up for hypertension',
    waitingTime: 5,
  },
  {
    id: 'Q003',
    tokenNumber: 'ORTHO-201',
    patientName: 'Bob Johnson',
    patientId: 'P003',
    department: 'Orthopedics',
    doctor: 'Dr. Sarah Wilson',
    checkInTime: '10:00',
    priority: 'routine',
    status: 'service-pending',
    chiefComplaint: 'Knee pain after X-ray',
    waitingTime: 25,
  },
  {
    id: 'Q004',
    tokenNumber: 'CARD-103',
    patientName: 'Alice Brown',
    patientId: 'P004',
    department: 'Cardiology',
    doctor: 'Dr. Michael Chen',
    checkInTime: '10:15',
    appointmentTime: '10:30',
    priority: 'emergency',
    status: 'waiting',
    chiefComplaint: 'Severe chest pain - EMERGENCY',
    waitingTime: 2,
  },
  {
    id: 'Q005',
    tokenNumber: 'PEDI-301',
    patientName: 'Tommy Lee',
    patientId: 'P005',
    department: 'Pediatrics',
    doctor: 'Dr. James Rodriguez',
    checkInTime: '08:45',
    priority: 'routine',
    status: 'completed',
    chiefComplaint: 'Vaccination visit',
    waitingTime: 0,
  },
];

export default function DepartmentQueue({ user }: DepartmentQueueProps) {
  const [queue, setQueue] = useState<QueuePatient[]>(mockDepartmentQueue);
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | QueuePatient['status']>('all');

  const canManageQueue = canEdit(user.role, 'opd-consultation');

  const departments = Array.from(new Set(mockDepartmentQueue.map(p => p.department)));

  const filteredQueue = queue.filter(patient => {
    const matchesDept = selectedDepartment === 'all' || patient.department === selectedDepartment;
    const matchesStatus = filterStatus === 'all' || patient.status === filterStatus;
    return matchesDept && matchesStatus;
  });

  const handleUpdateStatus = (patientId: string, newStatus: QueuePatient['status']) => {
    setQueue(prev => prev.map(patient =>
      patient.id === patientId ? { ...patient, status: newStatus } : patient
    ));
    toast.success('Patient status updated');
  };

  const getStatusColor = (status: QueuePatient['status']) => {
    switch (status) {
      case 'waiting': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'in-consultation': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'service-pending': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'completed': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getPriorityColor = (priority: QueuePatient['priority']) => {
    switch (priority) {
      case 'emergency': return 'bg-red-100 text-red-700 border-red-300';
      case 'urgent': return 'bg-orange-100 text-orange-700 border-orange-300';
      default: return 'bg-blue-100 text-blue-700 border-blue-300';
    }
  };

  const stats = {
    waiting: queue.filter(p => p.status === 'waiting').length,
    inConsultation: queue.filter(p => p.status === 'in-consultation').length,
    servicePending: queue.filter(p => p.status === 'service-pending').length,
    avgWaitTime: Math.round(queue.filter(p => p.status === 'waiting').reduce((sum, p) => sum + p.waitingTime, 0) / queue.filter(p => p.status === 'waiting').length || 0),
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Department Queue Management</h1>
        <p className="text-gray-600">Monitor and manage department-specific patient queues</p>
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
              <p className="text-sm text-gray-600 mb-1">Waiting</p>
              <p className="text-3xl font-bold text-orange-600">{stats.waiting}</p>
            </div>
            <Clock className="w-10 h-10 text-orange-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">In Consultation</p>
              <p className="text-3xl font-bold text-blue-600">{stats.inConsultation}</p>
            </div>
            <Stethoscope className="w-10 h-10 text-blue-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Service Pending</p>
              <p className="text-3xl font-bold text-purple-600">{stats.servicePending}</p>
            </div>
            <Activity className="w-10 h-10 text-purple-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Avg Wait Time</p>
              <p className="text-3xl font-bold text-gray-900">{stats.avgWaitTime}<span className="text-lg">m</span></p>
            </div>
            <Clock className="w-10 h-10 text-gray-400 opacity-20" />
          </div>
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700 mb-2 block">Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700 mb-2 block">Status</label>
            <div className="flex gap-2">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterStatus('waiting')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'waiting' ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Waiting
              </button>
              <button
                onClick={() => setFilterStatus('in-consultation')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'in-consultation' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Active
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Queue List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Patient Queue ({filteredQueue.length})</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {filteredQueue.map((patient, index) => (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              className="p-6 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-16 h-16 rounded-lg flex items-center justify-center font-bold text-lg ${
                    patient.priority === 'emergency' ? 'bg-red-100 text-red-700' :
                    patient.priority === 'urgent' ? 'bg-orange-100 text-orange-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {patient.tokenNumber.split('-')[1]}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{patient.patientName}</h3>
                    <p className="text-sm text-gray-600">{patient.patientId}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(patient.status)}`}>
                    {patient.status.toUpperCase().replace('-', ' ')}
                  </span>
                  {patient.priority !== 'routine' && (
                    <span className={`px-2 py-1 text-xs font-medium rounded border ${getPriorityColor(patient.priority)}`}>
                      {patient.priority.toUpperCase()}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                <div>
                  <p className="text-xs text-gray-600">Department</p>
                  <p className="text-sm font-medium text-gray-900">{patient.department}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Doctor</p>
                  <p className="text-sm font-medium text-gray-900">{patient.doctor}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Check-in Time</p>
                  <p className="text-sm font-medium text-gray-900">{patient.checkInTime}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Waiting Time</p>
                  <p className="text-sm font-medium text-orange-600">{patient.waitingTime} minutes</p>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg mb-3">
                <p className="text-xs font-medium text-gray-700 mb-1">Chief Complaint</p>
                <p className="text-sm text-gray-600">{patient.chiefComplaint}</p>
              </div>

              {canManageQueue && patient.status !== 'completed' && (
                <div className="flex gap-2">
                  {patient.status === 'waiting' && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleUpdateStatus(patient.id, 'in-consultation')}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      Start Consultation
                    </motion.button>
                  )}
                  {patient.status === 'in-consultation' && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleUpdateStatus(patient.id, 'service-pending')}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
                    >
                      Mark Service Pending
                    </motion.button>
                  )}
                  {patient.status === 'service-pending' && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleUpdateStatus(patient.id, 'completed')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Complete Visit
                    </motion.button>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
