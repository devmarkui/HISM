import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Calendar, Clock, MapPin, Users, Save, Trash2, Copy } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canCreate, canDelete } from '../../config/permissions';

interface SessionManagementProps {
  user: UserType;
}

interface OPDSession {
  id: string;
  doctorId: string;
  doctorName: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  maxPatients: number;
  slotDuration: number; // in minutes
  location: string;
  sessionType: 'regular' | 'special' | 'consultation';
  status: 'active' | 'inactive';
  breakTime?: { start: string; end: string };
}

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const mockSessions: OPDSession[] = [
  {
    id: 'SES001',
    doctorId: 'DOC001',
    doctorName: 'Dr. Michael Chen',
    dayOfWeek: 'Monday',
    startTime: '09:00',
    endTime: '13:00',
    maxPatients: 16,
    slotDuration: 15,
    location: 'OPD-1',
    sessionType: 'regular',
    status: 'active',
    breakTime: { start: '11:00', end: '11:15' },
  },
  {
    id: 'SES002',
    doctorId: 'DOC001',
    doctorName: 'Dr. Michael Chen',
    dayOfWeek: 'Monday',
    startTime: '14:00',
    endTime: '17:00',
    maxPatients: 12,
    slotDuration: 15,
    location: 'OPD-1',
    sessionType: 'regular',
    status: 'active',
  },
  {
    id: 'SES003',
    doctorId: 'DOC001',
    doctorName: 'Dr. Michael Chen',
    dayOfWeek: 'Wednesday',
    startTime: '09:00',
    endTime: '13:00',
    maxPatients: 16,
    slotDuration: 15,
    location: 'OPD-1',
    sessionType: 'regular',
    status: 'active',
  },
  {
    id: 'SES004',
    doctorId: 'DOC002',
    doctorName: 'Dr. Sarah Wilson',
    dayOfWeek: 'Tuesday',
    startTime: '09:00',
    endTime: '12:00',
    maxPatients: 15,
    slotDuration: 12,
    location: 'OPD-2',
    sessionType: 'regular',
    status: 'active',
  },
];

