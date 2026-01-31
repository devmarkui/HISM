import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Clock, User, AlertCircle, CheckCircle2, Phone } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Patient {
  id: string;
  name: string;
  patientId: string;
  age: number;
  gender: string;
  tokenNumber: number;
  chiefComplaint: string;
  waitTime: string;
  status: 'waiting' | 'in-consultation' | 'completed';
  priority: 'normal' | 'urgent';
}

const mockPatients: Patient[] = [
  { id: '1', name: 'John Doe', patientId: 'P001', age: 45, gender: 'Male', tokenNumber: 101, chiefComplaint: 'Chest pain', waitTime: '15 min', status: 'in-consultation', priority: 'urgent' },
  { id: '2', name: 'Jane Smith', patientId: 'P002', age: 32, gender: 'Female', tokenNumber: 102, chiefComplaint: 'Headache', waitTime: '8 min', status: 'waiting', priority: 'normal' },
  { id: '3', name: 'Bob Johnson', patientId: 'P003', age: 58, gender: 'Male', tokenNumber: 103, chiefComplaint: 'Joint pain', waitTime: '12 min', status: 'waiting', priority: 'normal' },
  { id: '4', name: 'Alice Brown', patientId: 'P004', age: 28, gender: 'Female', tokenNumber: 104, chiefComplaint: 'Fever', waitTime: '5 min', status: 'waiting', priority: 'urgent' },
  { id: '5', name: 'Charlie Wilson', patientId: 'P005', age: 41, gender: 'Male', tokenNumber: 105, chiefComplaint: 'Back pain', waitTime: '18 min', status: 'waiting', priority: 'normal' },
];

export default function DoctorDashboard() {
  const [patients] = useState<Patient[]>(mockPatients);
  const navigate = useNavigate();

  const stats = {
    waiting: patients.filter(p => p.status === 'waiting').length,
    inConsultation: patients.filter(p => p.status === 'in-consultation').length,
    completed: patients.filter(p => p.status === 'completed').length,
  };

  const startConsultation = (patientId: string) => {
    toast.success('Starting consultation...');
    setTimeout(() => {
      navigate(`/doctor/consultation/${patientId}`);
    }, 500);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Patient Queue</h1>
        <p className="text-gray-600">Manage your consultation queue</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Waiting</p>
              <p className="text-3xl font-semibold text-orange-600">{stats.waiting}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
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
              <p className="text-3xl font-semibold text-blue-600">{stats.inConsultation}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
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
              <p className="text-sm text-gray-600 mb-1">Completed Today</p>
              <p className="text-3xl font-semibold text-green-600">{stats.completed}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Patient Queue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Today's Patients</h2>
        </div>

        <div className="divide-y divide-gray-200">
          {patients.map((patient, index) => (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ backgroundColor: 'rgb(249, 250, 251)' }}
              className="p-6 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    {/* Token Number */}
                    <div className={`
                      w-12 h-12 rounded-lg flex items-center justify-center font-semibold
                      ${patient.priority === 'urgent'
                        ? 'bg-red-100 text-red-700'
                        : patient.status === 'in-consultation'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                      }
                    `}>
                      {patient.tokenNumber}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900">{patient.name}</h3>
                        {patient.priority === 'urgent' && (
                          <span className="flex items-center gap-1 px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full">
                            <AlertCircle className="w-3 h-3" />
                            Urgent
                          </span>
                        )}
                        {patient.status === 'in-consultation' && (
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full">
                            In Consultation
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">
                        {patient.patientId} • {patient.age}Y • {patient.gender}
                      </p>
                    </div>
                  </div>

                  <div className="ml-15 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Chief Complaint</p>
                      <p className="font-medium text-gray-900">{patient.chiefComplaint}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Waiting Time</p>
                      <p className="font-medium text-orange-600">{patient.waitTime}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <motion.button
                    onClick={() => startConsultation(patient.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`
                      px-6 py-2 rounded-lg font-medium transition-colors
                      ${patient.status === 'in-consultation'
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                      }
                    `}
                  >
                    {patient.status === 'in-consultation' ? 'Continue' : 'Start Consultation'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    Call
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
