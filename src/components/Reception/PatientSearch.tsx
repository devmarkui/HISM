import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, User, Phone, Calendar, MapPin, FileText, Edit, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Mock patient data
const mockPatients = [
  { id: 'P001', name: 'John Doe', age: 45, gender: 'Male', phone: '555-0101', lastVisit: '2025-01-25', address: '123 Main St' },
  { id: 'P002', name: 'Jane Smith', age: 32, gender: 'Female', phone: '555-0102', lastVisit: '2025-01-28', address: '456 Oak Ave' },
  { id: 'P003', name: 'Bob Johnson', age: 58, gender: 'Male', phone: '555-0103', lastVisit: '2025-01-20', address: '789 Pine Rd' },
  { id: 'P004', name: 'Alice Brown', age: 28, gender: 'Female', phone: '555-0104', lastVisit: '2025-01-29', address: '321 Elm St' },
  { id: 'P005', name: 'Charlie Wilson', age: 41, gender: 'Male', phone: '555-0105', lastVisit: '2025-01-15', address: '654 Maple Dr' },
];

export default function PatientSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<typeof mockPatients[0] | null>(null);
  const navigate = useNavigate();

  const filteredPatients = mockPatients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.phone.includes(searchTerm)
  );

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Patient Search</h1>
        <p className="text-gray-600">Search by name, patient ID, or phone number</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Search Panel */}
        <div className="lg:col-span-2 space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search patients..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                autoFocus
              />
            </div>

            {/* Results */}
            <div className="space-y-3">
              <AnimatePresence mode="wait">
                {searchTerm === '' ? (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12 text-gray-500"
                  >
                    <User className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>Start typing to search for patients</p>
                  </motion.div>
                ) : filteredPatients.length === 0 ? (
                  <motion.div
                    key="no-results"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12 text-gray-500"
                  >
                    <Search className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>No patients found</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {filteredPatients.map((patient, index) => (
                      <motion.div
                        key={patient.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.01 }}
                        onClick={() => setSelectedPatient(patient)}
                        className={`
                          p-4 border rounded-lg cursor-pointer transition-all
                          ${selectedPatient?.id === patient.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                          }
                        `}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                                <User className="w-5 h-5 text-blue-600" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900">{patient.name}</h3>
                                <p className="text-sm text-gray-600">ID: {patient.id}</p>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 ml-13">
                              <div className="flex items-center gap-2">
                                <Phone className="w-4 h-4" />
                                {patient.phone}
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                Age: {patient.age}
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Patient Details Panel */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {selectedPatient ? (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
              >
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Patient Details</h2>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="text-sm text-gray-600">Full Name</label>
                    <p className="font-medium text-gray-900">{selectedPatient.name}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Patient ID</label>
                    <p className="font-medium text-gray-900">{selectedPatient.id}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-gray-600">Age</label>
                      <p className="font-medium text-gray-900">{selectedPatient.age}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Gender</label>
                      <p className="font-medium text-gray-900">{selectedPatient.gender}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Phone
                    </label>
                    <p className="font-medium text-gray-900">{selectedPatient.phone}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      Address
                    </label>
                    <p className="font-medium text-gray-900">{selectedPatient.address}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Last Visit
                    </label>
                    <p className="font-medium text-gray-900">{selectedPatient.lastVisit}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <FileText className="w-5 h-5" />
                    Create New Visit
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <Eye className="w-5 h-5" />
                    View Records
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <Edit className="w-5 h-5" />
                    Edit Patient
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="no-selection"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center"
              >
                <User className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p className="text-gray-500">Select a patient to view details</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
