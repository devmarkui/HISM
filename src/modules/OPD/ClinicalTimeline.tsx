import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, User, FileText, Activity, Pill, TestTube, Plus, Calendar } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canCreate } from '../../config/permissions';

interface ClinicalTimelineProps {
  user: UserType;
}

interface TimelineEntry {
  id: string;
  timestamp: string;
  entryType: 'visit' | 'note' | 'prescription' | 'lab' | 'vital' | 'procedure';
  title: string;
  description: string;
  recordedBy: string;
  department?: string;
  data?: any;
}

const mockTimeline: TimelineEntry[] = [
  {
    id: 'E001',
    timestamp: '2025-01-29 10:30',
    entryType: 'visit',
    title: 'OPD Consultation - Cardiology',
    description: 'Regular follow-up for hypertension management',
    recordedBy: 'Dr. Michael Chen',
    department: 'Cardiology',
    data: {
      chiefComplaint: 'Chest discomfort, mild shortness of breath',
      diagnosis: 'Hypertension (controlled)',
      plan: 'Continue current medication, follow-up in 3 months',
    },
  },
  {
    id: 'E002',
    timestamp: '2025-01-29 10:35',
    entryType: 'vital',
    title: 'Vital Signs Recorded',
    description: 'BP: 135/85 mmHg, HR: 78 bpm, Temp: 98.2°F, SpO2: 98%',
    recordedBy: 'Nurse Sarah',
    data: {
      bloodPressure: '135/85',
      heartRate: '78',
      temperature: '98.2',
      spo2: '98',
      weight: '75',
    },
  },
  {
    id: 'E003',
    timestamp: '2025-01-29 10:40',
    entryType: 'prescription',
    title: 'Prescription Issued',
    description: 'Medications prescribed for hypertension',
    recordedBy: 'Dr. Michael Chen',
    data: {
      medications: [
        { name: 'Amlodipine 5mg', dosage: '1 tablet once daily', duration: '30 days' },
        { name: 'Metoprolol 50mg', dosage: '1 tablet twice daily', duration: '30 days' },
      ],
    },
  },
  {
    id: 'E004',
    timestamp: '2025-01-29 10:45',
    entryType: 'lab',
    title: 'Lab Tests Ordered',
    description: 'Lipid profile and kidney function tests requested',
    recordedBy: 'Dr. Michael Chen',
    data: {
      tests: ['Lipid Profile', 'Creatinine', 'eGFR'],
    },
  },
  {
    id: 'E005',
    timestamp: '2025-01-25 09:15',
    entryType: 'visit',
    title: 'Emergency Visit - General Medicine',
    description: 'Acute gastroenteritis',
    recordedBy: 'Dr. Sarah Wilson',
    department: 'General Medicine',
    data: {
      chiefComplaint: 'Vomiting and diarrhea for 2 days',
      diagnosis: 'Acute gastroenteritis',
      plan: 'Oral rehydration, antiemetics, follow-up if symptoms persist',
    },
  },
  {
    id: 'E006',
    timestamp: '2025-01-25 09:20',
    entryType: 'procedure',
    title: 'IV Fluid Administration',
    description: 'Normal saline 500ml given for dehydration',
    recordedBy: 'Nurse John',
    data: {
      procedure: 'IV Fluid',
      details: '500ml Normal Saline over 2 hours',
    },
  },
];

