import React from 'react';
import { motion } from 'motion/react';
import { useParams } from 'react-router-dom';
import { User, Calendar, Phone, MapPin, FileText, Activity } from 'lucide-react';
import type { User as UserType } from '../../App';

interface PatientProfileProps {
  user: UserType;
}

export default function PatientProfile({ user }: PatientProfileProps) {
  const { patientId } = useParams();

  // Mock patient data
  const patient = {
    id: patientId,
    name: 'John Doe',
    age: 45,
    gender: 'Male',
    phone: '555-0101',
    email: 'john.doe@email.com',
    address: '123 Main St, New York, NY 10001',
    dateOfBirth: '1979-05-15',
    bloodGroup: 'O+',
    allergies: 'None known',
    medicalHistory: [
      'Hypertension (2020)',
      'Type 2 Diabetes (2018)',
    ],
    recentVisits: [
      { date: '2025-01-29', doctor: 'Dr. Chen', reason: 'Routine checkup' },
      { date: '2025-01-15', doctor: 'Dr. Wilson', reason: 'Follow-up' },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Patient Profile</h1>
        <p className="text-gray-600">Complete medical record and history</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient Info Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">{patient.name}</h2>
              <p className="text-sm text-gray-600">{patient.id}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Age / Gender
              </p>
              <p className="font-medium text-gray-900">{patient.age} Years / {patient.gender}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone
              </p>
              <p className="font-medium text-gray-900">{patient.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Address
              </p>
              <p className="font-medium text-gray-900">{patient.address}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Blood Group</p>
              <p className="font-medium text-gray-900">{patient.bloodGroup}</p>
            </div>
          </div>
        </motion.div>

        {/* Medical Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Medical History
            </h3>
            <ul className="space-y-2">
              {patient.medicalHistory.map((item, index) => (
                <li key={index} className="text-gray-700">• {item}</li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-600" />
              Recent Visits
            </h3>
            <div className="space-y-3">
              {patient.recentVisits.map((visit, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-gray-900">{visit.reason}</span>
                    <span className="text-sm text-gray-600">{visit.date}</span>
                  </div>
                  <p className="text-sm text-gray-600">Doctor: {visit.doctor}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
