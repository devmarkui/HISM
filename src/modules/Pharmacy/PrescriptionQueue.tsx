import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Pill, User, CheckCircle2, Clock, DollarSign } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';

interface PrescriptionQueueProps {
  user: UserType;
}

interface Prescription {
  id: string;
  prescriptionNumber: string;
  patientName: string;
  patientId: string;
  doctorName: string;
  prescriptionDate: string;
  medications: { name: string; dosage: string; quantity: number; price: number }[];
  totalAmount: number;
  status: 'pending' | 'dispensing' | 'completed';
  priority: 'routine' | 'urgent';
}

const mockPrescriptions: Prescription[] = [
  {
    id: 'RX001',
    prescriptionNumber: 'RX-2025-001',
    patientName: 'John Doe',
    patientId: 'P001',
    doctorName: 'Dr. Sarah Johnson',
    prescriptionDate: '2025-01-29',
    medications: [
      { name: 'Amoxicillin 500mg', dosage: '1 tablet TID x 7 days', quantity: 21, price: 15.75 },
      { name: 'Paracetamol 650mg', dosage: '1 tablet PRN for pain', quantity: 10, price: 3.00 },
    ],
    totalAmount: 18.75,
    status: 'pending',
    priority: 'routine',
  },
  {
    id: 'RX002',
    prescriptionNumber: 'RX-2025-002',
    patientName: 'Jane Smith',
    patientId: 'P002',
    doctorName: 'Dr. Michael Chen',
    prescriptionDate: '2025-01-29',
    medications: [
      { name: 'Metformin 500mg', dosage: '1 tablet BID with meals', quantity: 60, price: 33.00 },
    ],
    totalAmount: 33.00,
    status: 'dispensing',
    priority: 'routine',
  },
  {
    id: 'RX003',
    prescriptionNumber: 'RX-2025-003',
    patientName: 'Bob Johnson',
    patientId: 'P003',
    doctorName: 'Dr. Emily Williams',
    prescriptionDate: '2025-01-29',
    medications: [
      { name: 'Atorvastatin 20mg', dosage: '1 tablet once daily at bedtime', quantity: 30, price: 54.00 },
      { name: 'Aspirin 75mg', dosage: '1 tablet once daily', quantity: 30, price: 6.00 },
    ],
    totalAmount: 60.00,
    status: 'pending',
    priority: 'urgent',
  },
];

export default function PrescriptionQueue({ user }: PrescriptionQueueProps) {
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [isDispensing, setIsDispensing] = useState(false);

  const handleDispense = async () => {
    if (!selectedPrescription) return;
    
    setIsDispensing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsDispensing(false);
    
    toast.success(`Prescription ${selectedPrescription.prescriptionNumber} dispensed and billed!`);
    setSelectedPrescription(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'dispensing': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'completed': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    return priority === 'urgent' 
      ? 'bg-red-100 text-red-700 border-red-300' 
      : 'bg-gray-100 text-gray-700 border-gray-300';
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Prescription Queue</h1>
        <p className="text-gray-600">Process prescription orders and dispensing</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Pending</p>
            <Clock className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-orange-600">
            {mockPrescriptions.filter(p => p.status === 'pending').length}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Being Dispensed</p>
            <Pill className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-blue-600">
            {mockPrescriptions.filter(p => p.status === 'dispensing').length}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Completed Today</p>
            <CheckCircle2 className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-green-600">
            {mockPrescriptions.filter(p => p.status === 'completed').length}
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Prescription List */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Prescription Queue</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {mockPrescriptions.map((prescription, index) => (
                <motion.div
                  key={prescription.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedPrescription(prescription)}
                  className={`
                    p-6 cursor-pointer transition-all hover:bg-gray-50
                    ${selectedPrescription?.id === prescription.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''}
                  `}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <User className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{prescription.patientName}</h3>
                        <p className="text-sm text-gray-600">{prescription.patientId} • {prescription.prescriptionNumber}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-gray-900">${prescription.totalAmount.toFixed(2)}</p>
                      <div className="flex gap-1 justify-end mt-1">
                        <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(prescription.status)}`}>
                          {prescription.status.toUpperCase()}
                        </span>
                        {prescription.priority === 'urgent' && (
                          <span className={`px-2 py-1 text-xs font-medium rounded border ${getPriorityColor(prescription.priority)}`}>
                            URGENT
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-sm text-gray-600 mb-2">
                    Prescribed by: <span className="font-medium">{prescription.doctorName}</span> • {prescription.prescriptionDate}
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs font-medium text-gray-700 mb-2">Medications ({prescription.medications.length})</p>
                    <div className="space-y-1">
                      {prescription.medications.map((med, idx) => (
                        <div key={idx} className="text-sm">
                          <div className="flex justify-between">
                            <span className="font-medium text-gray-900">{med.name}</span>
                            <span className="text-gray-600">${med.price.toFixed(2)}</span>
                          </div>
                          <p className="text-xs text-gray-600">{med.dosage} (Qty: {med.quantity})</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Dispensing Panel */}
        <div className="lg:col-span-1">
          {selectedPrescription ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Dispense & Bill</h2>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-gray-600">Patient</p>
                  <p className="font-medium text-gray-900">{selectedPrescription.patientName}</p>
                  <p className="text-sm text-gray-600">{selectedPrescription.patientId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Prescription Number</p>
                  <p className="font-medium text-gray-900">{selectedPrescription.prescriptionNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Prescribed By</p>
                  <p className="font-medium text-gray-900">{selectedPrescription.doctorName}</p>
                </div>
              </div>

              <div className="bg-blue-50 rounded-lg p-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-gray-700">Total Amount</p>
                  <DollarSign className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-blue-600">${selectedPrescription.totalAmount.toFixed(2)}</p>
              </div>

              <div className="space-y-2">
                <motion.button
                  onClick={handleDispense}
                  disabled={isDispensing}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isDispensing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      Dispense & Bill
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center sticky top-6">
              <Pill className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-500">Select a prescription to dispense</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}