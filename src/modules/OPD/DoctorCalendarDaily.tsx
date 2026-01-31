import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar, Clock, User, Phone, AlertCircle, Plus, MoreVertical, Video } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canCreate, canEdit } from '../../config/permissions';

interface DoctorCalendarDailyProps {
  user: UserType;
}

interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  age: number;
  gender: string;
  phone: string;
  type: 'scheduled' | 'walk-in' | 'emergency' | 'follow-up';
  status: 'scheduled' | 'checked-in' | 'in-consultation' | 'completed' | 'no-show' | 'cancelled';
  startTime: string;
  endTime: string;
  chiefComplaint?: string;
  notes?: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
}

const mockAppointments: Appointment[] = [
  {
    id: 'APT001',
    patientId: 'P001',
    patientName: 'John Doe',
    age: 45,
    gender: 'Male',
    phone: '+1 555-0101',
    type: 'scheduled',
    status: 'completed',
    startTime: '09:00',
    endTime: '09:15',
    chiefComplaint: 'Routine checkup - Diabetes follow-up',
    priority: 'normal',
  },
  {
    id: 'APT002',
    patientId: 'P002',
    patientName: 'Sarah Johnson',
    age: 32,
    gender: 'Female',
    phone: '+1 555-0102',
    type: 'walk-in',
    status: 'checked-in',
    startTime: '09:20',
    endTime: '09:35',
    chiefComplaint: 'Fever and headache for 2 days',
    priority: 'normal',
  },
  {
    id: 'APT003',
    patientId: 'P003',
    patientName: 'Michael Chen',
    age: 58,
    gender: 'Male',
    phone: '+1 555-0103',
    type: 'scheduled',
    status: 'in-consultation',
    startTime: '09:40',
    endTime: '09:55',
    chiefComplaint: 'Chest pain and shortness of breath',
    priority: 'high',
  },
  {
    id: 'APT004',
    patientId: 'P004',
    patientName: 'Emily Wilson',
    age: 28,
    gender: 'Female',
    phone: '+1 555-0104',
    type: 'scheduled',
    status: 'scheduled',
    startTime: '10:00',
    endTime: '10:15',
    chiefComplaint: 'Annual physical examination',
    priority: 'normal',
  },
  {
    id: 'APT005',
    patientId: 'P005',
    patientName: 'Robert Martinez',
    age: 65,
    gender: 'Male',
    phone: '+1 555-0105',
    type: 'emergency',
    status: 'scheduled',
    startTime: '10:20',
    endTime: '10:40',
    chiefComplaint: 'Severe abdominal pain - URGENT',
    priority: 'urgent',
  },
  {
    id: 'APT006',
    patientId: 'P006',
    patientName: 'Lisa Anderson',
    age: 42,
    gender: 'Female',
    phone: '+1 555-0106',
    type: 'follow-up',
    status: 'scheduled',
    startTime: '11:00',
    endTime: '11:15',
    chiefComplaint: 'Post-surgery follow-up',
    priority: 'normal',
  },
];

const timeSlots = [
  '09:00', '09:15', '09:30', '09:45',
  '10:00', '10:15', '10:30', '10:45',
  '11:00', '11:15', '11:30', '11:45',
  '12:00', '12:15', '12:30', '12:45',
  '14:00', '14:15', '14:30', '14:45',
  '15:00', '15:15', '15:30', '15:45',
  '16:00', '16:15', '16:30', '16:45',
];

