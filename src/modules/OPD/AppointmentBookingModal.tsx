import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Calendar, Clock, User, Phone, FileText, AlertCircle, Check } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface AppointmentBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date;
  selectedTime?: string;
  onSuccess: (appointment: any) => void;
}

interface PatientSearchResult {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  lastVisit?: string;
}

const mockPatients: PatientSearchResult[] = [
  { id: 'P001', name: 'John Doe', age: 45, gender: 'Male', phone: '+1 555-0101', lastVisit: '2025-01-15' },
  { id: 'P002', name: 'Sarah Johnson', age: 32, gender: 'Female', phone: '+1 555-0102', lastVisit: '2025-01-20' },
  { id: 'P003', name: 'Michael Chen', age: 58, gender: 'Male', phone: '+1 555-0103', lastVisit: '2025-01-10' },
  { id: 'P004', name: 'Emily Wilson', age: 28, gender: 'Female', phone: '+1 555-0104' },
  { id: 'P005', name: 'Robert Martinez', age: 65, gender: 'Male', phone: '+1 555-0105' },
];

export default function AppointmentBookingModal({
  isOpen,
  onClose,
  selectedDate,
  selectedTime,
  onSuccess,
}: AppointmentBookingModalProps) {
  const [step, setStep] = useState<'search' | 'details' | 'confirm'>();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<PatientSearchResult | null>(null);
  const [appointmentType, setAppointmentType] = useState<'scheduled' | 'walk-in' | 'emergency' | 'follow-up'>('scheduled');
  const [timeSlot, setTimeSlot] = useState(selectedTime || '');
  const [duration, setDuration] = useState(15);
  const [chiefComplaint, setChiefComplaint] = useState('');
  const [priority, setPriority] = useState<'normal' | 'high' | 'urgent'>('normal');
  const [notes, setNotes] = useState('');

  const filteredPatients = mockPatients.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.phone.includes(searchQuery)
  );

  const handlePatientSelect = (patient: PatientSearchResult) => {
    setSelectedPatient(patient);
    setStep('details');
  };

  const handleBookAppointment = () => {
    if (!selectedPatient) {
      toast.error('Please select a patient');
      return;
    }
    if (!timeSlot) {
      toast.error('Please select a time slot');
      return;
    }
    if (!chiefComplaint.trim()) {
      toast.error('Please enter chief complaint');
      return;
    }

    const appointment = {
      id: `APT${Date.now()}`,
      patientId: selectedPatient.id,
      patientName: selectedPatient.name,
      age: selectedPatient.age,
      gender: selectedPatient.gender,
      phone: selectedPatient.phone,
      type: appointmentType,
      status: 'scheduled' as const,
      startTime: timeSlot,
      endTime: calculateEndTime(timeSlot, duration),
      chiefComplaint,
      priority,
      notes,
      date: selectedDate.toISOString().split('T')[0],
    };

    onSuccess(appointment);
    toast.success('Appointment booked successfully!');
    handleClose();
  };

  const calculateEndTime = (start: string, durationMin: number) => {
    const [hours, minutes] = start.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes + durationMin;
    const endHours = Math.floor(totalMinutes / 60);
    const endMinutes = totalMinutes % 60;
    return `${String(endHours).padStart(2, '0')}:${String(endMinutes).padStart(2, '0')}`;
  };

  const handleClose = () => {
    setStep('search');
    setSearchQuery('');
    setSelectedPatient(null);
    setAppointmentType('scheduled');
    setTimeSlot(selectedTime || '');
    setDuration(15);
    setChiefComplaint('');
    setPriority('normal');
    setNotes('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        onClick={handleClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-white rounded-xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">Book Appointment</h2>
              <p className="text-sm text-gray-600 mt-1">
                {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                {selectedTime && ` at ${selectedTime}`}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Progress Steps */}
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <div className="flex items-center justify-between max-w-md mx-auto">
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step === 'search' || selectedPatient ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {selectedPatient ? <Check className="w-5 h-5" /> : '1'}
                </div>
                <span className="text-xs mt-2 font-medium text-gray-600">Select Patient</span>
              </div>
              <div className={`flex-1 h-1 mx-2 ${selectedPatient ? 'bg-blue-600' : 'bg-gray-200'}`} />
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step === 'details' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  2
                </div>
                <span className="text-xs mt-2 font-medium text-gray-600">Appointment Details</span>
              </div>
              <div className={`flex-1 h-1 mx-2 ${step === 'confirm' ? 'bg-blue-600' : 'bg-gray-200'}`} />
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step === 'confirm' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  3
                </div>
                <span className="text-xs mt-2 font-medium text-gray-600">Confirm</span>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {!step || step === 'search' ? (
              <div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Search Patient</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by name, ID, or phone..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      autoFocus
                    />
                  </div>
                </div>

                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {filteredPatients.map((patient) => (
                    <motion.div
                      key={patient.id}
                      whileHover={{ scale: 1.01, x: 4 }}
                      onClick={() => handlePatientSelect(patient)}
                      className="p-4 bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 rounded-lg cursor-pointer transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                            {patient.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{patient.name}</p>
                            <div className="flex items-center gap-3 text-sm text-gray-600 mt-1">
                              <span>{patient.id}</span>
                              <span>•</span>
                              <span>{patient.age}Y • {patient.gender}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                {patient.phone}
                              </span>
                            </div>
                          </div>
                        </div>
                        {patient.lastVisit && (
                          <div className="text-right">
                            <p className="text-xs text-gray-500">Last Visit</p>
                            <p className="text-sm font-medium text-gray-700">{patient.lastVisit}</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                  {filteredPatients.length === 0 && (
                    <div className="p-12 text-center text-gray-500">
                      <User className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p>No patients found</p>
                      <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        Register New Patient
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : step === 'details' && selectedPatient ? (
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {selectedPatient.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{selectedPatient.name}</p>
                      <p className="text-sm text-gray-600">{selectedPatient.id} • {selectedPatient.age}Y • {selectedPatient.gender}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Appointment Type</label>
                    <select
                      value={appointmentType}
                      onChange={(e) => setAppointmentType(e.target.value as any)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="scheduled">Scheduled</option>
                      <option value="walk-in">Walk-in</option>
                      <option value="emergency">Emergency</option>
                      <option value="follow-up">Follow-up</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                    <select
                      value={priority}
                      onChange={(e) => setPriority(e.target.value as any)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="normal">Normal</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time Slot</label>
                    <input
                      type="time"
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(parseInt(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value={5}>5 minutes</option>
                      <option value={10}>10 minutes</option>
                      <option value={15}>15 minutes</option>
                      <option value={20}>20 minutes</option>
                      <option value={30}>30 minutes</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Chief Complaint *</label>
                  <textarea
                    value={chiefComplaint}
                    onChange={(e) => setChiefComplaint(e.target.value)}
                    placeholder="Enter reason for visit..."
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any additional information..."
                    rows={2}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {appointmentType === 'emergency' || priority === 'urgent' && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-900">Emergency/Urgent Appointment</p>
                      <p className="text-xs text-red-700 mt-1">This will be prioritized in the queue</p>
                    </div>
                  </div>
                )}
              </div>
            ) : null}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <div className="flex gap-3">
              {step === 'details' && (
                <button
                  onClick={() => {
                    setStep('search');
                    setSelectedPatient(null);
                  }}
                  className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Back
                </button>
              )}
              <button
                onClick={handleClose}
                className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              {step === 'details' && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBookAppointment}
                  className="flex-1 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  Book Appointment
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
