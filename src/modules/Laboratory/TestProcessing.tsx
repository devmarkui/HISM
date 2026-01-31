import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TestTube, User, CheckCircle2, AlertCircle, Printer, Send, Clock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canEdit } from '../../config/permissions';

interface TestProcessingProps {
  user: UserType;
}

interface TestRequest {
  id: string;
  sampleId: string;
  patientName: string;
  patientId: string;
  testName: string;
  testCode: string;
  sampleCollectedAt: string;
  collectedBy: string;
  priority: 'routine' | 'urgent' | 'stat';
  status: 'collected' | 'processing' | 'completed' | 'validated';
  results?: TestResult[];
  performedBy?: string;
  performedAt?: string;
  validatedBy?: string;
  validatedAt?: string;
}

interface TestResult {
  parameter: string;
  value: string;
  unit: string;
  normalRange: string;
  flag?: 'high' | 'low' | 'critical';
}

const mockTestRequests: TestRequest[] = [
  {
    id: 'LAB001',
    sampleId: 'SMP-2025-001',
    patientName: 'John Doe',
    patientId: 'P001',
    testName: 'Complete Blood Count (CBC)',
    testCode: 'CBC',
    sampleCollectedAt: '2025-01-29 09:30',
    collectedBy: 'James Wilson',
    priority: 'urgent',
    status: 'collected',
  },
  {
    id: 'LAB002',
    sampleId: 'SMP-2025-002',
    patientName: 'Jane Smith',
    patientId: 'P002',
    testName: 'Lipid Profile',
    testCode: 'LIPID',
    sampleCollectedAt: '2025-01-29 10:15',
    collectedBy: 'James Wilson',
    priority: 'routine',
    status: 'processing',
    performedBy: 'Sarah Lab Tech',
    performedAt: '2025-01-29 11:00',
    results: [
      { parameter: 'Total Cholesterol', value: '220', unit: 'mg/dL', normalRange: '<200', flag: 'high' },
      { parameter: 'HDL Cholesterol', value: '45', unit: 'mg/dL', normalRange: '>40', flag: undefined },
      { parameter: 'LDL Cholesterol', value: '150', unit: 'mg/dL', normalRange: '<130', flag: 'high' },
      { parameter: 'Triglycerides', value: '180', unit: 'mg/dL', normalRange: '<150', flag: 'high' },
    ],
  },
  {
    id: 'LAB003',
    sampleId: 'SMP-2025-003',
    patientName: 'Bob Johnson',
    patientId: 'P003',
    testName: 'Glycated Hemoglobin (HbA1c)',
    testCode: 'HBA1C',
    sampleCollectedAt: '2025-01-29 08:45',
    collectedBy: 'James Wilson',
    priority: 'routine',
    status: 'completed',
    performedBy: 'Sarah Lab Tech',
    performedAt: '2025-01-29 10:30',
    validatedBy: 'Dr. Emily Pathologist',
    validatedAt: '2025-01-29 11:15',
    results: [
      { parameter: 'HbA1c', value: '7.2', unit: '%', normalRange: '4.0-5.6', flag: 'high' },
    ],
  },
];