export default function ClinicalTimeline({ user }: ClinicalTimelineProps) {
  const [timeline] = useState<TimelineEntry[]>(mockTimeline);
  const [filterType, setFilterType] = useState<'all' | TimelineEntry['entryType']>('all');
  const [showAddNote, setShowAddNote] = useState(false);

  const canAddNote = canCreate(user.role, 'opd-consultation');

  const filteredTimeline = filterType === 'all'
    ? timeline
    : timeline.filter(entry => entry.entryType === filterType);

  const getEntryIcon = (type: TimelineEntry['entryType']) => {
    switch (type) {
      case 'visit': return User;
      case 'note': return FileText;
      case 'prescription': return Pill;
      case 'lab': return TestTube;
      case 'vital': return Activity;
      case 'procedure': return Activity;
      default: return FileText;
    }
  };

  const getEntryColor = (type: TimelineEntry['entryType']) => {
    switch (type) {
      case 'visit': return 'blue';
      case 'note': return 'gray';
      case 'prescription': return 'green';
      case 'lab': return 'purple';
      case 'vital': return 'orange';
      case 'procedure': return 'red';
      default: return 'gray';
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Clinical Timeline</h1>
            <p className="text-gray-600">Complete medical history and treatment notes</p>
          </div>
          {canAddNote && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAddNote(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Note
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Patient Info Card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">John Doe</h2>
            <p className="text-gray-600">Patient ID: P001 • Age: 45 • Male</p>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Entries ({timeline.length})
          </button>
          <button
            onClick={() => setFilterType('visit')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'visit'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Visits ({timeline.filter(e => e.entryType === 'visit').length})
          </button>
          <button
            onClick={() => setFilterType('prescription')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'prescription'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Prescriptions ({timeline.filter(e => e.entryType === 'prescription').length})
          </button>
          <button
            onClick={() => setFilterType('lab')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'lab'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Lab Tests ({timeline.filter(e => e.entryType === 'lab').length})
          </button>
          <button
            onClick={() => setFilterType('vital')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === 'vital'
                ? 'bg-orange-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Vitals ({timeline.filter(e => e.entryType === 'vital').length})
          </button>
        </div>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200" />

        <div className="space-y-6">
          {filteredTimeline.map((entry, index) => {
            const Icon = getEntryIcon(entry.entryType);
            const color = getEntryColor(entry.entryType);
            
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="relative pl-20"
              >
                {/* Icon */}
                <div className={`absolute left-0 w-16 h-16 bg-${color}-100 rounded-full flex items-center justify-center border-4 border-white shadow-sm`}>
                  <Icon className={`w-6 h-6 text-${color}-600`} />
                </div>

                {/* Content Card */}
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{entry.title}</h3>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {entry.timestamp}
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {entry.recordedBy}
                        </div>
                        {entry.department && (
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs">
                            {entry.department}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{entry.description}</p>

                  {/* Entry-specific data */}
                  {entry.data && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      {entry.entryType === 'visit' && entry.data.chiefComplaint && (
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="font-medium text-gray-700">Chief Complaint: </span>
                            <span className="text-gray-600">{entry.data.chiefComplaint}</span>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Diagnosis: </span>
                            <span className="text-gray-600">{entry.data.diagnosis}</span>
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Plan: </span>
                            <span className="text-gray-600">{entry.data.plan}</span>
                          </div>
                        </div>
                      )}

                      {entry.entryType === 'vital' && (
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="font-medium text-gray-700">BP:</span> {entry.data.bloodPressure}
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">HR:</span> {entry.data.heartRate} bpm
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Temp:</span> {entry.data.temperature}°F
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">SpO2:</span> {entry.data.spo2}%
                          </div>
                          <div>
                            <span className="font-medium text-gray-700">Weight:</span> {entry.data.weight} kg
                          </div>
                        </div>
                      )}

                      {entry.entryType === 'prescription' && entry.data.medications && (
                        <div className="space-y-2">
                          {entry.data.medications.map((med: any, idx: number) => (
                            <div key={idx} className="flex items-center gap-2 text-sm">
                              <Pill className="w-4 h-4 text-green-600" />
                              <span className="font-medium text-gray-700">{med.name}</span>
                              <span className="text-gray-600">- {med.dosage}</span>
                              <span className="text-gray-500">({med.duration})</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {entry.entryType === 'lab' && entry.data.tests && (
                        <div className="flex flex-wrap gap-2">
                          {entry.data.tests.map((test: string, idx: number) => (
                            <span key={idx} className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-sm">
                              {test}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Add Note Modal */}
      {showAddNote && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowAddNote(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl p-6 max-w-2xl w-full"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Add Clinical Note</h2>
            <textarea
              rows={6}
              placeholder="Enter clinical notes, observations, or treatment details..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setShowAddNote(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  toast.success('Clinical note added successfully');
                  setShowAddNote(false);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Note
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
