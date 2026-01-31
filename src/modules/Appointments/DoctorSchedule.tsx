import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Plus, Edit, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';
import { canCreate, canEdit, canDelete } from '../../config/permissions';

interface DoctorScheduleProps {
  user: User;
}

interface Schedule {
  id: string;
  doctorId: string;
  doctorName: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  maxPatients: number;
  consultationDuration: number;
  location: string;
  status: 'active' | 'cancelled';
}

interface Session {
  id: string;
  doctorId: string;
  doctorName: string;
  date: string;
  startTime: string;
  endTime: string;
  totalSlots: number;
  bookedSlots: number;
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
}

const mockSchedules: Schedule[] = [
  {
    id: 'SCH001',
    doctorId: 'D001',
    doctorName: 'Dr. Michael Chen',
    dayOfWeek: 'Monday',
    startTime: '09:00',
    endTime: '13:00',
    maxPatients: 16,
    consultationDuration: 15,
    location: 'OPD Room 1',
    status: 'active',
  },
  {
    id: 'SCH002',
    doctorId: 'D001',
    doctorName: 'Dr. Michael Chen',
    dayOfWeek: 'Wednesday',
    startTime: '14:00',
    endTime: '18:00',
    maxPatients: 16,
    consultationDuration: 15,
    location: 'OPD Room 1',
    status: 'active',
  },
  {
    id: 'SCH003',
    doctorId: 'D002',
    doctorName: 'Dr. Sarah Wilson',
    dayOfWeek: 'Tuesday',
    startTime: '10:00',
    endTime: '14:00',
    maxPatients: 12,
    consultationDuration: 20,
    location: 'OPD Room 2',
    status: 'active',
  },
  {
    id: 'SCH004',
    doctorId: 'D002',
    doctorName: 'Dr. Sarah Wilson',
    dayOfWeek: 'Thursday',
    startTime: '15:00',
    endTime: '19:00',
    maxPatients: 12,
    consultationDuration: 20,
    location: 'OPD Room 2',
    status: 'active',
  },
];

const mockSessions: Session[] = [
  {
    id: 'SES001',
    doctorId: 'D001',
    doctorName: 'Dr. Michael Chen',
    date: '2025-01-29',
    startTime: '09:00',
    endTime: '13:00',
    totalSlots: 16,
    bookedSlots: 12,
    status: 'in-progress',
  },
  {
    id: 'SES002',
    doctorId: 'D002',
    doctorName: 'Dr. Sarah Wilson',
    date: '2025-01-29',
    startTime: '15:00',
    endTime: '19:00',
    totalSlots: 12,
    bookedSlots: 8,
    status: 'scheduled',
  },
  {
    id: 'SES003',
    doctorId: 'D001',
    doctorName: 'Dr. Michael Chen',
    date: '2025-01-30',
    startTime: '14:00',
    endTime: '18:00',
    totalSlots: 16,
    bookedSlots: 5,
    status: 'scheduled',
  },
];

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function DoctorSchedule({ user }: DoctorScheduleProps) {
  const [activeTab, setActiveTab] = useState<'schedules' | 'sessions'>('schedules');
  const [selectedDoctor, setSelectedDoctor] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState(false);

  const canCreateSchedule = canCreate(user.role, 'appointments');
  const canEditSchedule = canEdit(user.role, 'appointments');
  const canDeleteSchedule = canDelete(user.role, 'appointments');

  const filteredSchedules = selectedDoctor === 'all'
    ? mockSchedules
    : mockSchedules.filter(s => s.doctorId === selectedDoctor);

  const filteredSessions = selectedDoctor === 'all'
    ? mockSessions
    : mockSessions.filter(s => s.doctorId === selectedDoctor);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700 border-green-300';
      case 'scheduled': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'in-progress': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'completed': return 'bg-green-100 text-green-700 border-green-300';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getAvailabilityPercentage = (session: Session) => {
    const available = session.totalSlots - session.bookedSlots;
    return (available / session.totalSlots) * 100;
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Doctor Schedule & Availability</h1>
            <p className="text-gray-600">Manage doctor schedules and sessions</p>
          </div>
          {canCreateSchedule && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Schedule
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('schedules')}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'schedules'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          Weekly Schedules ({mockSchedules.length})
        </button>
        <button
          onClick={() => setActiveTab('sessions')}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            activeTab === 'sessions'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          Today's Sessions ({mockSessions.filter(s => s.date === '2025-01-29').length})
        </button>
      </div>

      {/* Doctor Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-gray-700">Filter by Doctor:</label>
          <select
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Doctors</option>
            <option value="D001">Dr. Michael Chen</option>
            <option value="D002">Dr. Sarah Wilson</option>
            <option value="D003">Dr. James Rodriguez</option>
          </select>
        </div>
      </motion.div>

      {/* Weekly Schedules Tab */}
      {activeTab === 'schedules' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-xl shadow-sm border border-gray-200"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recurring Weekly Schedules</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Doctor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Day</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Max Patients</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredSchedules.map((schedule, index) => (
                  <motion.tr
                    key={schedule.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.03 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{schedule.doctorName}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded">
                        {schedule.dayOfWeek}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {schedule.startTime} - {schedule.endTime}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{schedule.consultationDuration} min</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{schedule.maxPatients}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{schedule.location}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(schedule.status)}`}>
                        {schedule.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {canEditSchedule && (
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          >
                            <Edit className="w-4 h-4" />
                          </motion.button>
                        )}
                        {canDeleteSchedule && (
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => toast.error('Delete functionality - Backend integration needed')}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* Today's Sessions Tab */}
      {activeTab === 'sessions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSessions.map((session, index) => {
            const availabilityPercent = getAvailabilityPercentage(session);
            return (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{session.doctorName}</h3>
                    <p className="text-sm text-gray-600">{session.date}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(session.status)}`}>
                    {session.status.toUpperCase().replace('-', ' ')}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{session.startTime} - {session.endTime}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{session.bookedSlots} / {session.totalSlots} slots booked</span>
                  </div>
                </div>

                {/* Availability Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Availability</span>
                    <span>{session.totalSlots - session.bookedSlots} slots left</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        availabilityPercent > 50 ? 'bg-green-500' :
                        availabilityPercent > 20 ? 'bg-yellow-500' :
                        'bg-red-500'
                      }`}
                      style={{ width: `${availabilityPercent}%` }}
                    />
                  </div>
                </div>

                {/* Status Icon */}
                <div className="flex items-center justify-center pt-4 border-t border-gray-200">
                  {session.status === 'in-progress' ? (
                    <div className="flex items-center gap-2 text-yellow-600">
                      <Clock className="w-5 h-5" />
                      <span className="text-sm font-medium">Session In Progress</span>
                    </div>
                  ) : session.status === 'scheduled' && availabilityPercent > 0 ? (
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="text-sm font-medium">Accepting Appointments</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-red-600">
                      <AlertCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">Fully Booked</span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Add Schedule Form Modal */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowAddForm(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl p-6 max-w-2xl w-full"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Add Doctor Schedule</h2>
            <p className="text-gray-600 mb-4">
              Schedule form with doctor selection, day of week, time slots, consultation duration, max patients, and location.
            </p>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  toast.success('Schedule added successfully!');
                  setShowAddForm(false);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Schedule
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
