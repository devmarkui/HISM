import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TestTube, Clock, CheckCircle2, AlertCircle, User, Calendar } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface LabTest {
  id: string;
  patientName: string;
  patientId: string;
  testName: string;
  requestedBy: string;
  requestTime: string;
  priority: 'routine' | 'urgent' | 'stat';
  status: 'pending' | 'in-progress' | 'completed' | 'reported';
  sampleCollected: boolean;
}

const mockTests: LabTest[] = [
  { id: '1', patientName: 'John Doe', patientId: 'P001', testName: 'Complete Blood Count', requestedBy: 'Dr. Chen', requestTime: '09:00 AM', priority: 'urgent', status: 'in-progress', sampleCollected: true },
  { id: '2', patientName: 'Jane Smith', patientId: 'P002', testName: 'Lipid Profile', requestedBy: 'Dr. Chen', requestTime: '09:15 AM', priority: 'routine', status: 'pending', sampleCollected: true },
  { id: '3', patientName: 'Bob Johnson', patientId: 'P003', testName: 'Blood Glucose', requestedBy: 'Dr. Wilson', requestTime: '09:30 AM', priority: 'stat', status: 'pending', sampleCollected: false },
  { id: '4', patientName: 'Alice Brown', patientId: 'P004', testName: 'Liver Function Test', requestedBy: 'Dr. Chen', requestTime: '09:45 AM', priority: 'routine', status: 'completed', sampleCollected: true },
  { id: '5', patientName: 'Charlie Wilson', patientId: 'P005', testName: 'Thyroid Panel', requestedBy: 'Dr. Martinez', requestTime: '10:00 AM', priority: 'routine', status: 'reported', sampleCollected: true },
];

export default function LabDashboard() {
  const [tests, setTests] = useState<LabTest[]>(mockTests);
  const [selectedTest, setSelectedTest] = useState<LabTest | null>(null);

  const updateTestStatus = (testId: string, status: LabTest['status']) => {
    setTests(prev => prev.map(test =>
      test.id === testId ? { ...test, status } : test
    ));
    
    if (status === 'completed') {
      toast.success('Test completed successfully');
    } else if (status === 'reported') {
      toast.success('Results reported to doctor');
    }
  };

  const getPriorityColor = (priority: LabTest['priority']) => {
    switch (priority) {
      case 'routine': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'urgent': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'stat': return 'text-red-600 bg-red-100 border-red-200';
    }
  };

  const getStatusColor = (status: LabTest['status']) => {
    switch (status) {
      case 'pending': return 'text-gray-600 bg-gray-100 border-gray-200';
      case 'in-progress': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'completed': return 'text-green-600 bg-green-100 border-green-200';
      case 'reported': return 'text-purple-600 bg-purple-100 border-purple-200';
    }
  };

  const stats = {
    pending: tests.filter(t => t.status === 'pending').length,
    inProgress: tests.filter(t => t.status === 'in-progress').length,
    completed: tests.filter(t => t.status === 'completed').length,
    reported: tests.filter(t => t.status === 'reported').length,
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Laboratory Dashboard</h1>
        <p className="text-gray-600">Manage test requests and report results</p>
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
              <p className="text-sm text-gray-600 mb-1">In Progress</p>
              <p className="text-3xl font-semibold text-blue-600">{stats.inProgress}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <TestTube className="w-6 h-6 text-blue-600" />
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
              <p className="text-sm text-gray-600 mb-1">Completed</p>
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
              <p className="text-sm text-gray-600 mb-1">Reported</p>
              <p className="text-3xl font-semibold text-purple-600">{stats.reported}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Test Requests */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Test Requests</h2>
        </div>

        <div className="grid grid-cols-1 gap-4 p-6">
          {tests.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-5 border-2 border-gray-200 rounded-xl hover:border-blue-300 transition-all"
            >
              <div className="flex items-start gap-4">
                {/* Status Indicator */}
                <div className={`
                  w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0
                  ${getPriorityColor(test.priority)}
                `}>
                  <TestTube className="w-8 h-8" />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900 text-lg">{test.testName}</h3>
                        <span className={`
                          px-2 py-0.5 text-xs font-medium rounded-full border uppercase
                          ${getPriorityColor(test.priority)}
                        `}>
                          {test.priority}
                        </span>
                        {!test.sampleCollected && (
                          <span className="flex items-center gap-1 px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                            <AlertCircle className="w-3 h-3" />
                            Sample Not Collected
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {test.patientName}
                        </span>
                        <span>Requested by {test.requestedBy}</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {test.requestTime}
                        </span>
                      </div>
                    </div>

                    <span className={`
                      px-3 py-1 text-sm font-medium rounded-lg border whitespace-nowrap
                      ${getStatusColor(test.status)}
                    `}>
                      {test.status.replace('-', ' ')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {test.status === 'pending' && test.sampleCollected && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => updateTestStatus(test.id, 'in-progress')}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                      >
                        Start Test
                      </motion.button>
                    )}
                    {test.status === 'in-progress' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => updateTestStatus(test.id, 'completed')}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Complete Test
                      </motion.button>
                    )}
                    {test.status === 'completed' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => updateTestStatus(test.id, 'reported')}
                        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
                      >
                        Report Results
                      </motion.button>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                    >
                      View Details
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