export default function DoctorCalendarDaily({ user }: DoctorCalendarDailyProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [currentTime] = useState('09:50'); // Mock current time
  const calendarRef = useRef<HTMLDivElement>(null);

  const canBook = canCreate(user.role, 'appointments');
  const canModify = canEdit(user.role, 'appointments');

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const changeDate = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  const getAppointmentColor = (appointment: Appointment) => {
    // Priority-based colors
    if (appointment.priority === 'urgent') return 'border-red-500 bg-red-50';
    if (appointment.priority === 'high') return 'border-orange-500 bg-orange-50';
    
    // Status-based colors
    switch (appointment.status) {
      case 'completed': return 'border-green-500 bg-green-50';
      case 'in-consultation': return 'border-blue-500 bg-blue-50';
      case 'checked-in': return 'border-purple-500 bg-purple-50';
      case 'no-show': return 'border-gray-400 bg-gray-100';
      case 'cancelled': return 'border-red-300 bg-red-50';
      default: return 'border-blue-400 bg-blue-50';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'emergency': return <AlertCircle className="w-4 h-4 text-red-600" />;
      case 'follow-up': return <Clock className="w-4 h-4 text-blue-600" />;
      case 'walk-in': return <User className="w-4 h-4 text-orange-600" />;
      default: return <Calendar className="w-4 h-4 text-green-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      'scheduled': 'bg-blue-100 text-blue-700',
      'checked-in': 'bg-purple-100 text-purple-700',
      'in-consultation': 'bg-green-100 text-green-700',
      'completed': 'bg-gray-100 text-gray-700',
      'no-show': 'bg-red-100 text-red-700',
      'cancelled': 'bg-gray-200 text-gray-600',
    };
    return badges[status as keyof typeof badges] || badges.scheduled;
  };

  const handleStartConsultation = (appointment: Appointment) => {
    toast.success(`Starting consultation for ${appointment.patientName}`);
    setAppointments(prev => prev.map(apt => 
      apt.id === appointment.id ? { ...apt, status: 'in-consultation' as const } : apt
    ));
    setShowAppointmentModal(false);
    // Navigate to consultation screen
    // navigate(`/opd/consultation/${appointment.patientId}`)
  };

  const handleCheckIn = (appointment: Appointment) => {
    setAppointments(prev => prev.map(apt => 
      apt.id === appointment.id ? { ...apt, status: 'checked-in' as const } : apt
    ));
    toast.success(`${appointment.patientName} checked in successfully`);
  };

  const isCurrentTimeSlot = (time: string) => {
    return time === currentTime.substring(0, 5);
  };

  const getAppointmentsForSlot = (time: string) => {
    return appointments.filter(apt => apt.startTime === time);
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
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Doctor's Daily Calendar</h1>
            <p className="text-gray-600">Manage appointments and consultations</p>
          </div>
          {canBook && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toast.info('Book appointment - Backend integration needed')}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              New Appointment
            </motion.button>
          )}
        </div>

        {/* Date Navigation */}
        <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => changeDate(-1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </motion.button>

          <div className="text-center">
            <motion.h2 
              key={selectedDate.toISOString()}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xl font-semibold text-gray-900"
            >
              {formatDate(selectedDate)}
            </motion.h2>
            <p className="text-sm text-gray-600 mt-1">
              {appointments.length} appointments scheduled
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => changeDate(1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </motion.button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Total</p>
          <p className="text-2xl font-bold text-blue-600">{appointments.length}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Checked In</p>
          <p className="text-2xl font-bold text-purple-600">
            {appointments.filter(a => a.status === 'checked-in').length}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">In Progress</p>
          <p className="text-2xl font-bold text-green-600">
            {appointments.filter(a => a.status === 'in-consultation').length}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Completed</p>
          <p className="text-2xl font-bold text-gray-600">
            {appointments.filter(a => a.status === 'completed').length}
          </p>
        </motion.div>
      </div>

      {/* Calendar Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        ref={calendarRef}
        className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
      >
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Time Schedule</h3>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span className="text-gray-600">Scheduled</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-500 rounded"></div>
                <span className="text-gray-600">Checked In</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-gray-600">In Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span className="text-gray-600">Emergency</span>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-y-auto" style={{ maxHeight: '600px' }}>
          {timeSlots.map((slot, index) => {
            const appointmentsInSlot = getAppointmentsForSlot(slot);
            const isCurrent = isCurrentTimeSlot(slot);
            const isBreak = slot === '12:00' || slot === '12:15' || slot === '12:30' || slot === '12:45';

            return (
              <motion.div
                key={slot}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.02 }}
                className={`flex border-b border-gray-100 relative ${
                  isCurrent ? 'bg-yellow-50' : ''
                } ${isBreak ? 'bg-gray-50' : ''}`}
              >
                {/* Time Column */}
                <div className={`w-24 p-4 border-r border-gray-200 flex-shrink-0 ${
                  isCurrent ? 'bg-yellow-100' : ''
                }`}>
                  <div className="flex items-center gap-2">
                    <span className={`font-medium ${isCurrent ? 'text-yellow-800' : 'text-gray-700'}`}>
                      {slot}
                    </span>
                    {isCurrent && (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-2 h-2 bg-yellow-500 rounded-full"
                      />
                    )}
                  </div>
                  {isBreak && (
                    <span className="text-xs text-gray-500 mt-1 block">Lunch Break</span>
                  )}
                </div>

                {/* Appointments Column */}
                <div className="flex-1 p-2 min-h-[60px]">
                  {isBreak ? (
                    <div className="flex items-center justify-center h-full">
                      <span className="text-sm text-gray-400 italic">Break Time</span>
                    </div>
                  ) : appointmentsInSlot.length > 0 ? (
                    <div className="space-y-2">
                      {appointmentsInSlot.map((apt) => (
                        <motion.div
                          key={apt.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          whileHover={{ scale: 1.02, y: -2 }}
                          onClick={() => {
                            setSelectedAppointment(apt);
                            setShowAppointmentModal(true);
                          }}
                          className={`p-3 rounded-lg border-l-4 cursor-pointer transition-all ${getAppointmentColor(apt)}`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {getTypeIcon(apt.type)}
                              <span className="font-semibold text-gray-900">{apt.patientName}</span>
                            </div>
                            <span className={`px-2 py-0.5 text-xs font-medium rounded ${getStatusBadge(apt.status)}`}>
                              {apt.status.replace('-', ' ').toUpperCase()}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-1">{apt.chiefComplaint}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            <span>{apt.age}Y • {apt.gender}</span>
                            <span>•</span>
                            <span>{apt.startTime} - {apt.endTime}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <span className="text-sm text-gray-400">Available</span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Appointment Detail Modal */}
      <AnimatePresence>
        {showAppointmentModal && selectedAppointment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowAppointmentModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-1">
                    {selectedAppointment.patientName}
                  </h2>
                  <p className="text-gray-600">Appointment ID: {selectedAppointment.id}</p>
                </div>
                <button
                  onClick={() => setShowAppointmentModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Patient ID</p>
                    <p className="font-medium text-gray-900">{selectedAppointment.patientId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Phone</p>
                    <p className="font-medium text-gray-900 flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {selectedAppointment.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Age / Gender</p>
                    <p className="font-medium text-gray-900">
                      {selectedAppointment.age} Years • {selectedAppointment.gender}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Appointment Type</p>
                    <div className="flex items-center gap-2">
                      {getTypeIcon(selectedAppointment.type)}
                      <span className="font-medium text-gray-900 capitalize">
                        {selectedAppointment.type.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Time Slot</p>
                  <p className="font-medium text-gray-900">
                    {selectedAppointment.startTime} - {selectedAppointment.endTime}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Status</p>
                  <span className={`inline-block px-3 py-1 text-sm font-medium rounded ${getStatusBadge(selectedAppointment.status)}`}>
                    {selectedAppointment.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Chief Complaint</p>
                  <p className="font-medium text-gray-900">{selectedAppointment.chiefComplaint}</p>
                </div>
              </div>

              <div className="flex gap-3">
                {selectedAppointment.status === 'scheduled' && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCheckIn(selectedAppointment)}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Check In Patient
                  </motion.button>
                )}
                {(selectedAppointment.status === 'checked-in' || selectedAppointment.status === 'scheduled') && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleStartConsultation(selectedAppointment)}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    Start Consultation
                  </motion.button>
                )}
                {canModify && selectedAppointment.status !== 'completed' && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Reschedule
                  </motion.button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}