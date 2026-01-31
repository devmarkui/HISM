import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Heart, Pill, TestTube, Scissors, Shield, AlertTriangle, User, Calendar, Download } from 'lucide-react';
import { useParams } from 'react-router-dom';
import type { User as UserType } from '../../App';

interface MedicalRecordsProps {
  user: UserType;
}

interface MedicalRecord {
  category: 'diagnosis' | 'medication' | 'allergy' | 'surgery' | 'immunization' | 'lab';
  title: string;
  date: string;
  doctor?: string;
  details: string;
  icdCode?: string;
  severity?: 'mild' | 'moderate' | 'severe';
  status: 'active' | 'resolved' | 'chronic';
}

const mockRecords: MedicalRecord[] = [
  {
    category: 'diagnosis',
    title: 'Hypertension',
    date: '2020-03-15',
    doctor: 'Dr. Michael Chen',
    details: 'Essential (primary) hypertension',
    icdCode: 'I10',
    status: 'chronic',
  },
  {
    category: 'diagnosis',
    title: 'Type 2 Diabetes Mellitus',
    date: '2018-07-22',
    doctor: 'Dr. Sarah Wilson',
    details: 'Type 2 diabetes mellitus without complications',
    icdCode: 'E11.9',
    status: 'chronic',
  },
  {
    category: 'medication',
    title: 'Metformin 500mg',
    date: '2018-07-22',
    doctor: 'Dr. Sarah Wilson',
    details: 'Twice daily after meals, ongoing',
    status: 'active',
  },
  {
    category: 'medication',
    title: 'Lisinopril 10mg',
    date: '2020-03-15',
    doctor: 'Dr. Michael Chen',
    details: 'Once daily in the morning',
    status: 'active',
  },
  {
    category: 'allergy',
    title: 'Penicillin',
    date: '2015-01-10',
    details: 'Allergic reaction - rash and itching',
    severity: 'moderate',
    status: 'active',
  },
  {
    category: 'surgery',
    title: 'Appendectomy',
    date: '2012-09-18',
    doctor: 'Dr. James Rodriguez',
    details: 'Laparoscopic appendectomy - uncomplicated',
    status: 'resolved',
  },
  {
    category: 'immunization',
    title: 'COVID-19 Vaccine (Pfizer)',
    date: '2021-04-15',
    details: 'Dose 1 of 2',
    status: 'active',
  },
  {
    category: 'immunization',
    title: 'COVID-19 Vaccine (Pfizer)',
    date: '2021-05-13',
    details: 'Dose 2 of 2 - Complete',
    status: 'active',
  },
];

