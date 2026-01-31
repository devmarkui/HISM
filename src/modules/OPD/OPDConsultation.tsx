import React from 'react';
import { motion } from 'motion/react';
import { Stethoscope, Users, Activity, FileText, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../../App';
import { canCreate } from '../../config/permissions';

interface OPDConsultationProps {
  user: User;
}

export default function OPDConsultation({ user }: OPDConsultationProps) {
  const navigate = useNavigate();
  const canConsult = canCreate(user.role, 'opd-consultation');

  const mockPatients = [
    { id: 'P001', name: 'John Doe', tokenNumber: 101, complaint: 'Chest pain', waitTime: '15 min' },
    { id: 'P002', name: 'Jane Smith', tokenNumber: 102, complaint: 'Headache', waitTime: '8 min' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">OPD Consultation Queue</h1>
            <p className="text-gray-600">Manage outpatient consultations and appointments</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/opd/calendar-hub')}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Calendar className="w-4 h-4" />
            Calendar System
          </motion.button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <Users className="w-12 h-12 text-orange-600 mb-4 opacity-20" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">{mockPatients.length}</div>
          <div className="text-sm text-gray-600">Waiting Patients</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <Activity className="w-12 h-12 text-blue-600 mb-4 opacity-20" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">1</div>
          <div className="text-sm text-gray-600">In Consultation</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <FileText className="w-12 h-12 text-green-600 mb-4 opacity-20" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">13</div>
          <div className="text-sm text-gray-600">Completed Today</div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Patient Queue</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {mockPatients.map((patient, index) => (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-6 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center font-semibold text-blue-700">
                    {patient.tokenNumber}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{patient.name}</h3>
                    <p className="text-sm text-gray-600">{patient.complaint} • Waiting: {patient.waitTime}</p>
                  </div>
                </div>
                {canConsult && (
                  <motion.button
                    onClick={() => navigate(`/opd/consultation/${patient.id}`)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Start Consultation
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}