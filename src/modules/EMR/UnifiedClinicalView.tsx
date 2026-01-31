import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Calendar, User, Activity, Pill, TestTube, Scan, Clock, Plus, ChevronRight, AlertCircle, Heart } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canCreate } from '../../config/permissions';

interface UnifiedClinicalViewProps {
  user: UserType;
}

interface Visit {
  id: string;
  date: string;
  time: string;
  department: string;
  doctor: string;
  visitType: 'OPD' | 'IPD' | 'Emergency';
  chiefComplaint: string;
  diagnosis: string;
  status: 'active' | 'completed';
}

interface Consultation {
  visitId: string;
  date: string;
  doctor: string;
  department: string;
  chiefComplaint: string;
  presentingHistory: string;
  examination: string;
  diagnosis: string;
  assessment: string;
  plan: string;
  vitals: {
    bp: string;
    pulse: string;
    temp: string;
    spo2: string;
    weight: string;
    height: string;
  };
}

interface Order {
  id: string;
  visitId: string;
  date: string;
  orderType: 'lab' | 'radiology' | 'procedure' | 'medication';
  orderName: string;
  orderedBy: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  result?: string;
  notes?: string;
}

const mockVisits: Visit[] = [
  {
    id: 'V001',
    date: '2025-01-29',
    time: '10:30',
    department: 'Cardiology',
    doctor: 'Dr. Michael Chen',
    visitType: 'OPD',
    chiefComplaint: 'Chest pain, shortness of breath',
    diagnosis: 'Hypertension (Controlled)',
    status: 'active',
  },
  {
    id: 'V002',
    date: '2025-01-22',
    time: '09:15',
    department: 'General Medicine',
    doctor: 'Dr. Sarah Wilson',
    visitType: 'OPD',
    chiefComplaint: 'Follow-up for diabetes management',
    diagnosis: 'Type 2 Diabetes Mellitus',
    status: 'completed',
  },
  {
    id: 'V003',
    date: '2025-01-15',
    time: '14:45',
    department: 'Orthopedics',
    doctor: 'Dr. James Rodriguez',
    visitType: 'OPD',
    chiefComplaint: 'Knee pain after exercise',
    diagnosis: 'Patellofemoral Pain Syndrome',
    status: 'completed',
  },
  {
    id: 'V004',
    date: '2024-12-10',
    time: '08:00',
    department: 'General Ward',
    doctor: 'Dr. Michael Chen',
    visitType: 'IPD',
    chiefComplaint: 'Severe chest pain - NSTEMI',
    diagnosis: 'Non-ST Elevation Myocardial Infarction',
    status: 'completed',
  },
];

const mockConsultations: Consultation[] = [
  {
    visitId: 'V001',
    date: '2025-01-29 10:30',
    doctor: 'Dr. Michael Chen',
    department: 'Cardiology',
    chiefComplaint: 'Patient presents with intermittent chest discomfort and mild shortness of breath on exertion',
    presentingHistory: 'Patient reports episodes of chest tightness lasting 5-10 minutes, occurring 2-3 times per week for the past month. Associated with mild dyspnea on climbing stairs. No radiation to arms or jaw. No nausea or diaphoresis. Patient has history of hypertension and diabetes.',
    examination: 'General: Alert, comfortable at rest. Vitals: BP 135/85, HR 78, SpO2 98%. CVS: S1 S2 normal, no murmurs. RS: Clear to auscultation bilaterally. No pedal edema.',
    diagnosis: 'Stable Angina - Hypertensive Heart Disease',
    assessment: 'Patient with controlled hypertension presenting with exertional chest discomfort suggestive of stable angina. Cardiovascular risk factors include hypertension, diabetes, age. Current medications appear to be controlling BP adequately.',
    plan: 'Continue current antihypertensive medications. Added: Aspirin 75mg daily, Atorvastatin 20mg at bedtime. Ordered: ECG, Cardiac enzymes, Lipid profile, Stress test. Lifestyle modifications: Low-fat diet, regular exercise (walking 30 min/day), smoking cessation if applicable. Follow-up in 2 weeks with test results.',
    vitals: {
      bp: '135/85',
      pulse: '78',
      temp: '98.2',
      spo2: '98',
      weight: '82',
      height: '175',
    },
  },
  {
    visitId: 'V002',
    date: '2025-01-22 09:15',
    doctor: 'Dr. Sarah Wilson',
    department: 'General Medicine',
    chiefComplaint: 'Routine diabetes follow-up',
    presentingHistory: 'Patient with Type 2 DM for 5 years, currently on Metformin 1000mg BD. Reports good compliance with medications. Blood sugar monitoring shows FBS 110-130 mg/dL, PPBS 150-180 mg/dL. No hypoglycemic episodes. No polyuria, polydipsia, or weight loss.',
    examination: 'General: Well-nourished, no acute distress. Vitals: BP 128/82, HR 72. Foot examination: No ulcers, good peripheral pulses. Eye: No obvious retinopathy (due for ophthalmology review).',
    diagnosis: 'Type 2 Diabetes Mellitus - Controlled',
    assessment: 'Diabetes well-controlled on current regimen. HbA1c from last month 6.8%. No evidence of complications at this time. Patient adherent to medications and diet.',
    plan: 'Continue Metformin 1000mg BD. Ordered: HbA1c, Fasting lipid profile, Urine microalbumin, Serum creatinine. Referred to ophthalmology for diabetic retinopathy screening. Dietary counseling reinforced. Follow-up in 3 months.',
    vitals: {
      bp: '128/82',
      pulse: '72',
      temp: '98.0',
      spo2: '99',
      weight: '75',
      height: '168',
    },
  },
];

