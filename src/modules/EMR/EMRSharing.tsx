import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Share2, Link as LinkIcon, Mail, Clock, Eye, EyeOff, Copy, Check, Shield, AlertCircle, Calendar, User } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canCreate } from '../../config/permissions';

interface EMRSharingProps {
  user: UserType;
}

interface SharedAccess {
  id: string;
  sharedWith: string;
  email?: string;
  accessType: 'view-only' | 'full-access';
  sharedBy: string;
  sharedAt: string;
  expiresAt?: string;
  status: 'active' | 'expired' | 'revoked';
  accessLink?: string;
  viewCount: number;
  lastAccessed?: string;
  modules: string[];
}

const mockSharedAccess: SharedAccess[] = [
  {
    id: 'SH001',
    sharedWith: 'Dr. Emily Watson - Consultant',
    email: 'emily.watson@hospital.com',
    accessType: 'view-only',
    sharedBy: 'Dr. Michael Chen',
    sharedAt: '2025-01-28 10:30',
    expiresAt: '2025-02-28',
    status: 'active',
    accessLink: 'https://emr.hospital.com/share/abc123xyz789',
    viewCount: 3,
    lastAccessed: '2025-01-29 09:15',
    modules: ['Consultations', 'Lab Reports', 'Radiology'],
  },
  {
    id: 'SH002',
    sharedWith: 'John Doe - Patient',
    email: 'john.doe@email.com',
    accessType: 'view-only',
    sharedBy: 'Dr. Michael Chen',
    sharedAt: '2025-01-29 11:00',
    expiresAt: '2025-02-05',
    status: 'active',
    accessLink: 'https://emr.hospital.com/share/patient456def',
    viewCount: 5,
    lastAccessed: '2025-01-29 14:20',
    modules: ['Lab Reports', 'Prescriptions', 'Documents'],
  },
  {
    id: 'SH003',
    sharedWith: 'Dr. James Rodriguez - Specialist',
    email: 'james.rodriguez@hospital.com',
    accessType: 'full-access',
    sharedBy: 'Dr. Michael Chen',
    sharedAt: '2025-01-20 14:00',
    expiresAt: '2025-03-20',
    status: 'active',
    accessLink: 'https://emr.hospital.com/share/doc789ghi',
    viewCount: 12,
    lastAccessed: '2025-01-28 16:45',
    modules: ['All Modules'],
  },
  {
    id: 'SH004',
    sharedWith: 'External Lab - Reference',
    email: 'reports@externallab.com',
    accessType: 'view-only',
    sharedBy: 'Lab Technician',
    sharedAt: '2025-01-15 09:00',
    expiresAt: '2025-01-22',
    status: 'expired',
    accessLink: 'https://emr.hospital.com/share/lab123ref',
    viewCount: 2,
    lastAccessed: '2025-01-21 10:30',
    modules: ['Lab Reports Only'],
  },
];