export default function SessionManagement({ user }: SessionManagementProps) {
  const [sessions, setSessions] = useState<OPDSession[]>(mockSessions);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingSession, setEditingSession] = useState<OPDSession | null>(null);
  const [formData, setFormData] = useState<Partial<OPDSession>>({
    dayOfWeek: 'Monday',
    startTime: '09:00',
    endTime: '12:00',
    maxPatients: 16,
    slotDuration: 15,
    location: 'OPD-1',
    sessionType: 'regular',
    status: 'active',
  });

  const canCreateSession = canCreate(user.role, 'appointments');
  const canDeleteSession = canDelete(user.role, 'appointments');

  const handleCreateSession = () => {
    if (!formData.doctorId || !formData.doctorName) {
      toast.error('Please select a doctor');
      return;
    }

    const newSession: OPDSession = {
      id: `SES${String(sessions.length + 1).padStart(3, '0')}`,
      doctorId: formData.doctorId!,
      doctorName: formData.doctorName!,
      dayOfWeek: formData.dayOfWeek!,
      startTime: formData.startTime!,
      endTime: formData.endTime!,
      maxPatients: formData.maxPatients!,
      slotDuration: formData.slotDuration!,
      location: formData.location!,
      sessionType: formData.sessionType!,
      status: formData.status!,
      breakTime: formData.breakTime,
    };

    setSessions([...sessions, newSession]);
    toast.success('OPD Session created successfully');
    setShowCreateModal(false);
    resetForm();
  };

  const handleUpdateSession = () => {
    if (!editingSession) return;

    setSessions(sessions.map(s => 
      s.id === editingSession.id ? { ...editingSession, ...formData } : s
    ));
    toast.success('Session updated successfully');
    setEditingSession(null);
    resetForm();
  };

  const handleDeleteSession = (sessionId: string) => {
    setSessions(sessions.filter(s => s.id !== sessionId));
    toast.success('Session deleted successfully');
  };

  const handleDuplicateSession = (session: OPDSession) => {
    const newSession = {
      ...session,
      id: `SES${String(sessions.length + 1).padStart(3, '0')}`,
    };
    setSessions([...sessions, newSession]);
    toast.success('Session duplicated successfully');
  };

  const resetForm = () => {
    setFormData({
      dayOfWeek: 'Monday',
      startTime: '09:00',
      endTime: '12:00',
      maxPatients: 16,
      slotDuration: 15,
      location: 'OPD-1',
      sessionType: 'regular',
      status: 'active',
    });
  };

  const calculateSlots = (startTime: string, endTime: string, slotDuration: number, breakTime?: { start: string; end: string }) => {
    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);
    const totalMinutes = (endHour * 60 + endMin) - (startHour * 60 + startMin);
    
    let availableMinutes = totalMinutes;
    if (breakTime) {
      const [breakStartH, breakStartM] = breakTime.start.split(':').map(Number);
      const [breakEndH, breakEndM] = breakTime.end.split(':').map(Number);
      const breakDuration = (breakEndH * 60 + breakEndM) - (breakStartH * 60 + breakStartM);
      availableMinutes -= breakDuration;
    }
    
    return Math.floor(availableMinutes / slotDuration);
  };

  const groupSessionsByDay = () => {
    const grouped: Record<string, OPDSession[]> = {};
    daysOfWeek.forEach(day => {
      grouped[day] = sessions.filter(s => s.dayOfWeek === day);
    });
    return grouped;
  };

  const sessionsByDay = groupSessionsByDay();

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">OPD Session Management</h1>
            <p className="text-gray-600">Configure doctor availability and OPD schedules</p>
          </div>
          {canCreateSession && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create Session
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Weekly Session Grid */}
      <div className="grid grid-cols-1 gap-6">
        {daysOfWeek.map((day, dayIndex) => {
          const daySessions = sessionsByDay[day];
          
          return (
            <motion.div
              key={day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: dayIndex * 0.05 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200"
            >
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <h3 className="font-semibold text-gray-900">{day}</h3>
                  </div>
                  <span className="text-sm text-gray-600">{daySessions.length} sessions</span>
                </div>
              </div>

              {daySessions.length > 0 ? (
                <div className="p-4 space-y-3">
                  {daySessions.map((session, sessionIndex) => {
                    const totalSlots = calculateSlots(session.startTime, session.endTime, session.slotDuration, session.breakTime);
                    
                    return (
                      <motion.div
                        key={session.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: sessionIndex * 0.05 }}
                        className="p-4 bg-blue-50 border border-blue-200 rounded-lg"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-1">{session.doctorName}</h4>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                {session.startTime} - {session.endTime}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {session.location}
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleDuplicateSession(session)}
                              className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                            >
                              <Copy className="w-4 h-4" />
                            </motion.button>
                            {canDeleteSession && (
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleDeleteSession(session.id)}
                                className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </motion.button>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-4 gap-3">
                          <div className="bg-white rounded p-2">
                            <p className="text-xs text-gray-600 mb-1">Max Patients</p>
                            <p className="font-semibold text-gray-900">{session.maxPatients}</p>
                          </div>
                          <div className="bg-white rounded p-2">
                            <p className="text-xs text-gray-600 mb-1">Slot Duration</p>
                            <p className="font-semibold text-gray-900">{session.slotDuration} min</p>
                          </div>
                          <div className="bg-white rounded p-2">
                            <p className="text-xs text-gray-600 mb-1">Total Slots</p>
                            <p className="font-semibold text-gray-900">{totalSlots}</p>
                          </div>
                          <div className="bg-white rounded p-2">
                            <p className="text-xs text-gray-600 mb-1">Status</p>
                            <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded ${
                              session.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                            }`}>
                              {session.status.toUpperCase()}
                            </span>
                          </div>
                        </div>

                        {session.breakTime && (
                          <div className="mt-3 p-2 bg-orange-50 border border-orange-200 rounded">
                            <p className="text-xs text-orange-700">
                              <strong>Break Time:</strong> {session.breakTime.start} - {session.breakTime.end}
                            </p>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-8 text-center text-gray-500">
                  <Calendar className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p>No sessions scheduled for {day}</p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Create/Edit Modal */}
      {(showCreateModal || editingSession) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => {
            setShowCreateModal(false);
            setEditingSession(null);
            resetForm();
          }}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              {editingSession ? 'Edit Session' : 'Create New OPD Session'}
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Doctor</label>
                  <input
                    type="text"
                    placeholder="Select doctor..."
                    value={formData.doctorName || ''}
                    onChange={(e) => setFormData({ ...formData, doctorName: e.target.value, doctorId: 'DOC001' })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Day of Week</label>
                  <select
                    value={formData.dayOfWeek}
                    onChange={(e) => setFormData({ ...formData, dayOfWeek: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {daysOfWeek.map(day => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Max Patients</label>
                  <input
                    type="number"
                    value={formData.maxPatients}
                    onChange={(e) => setFormData({ ...formData, maxPatients: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Slot Duration (min)</label>
                  <select
                    value={formData.slotDuration}
                    onChange={(e) => setFormData({ ...formData, slotDuration: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value={5}>5 minutes</option>
                    <option value={10}>10 minutes</option>
                    <option value={15}>15 minutes</option>
                    <option value={20}>20 minutes</option>
                    <option value={30}>30 minutes</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={editingSession ? handleUpdateSession : handleCreateSession}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                {editingSession ? 'Update Session' : 'Create Session'}
              </motion.button>
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setEditingSession(null);
                  resetForm();
                }}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