const mockOrders: Order[] = [
  {
    id: 'ORD001',
    visitId: 'V001',
    date: '2025-01-29 10:45',
    orderType: 'lab',
    orderName: 'Cardiac Enzyme Panel (Troponin, CK-MB)',
    orderedBy: 'Dr. Michael Chen',
    status: 'in-progress',
  },
  {
    id: 'ORD002',
    visitId: 'V001',
    date: '2025-01-29 10:45',
    orderType: 'lab',
    orderName: 'Lipid Profile',
    orderedBy: 'Dr. Michael Chen',
    status: 'completed',
    result: 'Total Cholesterol: 245 mg/dL (High), LDL: 165 mg/dL (High), HDL: 38 mg/dL (Low), Triglycerides: 210 mg/dL (High)',
  },
  {
    id: 'ORD003',
    visitId: 'V001',
    date: '2025-01-29 10:45',
    orderType: 'radiology',
    orderName: 'ECG (12-Lead)',
    orderedBy: 'Dr. Michael Chen',
    status: 'completed',
    result: 'Sinus rhythm, normal axis, no ST-T changes, LVH by voltage criteria',
  },
  {
    id: 'ORD004',
    visitId: 'V001',
    date: '2025-01-29 10:50',
    orderType: 'medication',
    orderName: 'Aspirin 75mg - 1 tablet once daily (30 days)',
    orderedBy: 'Dr. Michael Chen',
    status: 'completed',
  },
  {
    id: 'ORD005',
    visitId: 'V001',
    date: '2025-01-29 10:50',
    orderType: 'medication',
    orderName: 'Atorvastatin 20mg - 1 tablet at bedtime (30 days)',
    orderedBy: 'Dr. Michael Chen',
    status: 'pending',
  },
  {
    id: 'ORD006',
    visitId: 'V002',
    date: '2025-01-22 09:30',
    orderType: 'lab',
    orderName: 'HbA1c',
    orderedBy: 'Dr. Sarah Wilson',
    status: 'completed',
    result: 'HbA1c: 6.8% (Adequate control)',
  },
];

