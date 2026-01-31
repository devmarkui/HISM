import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserCircle, Plus, Edit, Star, Calendar, Clock, Phone, Mail, Award } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';
import { canCreate, canEdit } from '../../config/permissions';

interface DoctorManagementProps {
  user: User;
}

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  department: string;
  qualification: string;
  registrationNumber: string;
  phone: string;
  email: string;
  consultationFee: number;
  followUpFee: number;
  experience: number;
  rating: number;
  status: 'active' | 'inactive' | 'on-leave';
  photoUrl?: string;
  languages: string[];
  expertise: string[];
}

const mockDoctors: Doctor[] = [
  {
    id: 'D001',
    name: 'Dr. Michael Chen',
    specialization: 'Cardiologist',
    department: 'Cardiology',
    qualification: 'MBBS, MD (Cardiology), FACC',
    registrationNumber: 'MED-2015-1234',
    phone: '+1 (555) 123-4567',
    email: 'michael.chen@hospital.com',
    consultationFee: 150.00,
    followUpFee: 75.00,
    experience: 15,
    rating: 4.8,
    status: 'active',
    languages: ['English', 'Mandarin'],
    expertise: ['Interventional Cardiology', 'Heart Failure', 'Preventive Cardiology'],
  },
  {
    id: 'D002',
    name: 'Dr. Sarah Wilson',
    specialization: 'Orthopedic Surgeon',
    department: 'Orthopedics',
    qualification: 'MBBS, MS (Orthopedics)',
    registrationNumber: 'MED-2012-5678',
    phone: '+1 (555) 234-5678',
    email: 'sarah.wilson@hospital.com',
    consultationFee: 120.00,
    followUpFee: 60.00,
    experience: 12,
    rating: 4.9,
    status: 'active',
    languages: ['English', 'Spanish'],
    expertise: ['Joint Replacement', 'Sports Medicine', 'Trauma Surgery'],
  },
  {
    id: 'D003',
    name: 'Dr. James Rodriguez',
    specialization: 'Pediatrician',
    department: 'Pediatrics',
    qualification: 'MBBS, MD (Pediatrics), DCH',
    registrationNumber: 'MED-2018-9012',
    phone: '+1 (555) 345-6789',
    email: 'james.rodriguez@hospital.com',
    consultationFee: 100.00,
    followUpFee: 50.00,
    experience: 8,
    rating: 4.7,
    status: 'active',
    languages: ['English', 'Spanish'],
    expertise: ['Child Development', 'Vaccination', 'Respiratory Diseases'],
  },
  {
    id: 'D004',
    name: 'Dr. Emily Watson',
    specialization: 'Dermatologist',
    department: 'Dermatology',
    qualification: 'MBBS, MD (Dermatology)',
    registrationNumber: 'MED-2016-3456',
    phone: '+1 (555) 456-7890',
    email: 'emily.watson@hospital.com',
    consultationFee: 130.00,
    followUpFee: 65.00,
    experience: 10,
    rating: 4.6,
    status: 'on-leave',
    languages: ['English', 'French'],
    expertise: ['Cosmetic Dermatology', 'Acne Treatment', 'Skin Cancer Screening'],
  },
];

export default function DoctorManagement({ user }: DoctorManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive' | 'on-leave'>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const canCreateDoctor = canCreate(user.role, 'admin');
  const canEditDoctor = canEdit(user.role, 'admin');

  const filteredDoctors = mockDoctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || doctor.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700 border-green-300';
      case 'inactive': return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'on-leave': return 'bg-orange-100 text-orange-700 border-orange-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Doctor Management</h1>
            <p className="text-gray-600">Manage doctor profiles and specialties</p>
          </div>
          {canCreateDoctor && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Doctor
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Total Doctors</p>
          <p className="text-3xl font-bold text-blue-600">{mockDoctors.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Active</p>
          <p className="text-3xl font-bold text-green-600">
            {mockDoctors.filter(d => d.status === 'active').length}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">On Leave</p>
          <p className="text-3xl font-bold text-orange-600">
            {mockDoctors.filter(d => d.status === 'on-leave').length}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Specializations</p>
          <p className="text-3xl font-bold text-purple-600">
            {new Set(mockDoctors.map(d => d.specialization)).size}
          </p>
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
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, specialization, or department..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({mockDoctors.length})
            </button>
            <button
              onClick={() => setFilterStatus('active')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'active'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Active ({mockDoctors.filter(d => d.status === 'active').length})
            </button>
            <button
              onClick={() => setFilterStatus('on-leave')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filterStatus === 'on-leave'
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              On Leave ({mockDoctors.filter(d => d.status === 'on-leave').length})
            </button>
          </div>
        </div>
      </motion.div>

      {/* Doctor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor, index) => (
          <motion.div
            key={doctor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-all"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <UserCircle className="w-10 h-10 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
                  <p className="text-sm text-gray-600">{doctor.id}</p>
                </div>
              </div>
              <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(doctor.status)}`}>
                {doctor.status.toUpperCase().replace('-', ' ')}
              </span>
            </div>

            {/* Specialization */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-700">{doctor.specialization}</span>
              </div>
              <p className="text-xs text-gray-600">{doctor.qualification}</p>
              <p className="text-xs text-gray-500 mt-1">Reg: {doctor.registrationNumber}</p>
            </div>

            {/* Department & Experience */}
            <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200">
              <div>
                <p className="text-xs text-gray-600">Department</p>
                <p className="text-sm font-medium text-gray-900">{doctor.department}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600">Experience</p>
                <p className="text-sm font-medium text-gray-900">{doctor.experience} years</p>
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-3 h-3" />
                <span className="text-xs">{doctor.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-3 h-3" />
                <span className="text-xs">{doctor.email}</span>
              </div>
            </div>

            {/* Rating & Fees */}
            <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200">
              <div>
                <p className="text-xs text-gray-600">Rating</p>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-semibold text-gray-900">{doctor.rating}</span>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-600">Consultation</p>
                <p className="text-sm font-semibold text-gray-900">${doctor.consultationFee}</p>
              </div>
            </div>

            {/* Expertise */}
            <div className="mb-4">
              <p className="text-xs font-medium text-gray-600 mb-2">Expertise</p>
              <div className="flex flex-wrap gap-1">
                {doctor.expertise.slice(0, 2).map((exp, idx) => (
                  <span key={idx} className="px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded">
                    {exp}
                  </span>
                ))}
                {doctor.expertise.length > 2 && (
                  <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                    +{doctor.expertise.length - 2}
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedDoctor(doctor)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Schedule
              </motion.button>
              {canEditDoctor && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add/Edit Form Modal */}
      <AnimatePresence>
        {(showAddForm || selectedDoctor) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => {
              setShowAddForm(false);
              setSelectedDoctor(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {selectedDoctor ? `Schedule - ${selectedDoctor.name}` : 'Add New Doctor'}
              </h2>
              <p className="text-gray-600 mb-4">
                {selectedDoctor 
                  ? 'View schedule and availability for this doctor'
                  : 'Doctor profile form with all details (name, specialization, qualifications, contact, fees, expertise, etc.)'}
              </p>
              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setSelectedDoctor(null);
                  }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
                {!selectedDoctor && (
                  <button
                    onClick={() => {
                      toast.success('Doctor added successfully!');
                      setShowAddForm(false);
                    }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Add Doctor
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
