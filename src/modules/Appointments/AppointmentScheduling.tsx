import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, User, Search, Plus, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canCreate } from '../../config/permissions';

interface AppointmentSchedulingProps {
  user: UserType;
}

interface TimeSlot {
  time: string;
  available: boolean;
  doctorId?: string;
}

const departments = ['General Medicine', 'Cardiology', 'Orthopedics', 'Pediatrics', 'Dermatology'];

const doctors = [
  { id: 'D001', name: 'Dr. Michael Chen', department: 'General Medicine', specialization: 'Internal Medicine' },
  { id: 'D002', name: 'Dr. Sarah Wilson', department: 'Cardiology', specialization: 'Cardiology' },
  { id: 'D003', name: 'Dr. James Rodriguez', department: 'Orthopedics', specialization: 'Orthopedic Surgery' },
];

const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  for (let hour = 9; hour <= 17; hour++) {
    slots.push({ time: `${hour}:00`, available: Math.random() > 0.3 });
    slots.push({ time: `${hour}:30`, available: Math.random() > 0.3 });
  }
  return slots;
};

export default function AppointmentScheduling({ user }: AppointmentSchedulingProps) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [patientSearch, setPatientSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const canSchedule = canCreate(user.role, 'appointments');
  const timeSlots = generateTimeSlots();

  const handleBookAppointment = () => {
    if (!selectedPatient || !selectedDate || !selectedDoctor || !selectedTime) {
      toast.error('Please fill all required fields');
      return;
    }

    setShowConfirmation(true);
    setTimeout(() => {
      toast.success('Appointment scheduled successfully!');
      setShowConfirmation(false);
      // Reset form
      setSelectedPatient(null);
      setSelectedTime('');
      setPatientSearch('');
    }, 2000);
  };

  if (!canSchedule) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <p className="text-red-700">You do not have permission to schedule appointments.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Schedule Appointment</h1>
        <p className="text-gray-600">Book appointments for patients</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Booking Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Patient Selection */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              Patient Information
            </h2>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={patientSearch}
                onChange={(e) => setPatientSearch(e.target.value)}
                placeholder="Search patient by name or ID..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            {patientSearch && (
              <div className="space-y-2">
                {['John Doe - P001', 'Jane Smith - P002'].map((patient, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.01 }}
                    onClick={() => {
                      setSelectedPatient({ name: patient.split(' - ')[0], id: patient.split(' - ')[1] });
                      setPatientSearch('');
                    }}
                    className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer transition-all"
                  >
                    {patient}
                  </motion.div>
                ))}
              </div>
            )}
            {selectedPatient && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-blue-50 border border-blue-200 rounded-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">{selectedPatient.name}</p>
                    <p className="text-sm text-gray-600">{selectedPatient.id}</p>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Department & Doctor Selection */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Department & Doctor</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Doctor</label>
                <select
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={!selectedDepartment}
                >
                  <option value="">Select doctor</option>
                  {doctors
                    .filter(doc => !selectedDepartment || doc.department === selectedDepartment)
                    .map(doc => (
                      <option key={doc.id} value={doc.id}>{doc.name}</option>
                    ))}
                </select>
              </div>
            </div>
          </motion.div>

          {/* Date & Time Selection */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              Select Date & Time
            </h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Available Time Slots</label>
              <div className="grid grid-cols-4 gap-2 max-h-64 overflow-y-auto">
                {timeSlots.map((slot, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: slot.available ? 1.05 : 1 }}
                    whileTap={{ scale: slot.available ? 0.95 : 1 }}
                    onClick={() => slot.available && setSelectedTime(slot.time)}
                    disabled={!slot.available}
                    className={`
                      px-3 py-2 rounded-lg text-sm font-medium transition-all
                      ${selectedTime === slot.time
                        ? 'bg-blue-600 text-white'
                        : slot.available
                          ? 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'
                          : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      }
                    `}
                  >
                    {slot.time}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Summary & Confirm */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Appointment Summary</h2>
            <div className="space-y-4 mb-6">
              <div>
                <p className="text-sm text-gray-600">Patient</p>
                <p className="font-medium text-gray-900">{selectedPatient?.name || '-'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Doctor</p>
                <p className="font-medium text-gray-900">
                  {selectedDoctor ? doctors.find(d => d.id === selectedDoctor)?.name : '-'}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-medium text-gray-900">{selectedDate || '-'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Time</p>
                <p className="font-medium text-gray-900">{selectedTime || '-'}</p>
              </div>
            </div>

            <motion.button
              onClick={handleBookAppointment}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={!selectedPatient || !selectedDoctor || !selectedTime || showConfirmation}
              className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {showConfirmation ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Booked!
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5" />
                  Book Appointment
                </>
              )}
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