export default function TestProcessing({ user }: TestProcessingProps) {
  const [requests, setRequests] = useState<TestRequest[]>(mockTestRequests);
  const [selectedRequest, setSelectedRequest] = useState<TestRequest | null>(null);
  const [filterStatus, setFilterStatus] = useState<'all' | 'collected' | 'processing' | 'completed' | 'validated'>('all');
  
  const canProcess = canEdit(user.role, 'laboratory');

  const filteredRequests = filterStatus === 'all'
    ? requests
    : requests.filter(r => r.status === filterStatus);

  const handleProcessTest = () => {
    if (!selectedRequest) return;

    setRequests(prev => prev.map(req =>
      req.id === selectedRequest.id
        ? {
            ...req,
            status: 'processing',
            performedBy: user.name,
            performedAt: new Date().toISOString(),
          }
        : req
    ));

    toast.success('Test processing started');
    setSelectedRequest(null);
  };

  const handleEnterResults = () => {
    if (!selectedRequest) return;
    toast.info('Opening result entry form...');
    // In real implementation, this would open a detailed result entry form
  };

  const handleValidateResults = () => {
    if (!selectedRequest || !selectedRequest.results) return;

    setRequests(prev => prev.map(req =>
      req.id === selectedRequest.id
        ? {
            ...req,
            status: 'validated',
            validatedBy: user.name,
            validatedAt: new Date().toISOString(),
          }
        : req
    ));

    toast.success('Results validated and approved');
    setSelectedRequest(null);
  };

  const handlePrintReport = () => {
    if (!selectedRequest) return;

    const reportContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Laboratory Report - ${selectedRequest.sampleId}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
              font-family: Arial, sans-serif;
              padding: 20mm;
              font-size: 11pt;
            }
            .header {
              text-align: center;
              margin-bottom: 30px;
              border-bottom: 3px solid #2563eb;
              padding-bottom: 15px;
            }
            .title {
              font-size: 24pt;
              font-weight: bold;
              color: #2563eb;
              margin-bottom: 5px;
            }
            .subtitle {
              font-size: 12pt;
              color: #666;
            }
            .patient-info {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 15px;
              margin: 20px 0;
              padding: 15px;
              background: #f3f4f6;
              border-radius: 8px;
            }
            .info-row {
              display: flex;
              gap: 10px;
            }
            .info-label {
              font-weight: bold;
              color: #666;
              min-width: 120px;
            }
            .test-section {
              margin: 30px 0;
            }
            .test-title {
              font-size: 16pt;
              font-weight: bold;
              color: #1f2937;
              margin-bottom: 15px;
              padding-bottom: 10px;
              border-bottom: 2px solid #e5e7eb;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
            }
            th {
              background: #f3f4f6;
              padding: 12px;
              text-align: left;
              font-weight: bold;
              border-bottom: 2px solid #ddd;
            }
            td {
              padding: 10px 12px;
              border-bottom: 1px solid #eee;
            }
            .flag-high {
              color: #dc2626;
              font-weight: bold;
            }
            .flag-low {
              color: #f59e0b;
              font-weight: bold;
            }
            .flag-critical {
              color: #dc2626;
              font-weight: bold;
              background: #fee2e2;
              padding: 2px 6px;
              border-radius: 4px;
            }
            .footer {
              margin-top: 50px;
              padding-top: 20px;
              border-top: 1px solid #ddd;
            }
            .signature-section {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 40px;
              margin-top: 30px;
            }
            .signature-line {
              border-top: 2px solid #000;
              margin-top: 40px;
              padding-top: 10px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="title">LABORATORY REPORT</div>
            <div class="subtitle">Hospital Name - Department of Laboratory Medicine</div>
          </div>

          <div class="patient-info">
            <div class="info-row">
              <span class="info-label">Patient Name:</span>
              <span>${selectedRequest.patientName}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Patient ID:</span>
              <span>${selectedRequest.patientId}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Sample ID:</span>
              <span>${selectedRequest.sampleId}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Collected Date:</span>
              <span>${selectedRequest.sampleCollectedAt}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Collected By:</span>
              <span>${selectedRequest.collectedBy}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Report Date:</span>
              <span>${new Date().toISOString().split('T')[0]}</span>
            </div>
          </div>

          <div class="test-section">
            <div class="test-title">${selectedRequest.testName} (${selectedRequest.testCode})</div>
            ${selectedRequest.results ? `
              <table>
                <thead>
                  <tr>
                    <th>Parameter</th>
                    <th>Result</th>
                    <th>Unit</th>
                    <th>Normal Range</th>
                    <th>Flag</th>
                  </tr>
                </thead>
                <tbody>
                  ${selectedRequest.results.map(result => `
                    <tr>
                      <td>${result.parameter}</td>
                      <td class="${result.flag ? 'flag-' + result.flag : ''}">${result.value}</td>
                      <td>${result.unit}</td>
                      <td>${result.normalRange}</td>
                      <td>
                        ${result.flag ? `<span class="flag-${result.flag}">${result.flag.toUpperCase()}</span>` : '-'}
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            ` : '<p>Results pending</p>'}
          </div>

          <div class="footer">
            <p style="font-size: 9pt; color: #666; margin-bottom: 10px;">
              <strong>Note:</strong> This is a computer-generated report. Please correlate with clinical findings.
            </p>
            
            <div class="signature-section">
              <div>
                <div class="signature-line">
                  <strong>Performed By:</strong><br/>
                  ${selectedRequest.performedBy || 'Pending'}<br/>
                  ${selectedRequest.performedAt || ''}
                </div>
              </div>
              <div>
                <div class="signature-line">
                  <strong>Validated By:</strong><br/>
                  ${selectedRequest.validatedBy || 'Pending Validation'}<br/>
                  ${selectedRequest.validatedAt || ''}
                </div>
              </div>
            </div>
          </div>

          <div style="margin-top: 30px; padding: 15px; background: #fef3c7; border-left: 4px solid #f59e0b; font-size: 9pt;">
            <strong>Important:</strong> Values marked as HIGH, LOW, or CRITICAL require clinical attention. 
            Please consult with your physician for interpretation and management.
          </div>
        </body>
      </html>
    `;

    const printWindow = window.open('', '', 'width=800,height=600');
    if (!printWindow) {
      toast.error('Please allow popups to print reports');
      return;
    }

    printWindow.document.write(reportContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
      toast.success('Report sent to printer');
    }, 250);
  };

  const handleSendNotification = () => {
    toast.success('Result notification sent to patient via SMS and Email');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'collected': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'processing': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'completed': return 'bg-purple-100 text-purple-700 border-purple-300';
      case 'validated': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'stat': return 'bg-red-100 text-red-700 border-red-300';
      case 'urgent': return 'bg-orange-100 text-orange-700 border-orange-300';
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
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Test Processing & Results</h1>
        <p className="text-gray-600">Process tests and validate results</p>
      </motion.div>

      {/* Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({requests.length})
          </button>
          <button
            onClick={() => setFilterStatus('collected')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'collected'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Collected ({requests.filter(r => r.status === 'collected').length})
          </button>
          <button
            onClick={() => setFilterStatus('processing')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'processing'
                ? 'bg-yellow-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Processing ({requests.filter(r => r.status === 'processing').length})
          </button>
          <button
            onClick={() => setFilterStatus('completed')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'completed'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Completed ({requests.filter(r => r.status === 'completed').length})
          </button>
          <button
            onClick={() => setFilterStatus('validated')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterStatus === 'validated'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Validated ({requests.filter(r => r.status === 'validated').length})
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Test List */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Test Queue</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {filteredRequests.map((request, index) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedRequest(request)}
                  className={`
                    p-6 cursor-pointer transition-all hover:bg-gray-50
                    ${selectedRequest?.id === request.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''}
                  `}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <TestTube className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{request.testName}</h3>
                        <p className="text-sm text-gray-600">{request.sampleId}</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(request.status)}`}>
                        {request.status.toUpperCase()}
                      </span>
                      {request.priority !== 'routine' && (
                        <span className={`px-2 py-1 text-xs font-medium rounded border ${getPriorityColor(request.priority)}`}>
                          {request.priority.toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{request.patientName} ({request.patientId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>Collected: {request.sampleCollectedAt} by {request.collectedBy}</span>
                    </div>
                  </div>

                  {request.results && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-xs font-medium text-gray-700 mb-2">Results ({request.results.length} parameters)</p>
                      <div className="space-y-1">
                        {request.results.map((result, idx) => (
                          <div key={idx} className="flex justify-between text-xs">
                            <span className="text-gray-600">{result.parameter}:</span>
                            <span className={`font-medium ${
                              result.flag ? 'text-red-600' : 'text-gray-900'
                            }`}>
                              {result.value} {result.unit} {result.flag && `(${result.flag.toUpperCase()})`}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Action Panel */}
        <div className="lg:col-span-1">
          {selectedRequest ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions</h2>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-gray-600">Sample ID</p>
                  <p className="font-medium text-gray-900">{selectedRequest.sampleId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Test</p>
                  <p className="font-medium text-gray-900">{selectedRequest.testName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Patient</p>
                  <p className="font-medium text-gray-900">{selectedRequest.patientName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded border ${getStatusColor(selectedRequest.status)}`}>
                    {selectedRequest.status.toUpperCase()}
                  </span>
                </div>
              </div>

              {canProcess && (
                <div className="space-y-2">
                  {selectedRequest.status === 'collected' && (
                    <>
                      <motion.button
                        onClick={handleProcessTest}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <TestTube className="w-4 h-4" />
                        Start Processing
                      </motion.button>
                    </>
                  )}

                  {selectedRequest.status === 'processing' && (
                    <>
                      <motion.button
                        onClick={handleEnterResults}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Enter Results
                      </motion.button>
                    </>
                  )}

                  {selectedRequest.status === 'completed' && selectedRequest.results && (
                    <>
                      <motion.button
                        onClick={handleValidateResults}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Validate Results
                      </motion.button>
                    </>
                  )}

                  {selectedRequest.status === 'validated' && selectedRequest.results && (
                    <>
                      <motion.button
                        onClick={handlePrintReport}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <Printer className="w-4 h-4" />
                        Print Report
                      </motion.button>
                      <motion.button
                        onClick={handleSendNotification}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        Send Notification
                      </motion.button>
                    </>
                  )}
                </div>
              )}
            </motion.div>
          ) : (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center sticky top-6">
              <TestTube className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-500">Select a test to process</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