export default function MedicalRecords({ user }: MedicalRecordsProps) {
  const { patientId } = useParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);

  const categories = [
    { id: 'all', label: 'All Records', icon: FileText, color: 'blue' },
    { id: 'diagnosis', label: 'Diagnoses', icon: Heart, color: 'red' },
    { id: 'medication', label: 'Medications', icon: Pill, color: 'green' },
    { id: 'allergy', label: 'Allergies', icon: AlertTriangle, color: 'orange' },
    { id: 'surgery', label: 'Surgeries', icon: Scissors, color: 'purple' },
    { id: 'immunization', label: 'Immunizations', icon: Shield, color: 'teal' },
  ];

  const filteredRecords = selectedCategory === 'all' 
    ? mockRecords 
    : mockRecords.filter(r => r.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.icon : FileText;
  };

  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat?.color || 'gray';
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Electronic Medical Records</h1>
            <p className="text-gray-600">Complete medical history for Patient {patientId}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Download className="w-5 h-5" />
            Export Records
          </motion.button>
        </div>
      </motion.div>

      {/* Category Filters */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-6">
        {categories.map((category, index) => {
          const Icon = category.icon;
          const count = category.id === 'all' 
            ? mockRecords.length 
            : mockRecords.filter(r => r.category === category.id).length;
          
          return (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedCategory(category.id)}
              className={`
                p-4 rounded-xl border-2 transition-all
                ${selectedCategory === category.id
                  ? `bg-${category.color}-50 border-${category.color}-500 shadow-md`
                  : 'bg-white border-gray-200 hover:border-gray-300'
                }
              `}
            >
              <Icon className={`w-6 h-6 mx-auto mb-2 text-${category.color}-600`} />
              <div className="text-sm font-medium text-gray-900">{category.label}</div>
              <div className="text-xs text-gray-600 mt-1">{count} records</div>
            </motion.button>
          );
        })}
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Records List */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                {selectedCategory === 'all' ? 'All Medical Records' : categories.find(c => c.id === selectedCategory)?.label}
              </h2>
            </div>
            <div className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
              {filteredRecords.length === 0 ? (
                <div className="p-12 text-center text-gray-500">
                  <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>No records found in this category</p>
                </div>
              ) : (
                filteredRecords.map((record, index) => {
                  const Icon = getCategoryIcon(record.category);
                  const color = getCategoryColor(record.category);
                  
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      onClick={() => setSelectedRecord(record)}
                      className={`
                        p-6 cursor-pointer transition-all hover:bg-gray-50
                        ${selectedRecord === record ? 'bg-blue-50 border-l-4 border-blue-500' : ''}
                      `}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Icon className={`w-6 h-6 text-${color}-600`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="font-semibold text-gray-900">{record.title}</h3>
                              {record.icdCode && (
                                <p className="text-xs text-gray-500 mt-1">ICD-10: {record.icdCode}</p>
                              )}
                            </div>
                            <span className={`
                              px-2 py-1 text-xs font-medium rounded-full
                              ${record.status === 'active' ? 'bg-green-100 text-green-700' :
                                record.status === 'chronic' ? 'bg-orange-100 text-orange-700' :
                                'bg-gray-100 text-gray-700'}
                            `}>
                              {record.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{record.details}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {record.date}
                            </span>
                            {record.doctor && (
                              <span className="flex items-center gap-1">
                                <User className="w-3 h-3" />
                                {record.doctor}
                              </span>
                            )}
                            {record.severity && (
                              <span className={`
                                px-2 py-0.5 rounded
                                ${record.severity === 'severe' ? 'bg-red-100 text-red-700' :
                                  record.severity === 'moderate' ? 'bg-orange-100 text-orange-700' :
                                  'bg-yellow-100 text-yellow-700'}
                              `}>
                                {record.severity}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>

        {/* Record Details */}
        <div className="lg:col-span-1">
          {selectedRecord ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Record Details</h2>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Category</p>
                  <p className="font-medium text-gray-900 capitalize">{selectedRecord.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Title</p>
                  <p className="font-medium text-gray-900">{selectedRecord.title}</p>
                </div>
                {selectedRecord.icdCode && (
                  <div>
                    <p className="text-sm text-gray-600">ICD-10 Code</p>
                    <p className="font-medium text-gray-900">{selectedRecord.icdCode}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="font-medium text-gray-900">{selectedRecord.date}</p>
                </div>
                {selectedRecord.doctor && (
                  <div>
                    <p className="text-sm text-gray-600">Doctor</p>
                    <p className="font-medium text-gray-900">{selectedRecord.doctor}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <span className={`
                    inline-block px-3 py-1 text-sm font-medium rounded-full
                    ${selectedRecord.status === 'active' ? 'bg-green-100 text-green-700' :
                      selectedRecord.status === 'chronic' ? 'bg-orange-100 text-orange-700' :
                      'bg-gray-100 text-gray-700'}
                  `}>
                    {selectedRecord.status}
                  </span>
                </div>
                {selectedRecord.severity && (
                  <div>
                    <p className="text-sm text-gray-600">Severity</p>
                    <span className={`
                      inline-block px-3 py-1 text-sm font-medium rounded-full
                      ${selectedRecord.severity === 'severe' ? 'bg-red-100 text-red-700' :
                        selectedRecord.severity === 'moderate' ? 'bg-orange-100 text-orange-700' :
                        'bg-yellow-100 text-yellow-700'}
                    `}>
                      {selectedRecord.severity}
                    </span>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-600">Details</p>
                  <p className="font-medium text-gray-900">{selectedRecord.details}</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 space-y-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  View Full Details
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Download Record
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center sticky top-6">
              <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-500">Select a record to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
