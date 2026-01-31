import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Pill, Clock, CheckCircle2, AlertTriangle, User, FileText } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Prescription {
  id: string;
  patientName: string;
  patientId: string;
  doctor: string;
  medications: Array<{
    name: string;
    dosage: string;
    quantity: number;
    inStock: boolean;
  }>;
  time: string;
  status: 'pending' | 'dispensing' | 'completed';
  priority: 'normal' | 'urgent';
}

const mockPrescriptions: Prescription[] = [
  {
    id: '1',
    patientName: 'John Doe',
    patientId: 'P001',
    doctor: 'Dr. Chen',
    medications: [
      { name: 'Amoxicillin 500mg', dosage: '3 times daily', quantity: 21, inStock: true },
      { name: 'Ibuprofen 400mg', dosage: 'As needed', quantity: 10, inStock: true },
    ],
    time: '10:15 AM',
    status: 'dispensing',
    priority: 'normal',
  },
  {
    id: '2',
    patientName: 'Jane Smith',
    patientId: 'P002',
    doctor: 'Dr. Wilson',
    medications: [
      { name: 'Lisinopril 10mg', dosage: 'Once daily', quantity: 30, inStock: true },
    ],
    time: '10:30 AM',
    status: 'pending',
    priority: 'normal',
  },
  {
    id: '3',
    patientName: 'Bob Johnson',
    patientId: 'P003',
    doctor: 'Dr. Martinez',
    medications: [
      { name: 'Insulin Glargine', dosage: 'Once daily', quantity: 1, inStock: false },
      { name: 'Metformin 500mg', dosage: 'Twice daily', quantity: 60, inStock: true },
    ],
    time: '10:45 AM',
    status: 'pending',
    priority: 'urgent',
  },
  {
    id: '4',
    patientName: 'Alice Brown',
    patientId: 'P004',
    doctor: 'Dr. Chen',
    medications: [
      { name: 'Atorvastatin 20mg', dosage: 'Once daily', quantity: 30, inStock: true },
    ],
    time: '11:00 AM',
    status: 'completed',
    priority: 'normal',
  },
];

export default function PharmacyQueue() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(mockPrescriptions);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  const updateStatus = (id: string, status: Prescription['status']) => {
    setPrescriptions(prev => prev.map(p =>
      p.id === id ? { ...p, status } : p
    ));

    if (status === 'completed') {
      toast.success('Prescription dispensed successfully');
    } else if (status === 'dispensing') {
      toast.info('Started dispensing prescription');
    }
  };

  const stats = {
    pending: prescriptions.filter(p => p.status === 'pending').length,
    dispensing: prescriptions.filter(p => p.status === 'dispensing').length,
    completed: prescriptions.filter(p => p.status === 'completed').length,
    lowStock: prescriptions.reduce((count, p) => 
      count + p.medications.filter(m => !m.inStock).length, 0
    ),
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Pharmacy Queue</h1>
        <p className="text-gray-600">Manage prescriptions and medication dispensing</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pending</p>
              <p className="text-3xl font-semibold text-orange-600">{stats.pending}</p>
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
              <p className="text-sm text-gray-600 mb-1">Dispensing</p>
              <p className="text-3xl font-semibold text-blue-600">{stats.dispensing}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Pill className="w-6 h-6 text-blue-600" />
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Stock Alerts</p>
              <p className="text-3xl font-semibold text-red-600">{stats.lowStock}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Prescription Queue */}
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
              {prescriptions.map((prescription, index) => {
                const hasStockIssue = prescription.medications.some(m => !m.inStock);

                return (
                  <motion.div
                    key={prescription.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setSelectedPrescription(prescription)}
                    className={`
                      p-5 cursor-pointer transition-colors
                      ${selectedPrescription?.id === prescription.id ? 'bg-blue-50' : 'hover:bg-gray-50'}
                    `}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`
                        w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0
                        ${prescription.status === 'completed' 
                          ? 'bg-green-100' 
                          : prescription.priority === 'urgent'
                            ? 'bg-red-100'
                            : 'bg-blue-100'
                        }
                      `}>
                        <Pill className={`
                          w-6 h-6
                          ${prescription.status === 'completed' 
                            ? 'text-green-600' 
                            : prescription.priority === 'urgent'
                              ? 'text-red-600'
                              : 'text-blue-600'
                          }
                        `} />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-gray-900">{prescription.patientName}</h3>
                              {prescription.priority === 'urgent' && (
                                <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full font-medium">
                                  Urgent
                                </span>
                              )}
                              {hasStockIssue && (
                                <span className="flex items-center gap-1 px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                                  <AlertTriangle className="w-3 h-3" />
                                  Stock Issue
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600">
                              {prescription.patientId} • By {prescription.doctor} • {prescription.time}
                            </p>
                          </div>

                          <span className={`
                            px-3 py-1 text-xs font-medium rounded-full
                            ${prescription.status === 'pending' 
                              ? 'bg-orange-100 text-orange-700' 
                              : prescription.status === 'dispensing'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-green-100 text-green-700'
                            }
                          `}>
                            {prescription.status}
                          </span>
                        </div>

                        <div className="text-sm text-gray-600">
                          {prescription.medications.length} medication{prescription.medications.length > 1 ? 's' : ''}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Details Panel */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {selectedPrescription ? (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6"
              >
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Prescription Details</h2>

                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-600">Patient</p>
                    <p className="font-medium text-gray-900">{selectedPrescription.patientName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Prescribed by</p>
                    <p className="font-medium text-gray-900">{selectedPrescription.doctor}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Medications</h3>
                  <div className="space-y-3">
                    {selectedPrescription.medications.map((med, index) => (
                      <div key={index} className={`
                        p-3 rounded-lg border-2
                        ${med.inStock ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}
                      `}>
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-gray-900 text-sm">{med.name}</h4>
                          {!med.inStock && (
                            <span className="flex items-center gap-1 text-xs text-red-700">
                              <AlertTriangle className="w-3 h-3" />
                              Out of Stock
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-600">{med.dosage}</p>
                        <p className="text-xs text-gray-600">Qty: {med.quantity}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  {selectedPrescription.status === 'pending' && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => updateStatus(selectedPrescription.id, 'dispensing')}
                      className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Start Dispensing
                    </motion.button>
                  )}
                  {selectedPrescription.status === 'dispensing' && (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => updateStatus(selectedPrescription.id, 'completed')}
                      className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                      Mark as Dispensed
                    </motion.button>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium flex items-center justify-center gap-2"
                  >
                    <FileText className="w-5 h-5" />
                    Print Label
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="no-selection"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center sticky top-6"
              >
                <Pill className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="text-gray-500">Select a prescription to view details</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