export default function EMRSharing({ user }: EMRSharingProps) {
  const [sharedAccesses, setSharedAccesses] = useState<SharedAccess[]>(mockSharedAccess);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);
  const [selectedAccess, setSelectedAccess] = useState<SharedAccess | null>(null);

  const canShare = canCreate(user.role, 'emr');

  const handleCopyLink = (link: string, id: string) => {
    navigator.clipboard.writeText(link);
    setCopiedLink(id);
    toast.success('Link copied to clipboard!');
    setTimeout(() => setCopiedLink(null), 2000);
  };

  const handleRevokeAccess = (accessId: string) => {
    setSharedAccesses(prev => prev.map(access =>
      access.id === accessId ? { ...access, status: 'revoked' as const } : access
    ));
    toast.success('Access revoked successfully');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700 border-green-300';
      case 'expired': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'revoked': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getAccessTypeColor = (type: string) => {
    switch (type) {
      case 'full-access': return 'bg-blue-100 text-blue-700';
      case 'view-only': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const stats = {
    active: sharedAccesses.filter(a => a.status === 'active').length,
    totalViews: sharedAccesses.reduce((sum, a) => sum + a.viewCount, 0),
    expired: sharedAccesses.filter(a => a.status === 'expired').length,
    revoked: sharedAccesses.filter(a => a.status === 'revoked').length,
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">EMR Secure Sharing</h1>
            <p className="text-gray-600">Share patient records securely with authorized users</p>
          </div>
          {canShare && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowShareModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              Share EMR
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Security Notice */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-start gap-3"
      >
        <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-blue-900">HIPAA Compliant Sharing</p>
          <p className="text-xs text-blue-700 mt-1">
            All shared links are encrypted and access-controlled. Activity is logged for audit purposes.
          </p>
        </div>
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
              <p className="text-sm text-gray-600 mb-1">Active Shares</p>
              <p className="text-3xl font-bold text-green-600">{stats.active}</p>
            </div>
            <Share2 className="w-10 h-10 text-green-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Total Views</p>
              <p className="text-3xl font-bold text-blue-600">{stats.totalViews}</p>
            </div>
            <Eye className="w-10 h-10 text-blue-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Expired</p>
              <p className="text-3xl font-bold text-orange-600">{stats.expired}</p>
            </div>
            <Clock className="w-10 h-10 text-orange-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Revoked</p>
              <p className="text-3xl font-bold text-red-600">{stats.revoked}</p>
            </div>
            <EyeOff className="w-10 h-10 text-red-600 opacity-20" />
          </div>
        </motion.div>
      </div>

      {/* Shared Access List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Shared Access ({sharedAccesses.length})</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {sharedAccesses.map((access, index) => (
            <motion.div
              key={access.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-6 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-gray-900">{access.sharedWith}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(access.status)}`}>
                      {access.status.toUpperCase()}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded ${getAccessTypeColor(access.accessType)}`}>
                      {access.accessType.toUpperCase().replace('-', ' ')}
                    </span>
                  </div>
                  {access.email && (
                    <p className="text-sm text-gray-600 mb-1">
                      <Mail className="w-3 h-3 inline mr-1" />
                      {access.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-600">Shared By</p>
                  <p className="text-sm font-medium text-gray-900">{access.sharedBy}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Shared On</p>
                  <p className="text-sm font-medium text-gray-900">{access.sharedAt}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Expires On</p>
                  <p className="text-sm font-medium text-gray-900">{access.expiresAt || 'Never'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">View Count</p>
                  <p className="text-sm font-medium text-gray-900">{access.viewCount} views</p>
                </div>
              </div>

              {access.lastAccessed && (
                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Last Accessed</p>
                  <p className="text-sm font-medium text-gray-900">{access.lastAccessed}</p>
                </div>
              )}

              <div className="mb-4">
                <p className="text-xs text-gray-600 mb-2">Accessible Modules</p>
                <div className="flex flex-wrap gap-1">
                  {access.modules.map((module, idx) => (
                    <span key={idx} className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded">
                      {module}
                    </span>
                  ))}
                </div>
              </div>

              {access.accessLink && access.status === 'active' && (
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <LinkIcon className="w-4 h-4 text-blue-600 flex-shrink-0" />
                      <p className="text-sm text-blue-900 truncate">{access.accessLink}</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCopyLink(access.accessLink!, access.id)}
                      className="ml-2 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors flex items-center gap-1 flex-shrink-0"
                    >
                      {copiedLink === access.id ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span className="text-xs">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span className="text-xs">Copy</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              )}

              {access.status === 'active' && (
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => toast.info('View access log - Backend integration needed')}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
                  >
                    View Activity Log
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleRevokeAccess(access.id)}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                  >
                    Revoke Access
                  </motion.button>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Share Modal */}
      {showShareModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowShareModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Share EMR Access</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Share With</label>
                <input
                  type="text"
                  placeholder="Enter name or email address"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="user@example.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Access Type</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>View Only</option>
                  <option>Full Access (Read & Write)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expiration Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Accessible Modules</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" defaultChecked />
                    <span className="text-sm text-gray-700">Consultation Notes</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" defaultChecked />
                    <span className="text-sm text-gray-700">Lab Reports</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" defaultChecked />
                    <span className="text-sm text-gray-700">Radiology Reports</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" defaultChecked />
                    <span className="text-sm text-gray-700">Prescriptions</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm text-gray-700">Medical Documents</span>
                  </label>
                </div>
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-yellow-900">Security Notice</p>
                    <p className="text-xs text-yellow-700 mt-1">
                      By sharing this EMR, you confirm that the recipient is authorized to access patient information.
                      All access is logged and auditable.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2 justify-end mt-6">
              <button
                onClick={() => setShowShareModal(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  toast.success('EMR access shared successfully!');
                  setShowShareModal(false);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                Share EMR
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
