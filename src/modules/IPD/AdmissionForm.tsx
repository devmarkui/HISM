import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Bed, Calendar, FileText, Save, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canCreate } from '../../config/permissions';

interface AdmissionFormProps {
  user: UserType;
}

const wards = [
  { id: 'W001', name: 'General Ward', totalBeds: 20, occupied: 15 },
  { id: 'W002', name: 'ICU', totalBeds: 10, occupied: 8 },
  { id: 'W003', name: 'Private Rooms', totalBeds: 15, occupied: 10 },
  { id: 'W004', name: 'Pediatric Ward', totalBeds: 12, occupied: 7 },
];

export default function AdmissionForm({ user }: AdmissionFormProps) {
  const [formData, setFormData] = useState({
    patientSearch: '',
    selectedPatient: null as any,
    admissionType: '',
    ward: '',
    bedNumber: '',
    admittingDoctor: '',
    diagnosis: '',
    emergencyContact: '',
    emergencyPhone: '',
    insurance: '',
    remarks: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const canAdmit = canCreate(user.role, 'ipd-ward');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canAdmit) {
      toast.error('You do not have permission to admit patients');
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    toast.success('Patient admitted successfully!');
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        patientSearch: '',
        selectedPatient: null,
        admissionType: '',
        ward: '',
        bedNumber: '',
        admittingDoctor: '',
        diagnosis: '',
        emergencyContact: '',
        emergencyPhone: '',
        insurance: '',
        remarks: '',
      });
    }, 2000);
  };

  const selectedWard = wards.find(w => w.id === formData.ward);

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">New IPD Admission</h1>
        <p className="text-gray-600">Admit patient to inpatient department</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Patient Selection */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              Patient Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search Patient
                </label>
                <input
                  type="text"
                  value={formData.patientSearch}
                  onChange={(e) => setFormData({ ...formData, patientSearch: e.target.value })}
                  placeholder="Search by name or patient ID..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
          </div>

          {/* Admission Details */}
          <div className="pt-6 border-t border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Admission Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admission Type *
                </label>
                <select
                  value={formData.admissionType}
                  onChange={(e) => setFormData({ ...formData, admissionType: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select type</option>
                  <option value="emergency">Emergency</option>
                  <option value="planned">Planned</option>
                  <option value="transfer">Transfer</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admitting Doctor *
                </label>
                <select
                  value={formData.admittingDoctor}
                  onChange={(e) => setFormData({ ...formData, admittingDoctor: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select doctor</option>
                  <option value="Dr. Michael Chen">Dr. Michael Chen</option>
                  <option value="Dr. Sarah Wilson">Dr. Sarah Wilson</option>
                  <option value="Dr. James Rodriguez">Dr. James Rodriguez</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preliminary Diagnosis *
                </label>
                <textarea
                  value={formData.diagnosis}
                  onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter preliminary diagnosis..."
                  required
                />
              </div>
            </div>
          </div>

          {/* Bed Allocation */}
          <div className="pt-6 border-t border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Bed className="w-5 h-5 text-blue-600" />
              Bed Allocation
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ward *
                </label>
                <select
                  value={formData.ward}
                  onChange={(e) => setFormData({ ...formData, ward: e.target.value, bedNumber: '' })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select ward</option>
                  {wards.map(ward => (
                    <option key={ward.id} value={ward.id}>
                      {ward.name} ({ward.totalBeds - ward.occupied} available)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Bed Number *
                </label>
                <input
                  type="text"
                  value={formData.bedNumber}
                  onChange={(e) => setFormData({ ...formData, bedNumber: e.target.value })}
                  placeholder="e.g., B-101"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={!formData.ward}
                  required
                />
              </div>
              {selectedWard && (
                <div className="md:col-span-2 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-700">Total Beds:</span>
                    <span className="font-medium">{selectedWard.totalBeds}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-700">Occupied:</span>
                    <span className="font-medium">{selectedWard.occupied}</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-700">Available:</span>
                    <span className="font-medium text-green-600">{selectedWard.totalBeds - selectedWard.occupied}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="pt-6 border-t border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Emergency Contact</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Name *
                </label>
                <input
                  type="text"
                  value={formData.emergencyContact}
                  onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Phone *
                </label>
                <input
                  type="tel"
                  value={formData.emergencyPhone}
                  onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-6 border-t border-gray-200">
            <motion.button
              type="submit"
              disabled={isSubmitting || submitted || !canAdmit}
              whileHover={{ scale: submitted ? 1 : 1.01 }}
              whileTap={{ scale: submitted ? 1 : 0.99 }}
              className={`
                w-full px-6 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2
                ${submitted ? 'bg-green-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}
                disabled:opacity-50 disabled:cursor-not-allowed
              `}
            >
              {submitted ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Patient Admitted!
                </>
              ) : isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Admitting...
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Admit Patient
                </>
              )}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
