import React, { useState } from 'react';
import { motion } from 'motion/react';
import { TestTube, User, Calendar, Barcode, CheckCircle2, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canEdit } from '../../config/permissions';

interface SampleCollectionProps {
  user: UserType;
}

interface SampleRequest {
  id: string;
  patientName: string;
  patientId: string;
  testName: string;
  orderedBy: string;
  orderDate: string;
  priority: 'routine' | 'urgent' | 'stat';
  sampleType: string;
  sampleCollected: boolean;
  collectionTime?: string;
  collectedBy?: string;
}

const mockRequests: SampleRequest[] = [
  {
    id: 'LAB001',
    patientName: 'John Doe',
    patientId: 'P001',
    testName: 'Complete Blood Count (CBC)',
    orderedBy: 'Dr. Michael Chen',
    orderDate: '2025-01-29 09:30',
    priority: 'urgent',
    sampleType: 'Blood',
    sampleCollected: false,
  },
  {
    id: 'LAB002',
    patientName: 'Jane Smith',
    patientId: 'P002',
    testName: 'Lipid Profile',
    orderedBy: 'Dr. Sarah Wilson',
    orderDate: '2025-01-29 10:15',
    priority: 'routine',
    sampleType: 'Blood',
    sampleCollected: false,
  },
  {
    id: 'LAB003',
    patientName: 'Bob Johnson',
    patientId: 'P003',
    testName: 'Urine Analysis',
    orderedBy: 'Dr. Michael Chen',
    orderDate: '2025-01-29 11:00',
    priority: 'routine',
    sampleType: 'Urine',
    sampleCollected: true,
    collectionTime: '2025-01-29 11:15',
    collectedBy: 'James Wilson',
  },
];

export default function SampleCollection({ user }: SampleCollectionProps) {
  const [requests, setRequests] = useState<SampleRequest[]>(mockRequests);
  const [selectedRequest, setSelectedRequest] = useState<SampleRequest | null>(null);
  const [barcodeNumber, setBarcodeNumber] = useState('');
  const canCollectSample = canEdit(user.role, 'laboratory');

  const handleCollectSample = (request: SampleRequest) => {
    if (!canCollectSample) {
      toast.error('You do not have permission to collect samples');
      return;
    }

    if (!barcodeNumber) {
      toast.error('Please enter barcode number');
      return;
    }

    setRequests(prev => prev.map(req =>
      req.id === request.id
        ? {
            ...req,
            sampleCollected: true,
            collectionTime: new Date().toISOString(),
            collectedBy: user.name,
          }
        : req
    ));

    toast.success(`Sample collected for ${request.testName}`);
    setSelectedRequest(null);
    setBarcodeNumber('');
  };

  const pendingRequests = requests.filter(r => !r.sampleCollected);
  const collectedSamples = requests.filter(r => r.sampleCollected);

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Sample Collection</h1>
        <p className="text-gray-600">Collect samples for lab testing</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Pending Collection</p>
              <p className="text-3xl font-semibold text-orange-600">{pendingRequests.length}</p>
            </div>
            <AlertCircle className="w-12 h-12 text-orange-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Collected Today</p>
              <p className="text-3xl font-semibold text-green-600">{collectedSamples.length}</p>
            </div>
            <CheckCircle2 className="w-12 h-12 text-green-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Urgent Priority</p>
              <p className="text-3xl font-semibold text-red-600">
                {requests.filter(r => r.priority === 'urgent' || r.priority === 'stat').length}
              </p>
            </div>
            <TestTube className="w-12 h-12 text-red-600 opacity-20" />
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Requests */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Pending Sample Collection</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {pendingRequests.map((request, index) => (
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
                      <div className={`
                        w-12 h-12 rounded-lg flex items-center justify-center
                        ${request.priority === 'stat' ? 'bg-red-100' :
                          request.priority === 'urgent' ? 'bg-orange-100' : 'bg-blue-100'}
                      `}>
                        <TestTube className={`
                          w-6 h-6
                          ${request.priority === 'stat' ? 'text-red-600' :
                            request.priority === 'urgent' ? 'text-orange-600' : 'text-blue-600'}
                        `} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{request.testName}</h3>
                        <p className="text-sm text-gray-600">{request.id}</p>
                      </div>
                    </div>
                    <span className={`
                      px-3 py-1 text-xs font-medium rounded-full
                      ${request.priority === 'stat' ? 'bg-red-100 text-red-700' :
                        request.priority === 'urgent' ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'}
                    `}>
                      {request.priority.toUpperCase()}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{request.patientName} ({request.patientId})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>Ordered by {request.orderedBy} • {request.orderDate}</span>
                    </div>
                    <div>
                      <span className="font-medium">Sample Type:</span> {request.sampleType}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Collection Panel */}
        <div className="lg:col-span-1">
          {selectedRequest ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Collect Sample</h2>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-gray-600">Test</p>
                  <p className="font-medium text-gray-900">{selectedRequest.testName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Patient</p>
                  <p className="font-medium text-gray-900">{selectedRequest.patientName}</p>
                  <p className="text-sm text-gray-600">{selectedRequest.patientId}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Sample Type</p>
                  <p className="font-medium text-gray-900">{selectedRequest.sampleType}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Priority</p>
                  <span className={`
                    inline-block px-2 py-1 text-xs font-medium rounded
                    ${selectedRequest.priority === 'stat' ? 'bg-red-100 text-red-700' :
                      selectedRequest.priority === 'urgent' ? 'bg-orange-100 text-orange-700' :
                      'bg-blue-100 text-blue-700'}
                  `}>
                    {selectedRequest.priority.toUpperCase()}
                  </span>
                </div>
              </div>

              {canCollectSample && (
                <>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                      <Barcode className="w-4 h-4" />
                      Sample Barcode
                    </label>
                    <input
                      type="text"
                      value={barcodeNumber}
                      onChange={(e) => setBarcodeNumber(e.target.value)}
                      placeholder="Scan or enter barcode"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <motion.button
                    onClick={() => handleCollectSample(selectedRequest)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={!barcodeNumber}
                    className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                    Confirm Collection
                  </motion.button>
                </>
              )}
            </motion.div>
          ) : (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center sticky top-6">
              <TestTube className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-500">Select a request to collect sample</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
