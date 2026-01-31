import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useParams } from 'react-router-dom';
import { Calendar, User, FileText, Pill, TestTube, DollarSign, ChevronRight } from 'lucide-react';
import type { User as UserType } from '../../App';

interface VisitHistoryProps {
  user: UserType;
}

interface Visit {
  id: string;
  date: string;
  type: 'OPD' | 'IPD' | 'Emergency';
  doctor: string;
  department: string;
  diagnosis: string;
  status: 'completed' | 'ongoing' | 'cancelled';
  prescriptions: number;
  labTests: number;
  amount: number;
}

const mockVisits: Visit[] = [
  {
    id: 'V001',
    date: '2025-01-29',
    type: 'OPD',
    doctor: 'Dr. Michael Chen',
    department: 'General Medicine',
    diagnosis: 'Hypertension - Follow up',
    status: 'completed',
    prescriptions: 3,
    labTests: 2,
    amount: 450,
  },
  {
    id: 'V002',
    date: '2025-01-15',
    type: 'OPD',
    doctor: 'Dr. Sarah Wilson',
    department: 'Cardiology',
    diagnosis: 'Chest pain - ECG Normal',
    status: 'completed',
    prescriptions: 2,
    labTests: 3,
    amount: 850,
  },
  {
    id: 'V003',
    date: '2024-12-20',
    type: 'IPD',
    doctor: 'Dr. Michael Chen',
    department: 'General Medicine',
    diagnosis: 'Pneumonia - Admitted 3 days',
    status: 'completed',
    prescriptions: 8,
    labTests: 6,
    amount: 3500,
  },
];

export default function VisitHistory({ user }: VisitHistoryProps) {
  const { patientId } = useParams();
  const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Visit History</h1>
        <p className="text-gray-600">Complete medical visit records for Patient {patientId}</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visit List */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">All Visits ({mockVisits.length})</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {mockVisits.map((visit, index) => (
                <motion.div
                  key={visit.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedVisit(visit)}
                  className={`
                    p-6 cursor-pointer transition-all hover:bg-gray-50
                    ${selectedVisit?.id === visit.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''}
                  `}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`
                        w-12 h-12 rounded-lg flex items-center justify-center
                        ${visit.type === 'OPD' ? 'bg-blue-100' : visit.type === 'IPD' ? 'bg-purple-100' : 'bg-red-100'}
                      `}>
                        <FileText className={`
                          w-6 h-6
                          ${visit.type === 'OPD' ? 'text-blue-600' : visit.type === 'IPD' ? 'text-purple-600' : 'text-red-600'}
                        `} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{visit.id} - {visit.type}</h3>
                        <p className="text-sm text-gray-600 flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {visit.date}
                        </p>
                      </div>
                    </div>
                    <span className={`
                      px-3 py-1 text-xs font-medium rounded-full
                      ${visit.status === 'completed' ? 'bg-green-100 text-green-700' :
                        visit.status === 'ongoing' ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-700'}
                    `}>
                      {visit.status}
                    </span>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2 text-sm">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-gray-700">{visit.doctor} - {visit.department}</span>
                    </div>
                    <div className="text-sm text-gray-700">
                      <span className="font-medium">Diagnosis:</span> {visit.diagnosis}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Pill className="w-4 h-4" />
                      {visit.prescriptions} Rx
                    </span>
                    <span className="flex items-center gap-1">
                      <TestTube className="w-4 h-4" />
                      {visit.labTests} Tests
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      ${visit.amount}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Visit Details */}
        <div className="lg:col-span-1">
          {selectedVisit ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Visit Details</h2>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Visit ID</p>
                  <p className="font-medium text-gray-900">{selectedVisit.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Date & Time</p>
                  <p className="font-medium text-gray-900">{selectedVisit.date}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Type</p>
                  <span className={`
                    inline-block px-2 py-1 text-xs font-medium rounded
                    ${selectedVisit.type === 'OPD' ? 'bg-blue-100 text-blue-700' : 
                      selectedVisit.type === 'IPD' ? 'bg-purple-100 text-purple-700' : 
                      'bg-red-100 text-red-700'}
                  `}>
                    {selectedVisit.type}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Doctor</p>
                  <p className="font-medium text-gray-900">{selectedVisit.doctor}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Department</p>
                  <p className="font-medium text-gray-900">{selectedVisit.department}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Diagnosis</p>
                  <p className="font-medium text-gray-900">{selectedVisit.diagnosis}</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">Services</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span className="text-sm text-gray-700">Prescriptions</span>
                    <span className="font-medium">{selectedVisit.prescriptions}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span className="text-sm text-gray-700">Lab Tests</span>
                    <span className="font-medium">{selectedVisit.labTests}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                    <span className="text-sm font-medium text-gray-900">Total Amount</span>
                    <span className="font-semibold text-green-700">${selectedVisit.amount}</span>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-6 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                View Full Details
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          ) : (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center sticky top-6">
              <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-500">Select a visit to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