export default function UnifiedClinicalView({ user }: UnifiedClinicalViewProps) {
  const [selectedVisit, setSelectedVisit] = useState<Visit>(mockVisits[0]);
  const [activeTab, setActiveTab] = useState<'consultation' | 'orders' | 'timeline'>('consultation');

  const canOrder = canCreate(user.role, 'opd-consultation');

  const visitOrders = mockOrders.filter(order => order.visitId === selectedVisit.id);
  const visitConsultation = mockConsultations.find(c => c.visitId === selectedVisit.id);

  const getOrderIcon = (type: string) => {
    switch (type) {
      case 'lab': return TestTube;
      case 'radiology': return Scan;
      case 'procedure': return Activity;
      case 'medication': return Pill;
      default: return FileText;
    }
  };

  const getOrderColor = (type: string) => {
    switch (type) {
      case 'lab': return 'purple';
      case 'radiology': return 'blue';
      case 'procedure': return 'orange';
      case 'medication': return 'green';
      default: return 'gray';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700 border-green-300';
      case 'in-progress': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'pending': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-300';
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Unified Clinical View</h1>
            <p className="text-gray-600">Comprehensive patient clinical data across all visits</p>
          </div>
        </div>
      </motion.div>

      {/* Patient Summary Card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-blue-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-gray-900">John Doe</h2>
            <p className="text-gray-600">Patient ID: P001 • Age: 45 • Male • Blood Type: O+</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Active Conditions</p>
            <div className="flex gap-2 mt-1">
              <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">Hypertension</span>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">Diabetes</span>
            </div>
          </div>
        </div>

        {/* Critical Alerts */}
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-900">Allergy Alert: Penicillin</p>
            <p className="text-xs text-red-700">Causes rash and itching - documented 2015-01-10</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Visit History Sidebar */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">Visit History</h3>
              <p className="text-xs text-gray-600 mt-1">{mockVisits.length} visits</p>
            </div>
            <div className="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
              {mockVisits.map((visit, index) => (
                <motion.div
                  key={visit.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedVisit(visit)}
                  className={`p-4 cursor-pointer transition-all hover:bg-gray-50 ${
                    selectedVisit.id === visit.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded ${
                      visit.visitType === 'IPD' ? 'bg-purple-100 text-purple-700' :
                      visit.visitType === 'Emergency' ? 'bg-red-100 text-red-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {visit.visitType}
                    </span>
                    {visit.status === 'active' && (
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-gray-900">{visit.department}</p>
                  <p className="text-xs text-gray-600 mt-1">{visit.doctor}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-2">
                    <Calendar className="w-3 h-3" />
                    <span>{visit.date} {visit.time}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3">
          {/* Visit Header */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h2 className="text-xl font-semibold text-gray-900">{selectedVisit.department}</h2>
                  <span className={`px-2 py-1 text-xs font-medium rounded ${
                    selectedVisit.visitType === 'IPD' ? 'bg-purple-100 text-purple-700' :
                    selectedVisit.visitType === 'Emergency' ? 'bg-red-100 text-red-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {selectedVisit.visitType}
                  </span>
                  {selectedVisit.status === 'active' && (
                    <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded">ACTIVE</span>
                  )}
                </div>
                <p className="text-gray-600">{selectedVisit.doctor}</p>
                <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                  <Clock className="w-4 h-4" />
                  <span>{selectedVisit.date} {selectedVisit.time}</span>
                </div>
              </div>
              {canOrder && selectedVisit.status === 'active' && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toast.info('Order panel - Backend integration needed')}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  New Order
                </motion.button>
              )}
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-700 mb-1">Chief Complaint</p>
              <p className="text-gray-900">{selectedVisit.chiefComplaint}</p>
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab('consultation')}
              className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'consultation'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              Consultation Notes
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'orders'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              Orders & Results ({visitOrders.length})
            </button>
            <button
              onClick={() => setActiveTab('timeline')}
              className={`flex-1 px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'timeline'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              Timeline
            </button>
          </div>

          {/* Consultation Notes Tab */}
          {activeTab === 'consultation' && visitConsultation && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Vitals */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-orange-600" />
                  Vital Signs
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600">Blood Pressure</p>
                    <p className="text-lg font-semibold text-gray-900">{visitConsultation.vitals.bp}</p>
                    <p className="text-xs text-gray-500">mmHg</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600">Pulse</p>
                    <p className="text-lg font-semibold text-gray-900">{visitConsultation.vitals.pulse}</p>
                    <p className="text-xs text-gray-500">bpm</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600">Temperature</p>
                    <p className="text-lg font-semibold text-gray-900">{visitConsultation.vitals.temp}</p>
                    <p className="text-xs text-gray-500">°F</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600">SpO2</p>
                    <p className="text-lg font-semibold text-gray-900">{visitConsultation.vitals.spo2}</p>
                    <p className="text-xs text-gray-500">%</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600">Weight</p>
                    <p className="text-lg font-semibold text-gray-900">{visitConsultation.vitals.weight}</p>
                    <p className="text-xs text-gray-500">kg</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600">Height</p>
                    <p className="text-lg font-semibold text-gray-900">{visitConsultation.vitals.height}</p>
                    <p className="text-xs text-gray-500">cm</p>
                  </div>
                </div>
              </div>

              {/* Clinical Notes */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-4">Consultation Details</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">History of Presenting Illness</p>
                    <p className="text-gray-900 text-sm leading-relaxed">{visitConsultation.presentingHistory}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Physical Examination</p>
                    <p className="text-gray-900 text-sm leading-relaxed">{visitConsultation.examination}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Diagnosis</p>
                    <div className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-red-600" />
                      <p className="text-gray-900 font-semibold">{visitConsultation.diagnosis}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Clinical Assessment</p>
                    <p className="text-gray-900 text-sm leading-relaxed">{visitConsultation.assessment}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Treatment Plan</p>
                    <p className="text-gray-900 text-sm leading-relaxed">{visitConsultation.plan}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-xl shadow-sm border border-gray-200"
            >
              <div className="p-6 border-b border-gray-200">
                <h3 className="font-semibold text-gray-900">Orders & Results</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {visitOrders.length === 0 ? (
                  <div className="p-12 text-center text-gray-500">
                    <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p>No orders for this visit</p>
                  </div>
                ) : (
                  visitOrders.map((order, index) => {
                    const Icon = getOrderIcon(order.orderType);
                    const color = getOrderColor(order.orderType);
                    return (
                      <motion.div
                        key={order.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-6 hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <Icon className={`w-6 h-6 text-${color}-600`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h4 className="font-semibold text-gray-900">{order.orderName}</h4>
                                <p className="text-sm text-gray-600 mt-1">Ordered by: {order.orderedBy}</p>
                              </div>
                              <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(order.status)}`}>
                                {order.status.toUpperCase().replace('-', ' ')}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
                              <Clock className="w-3 h-3" />
                              <span>{order.date}</span>
                            </div>
                            {order.result && (
                              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                                <p className="text-xs font-medium text-green-700 mb-1">Result</p>
                                <p className="text-sm text-green-900">{order.result}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </motion.div>
          )}

          {/* Timeline Tab */}
          {activeTab === 'timeline' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
            >
              <p className="text-gray-600 text-center py-8">
                Timeline view shows all activities for this visit in chronological order
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
