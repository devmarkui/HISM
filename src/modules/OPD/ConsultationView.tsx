import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, Heart, Activity, FileText, Pill, TestTube, Save, CheckCircle2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canEdit } from '../../config/permissions';

interface ConsultationViewProps {
  user: UserType;
}

export default function ConsultationView({ user }: ConsultationViewProps) {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'vitals' | 'diagnosis' | 'prescription' | 'tests'>('vitals');
  const canEditConsultation = canEdit(user.role, 'opd-consultation');

  const handleComplete = () => {
    toast.success('Consultation completed successfully!');
    setTimeout(() => navigate('/opd'), 1000);
  };

  const tabs = [
    { id: 'vitals', label: 'Vitals', icon: Heart },
    { id: 'diagnosis', label: 'Diagnosis', icon: FileText },
    { id: 'prescription', label: 'Prescription', icon: Pill },
    { id: 'tests', label: 'Lab Tests', icon: TestTube },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <button onClick={() => navigate('/opd')} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Queue
        </button>
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Consultation</h1>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">John Doe</h2>
                <p className="text-sm text-gray-600">{patientId} • Token 101</p>
              </div>
            </div>
            <div className="space-y-4">
              <div><p className="text-sm text-gray-600">Age / Gender</p><p className="font-medium text-gray-900">45 Years / Male</p></div>
              <div><p className="text-sm text-gray-600">Chief Complaint</p><p className="font-medium text-gray-900">Chest pain</p></div>
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-2">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="flex border-b border-gray-200 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-6 py-4 font-medium transition-all relative ${
                      activeTab === tab.id ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                    {activeTab === tab.id && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />}
                  </button>
                );
              })}
            </div>

            <div className="p-6">
              {activeTab === 'vitals' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Blood Pressure</label>
                    <input type="text" defaultValue="120/80" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" disabled={!canEditConsultation} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Heart Rate</label>
                    <input type="text" defaultValue="72" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" disabled={!canEditConsultation} />
                  </div>
                </motion.div>
              )}
              {activeTab === 'diagnosis' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Diagnosis</label>
                  <textarea rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter diagnosis..." disabled={!canEditConsultation} />
                </motion.div>
              )}
            </div>

            {canEditConsultation && (
              <div className="p-6 border-t border-gray-200 flex gap-3">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center justify-center gap-2">
                  <Save className="w-5 h-5" />Save Draft
                </motion.button>
                <motion.button onClick={handleComplete} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />Complete
                </motion.button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
