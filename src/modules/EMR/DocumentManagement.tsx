import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Upload, FileText, Image as ImageIcon, File, Download, Trash2, Eye, Calendar, User, Search, Filter } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canCreate, canDelete } from '../../config/permissions';

interface DocumentManagementProps {
  user: UserType;
}

interface Document {
  id: string;
  fileName: string;
  fileType: 'pdf' | 'image' | 'doc' | 'other';
  category: 'lab-report' | 'radiology' | 'prescription' | 'consent-form' | 'discharge-summary' | 'other';
  uploadedBy: string;
  uploadedAt: string;
  fileSize: string;
  department: string;
  visitId?: string;
  tags: string[];
  description?: string;
}

const mockDocuments: Document[] = [
  {
    id: 'DOC001',
    fileName: 'ECG_Report_2025-01-29.pdf',
    fileType: 'pdf',
    category: 'radiology',
    uploadedBy: 'Dr. Michael Chen',
    uploadedAt: '2025-01-29 10:55',
    fileSize: '1.2 MB',
    department: 'Cardiology',
    visitId: 'V001',
    tags: ['ECG', 'Cardiology', 'Routine'],
    description: '12-Lead ECG - Sinus rhythm, LVH by voltage criteria',
  },
  {
    id: 'DOC002',
    fileName: 'Lipid_Profile_Results.pdf',
    fileType: 'pdf',
    category: 'lab-report',
    uploadedBy: 'Lab Technician',
    uploadedAt: '2025-01-29 11:30',
    fileSize: '450 KB',
    department: 'Laboratory',
    visitId: 'V001',
    tags: ['Lab', 'Lipid Profile', 'Blood Test'],
    description: 'Fasting lipid profile - Elevated cholesterol and triglycerides',
  },
  {
    id: 'DOC003',
    fileName: 'Prescription_Jan2025.pdf',
    fileType: 'pdf',
    category: 'prescription',
    uploadedBy: 'Dr. Michael Chen',
    uploadedAt: '2025-01-29 11:00',
    fileSize: '280 KB',
    department: 'Cardiology',
    visitId: 'V001',
    tags: ['Prescription', 'Medications'],
    description: 'Aspirin, Atorvastatin - 30 days supply',
  },
  {
    id: 'DOC004',
    fileName: 'Chest_XRay_Report.pdf',
    fileType: 'pdf',
    category: 'radiology',
    uploadedBy: 'Radiology Staff',
    uploadedAt: '2025-01-22 14:20',
    fileSize: '2.8 MB',
    department: 'Radiology',
    visitId: 'V002',
    tags: ['X-Ray', 'Chest', 'Radiology'],
    description: 'Chest X-Ray PA view - Clear lung fields, normal cardiac silhouette',
  },
  {
    id: 'DOC005',
    fileName: 'HbA1c_Test_Results.pdf',
    fileType: 'pdf',
    category: 'lab-report',
    uploadedBy: 'Lab Technician',
    uploadedAt: '2025-01-22 09:45',
    fileSize: '320 KB',
    department: 'Laboratory',
    visitId: 'V002',
    tags: ['Lab', 'Diabetes', 'HbA1c'],
    description: 'HbA1c: 6.8% - Adequate diabetic control',
  },
  {
    id: 'DOC006',
    fileName: 'Discharge_Summary_Dec2024.pdf',
    fileType: 'pdf',
    category: 'discharge-summary',
    uploadedBy: 'Dr. Michael Chen',
    uploadedAt: '2024-12-17 16:30',
    fileSize: '1.5 MB',
    department: 'IPD',
    visitId: 'V004',
    tags: ['Discharge', 'IPD', 'NSTEMI'],
    description: 'Discharge summary - NSTEMI with PCI and stenting',
  },
  {
    id: 'DOC007',
    fileName: 'Consent_Form_Angiography.pdf',
    fileType: 'pdf',
    category: 'consent-form',
    uploadedBy: 'Nurse Sarah',
    uploadedAt: '2024-12-10 09:00',
    fileSize: '180 KB',
    department: 'Cardiology',
    visitId: 'V004',
    tags: ['Consent', 'Procedure', 'Angiography'],
    description: 'Signed consent for coronary angiography procedure',
  },
];

export default function DocumentManagement({ user }: DocumentManagementProps) {
  const [documents, setDocuments] = useState<Document[]>(mockDocuments);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<'all' | Document['category']>('all');
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const canUpload = canCreate(user.role, 'emr');
  const canDeleteDoc = canDelete(user.role, 'emr');

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
      doc.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || doc.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getFileIcon = (fileType: string) => {
    switch (fileType) {
      case 'pdf': return FileText;
      case 'image': return ImageIcon;
      case 'doc': return File;
      default: return File;
    }
  };

  const getFileColor = (fileType: string) => {
    switch (fileType) {
      case 'pdf': return 'red';
      case 'image': return 'blue';
      case 'doc': return 'blue';
      default: return 'gray';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'lab-report': return 'bg-purple-100 text-purple-700';
      case 'radiology': return 'bg-blue-100 text-blue-700';
      case 'prescription': return 'bg-green-100 text-green-700';
      case 'consent-form': return 'bg-orange-100 text-orange-700';
      case 'discharge-summary': return 'bg-teal-100 text-teal-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleDelete = (docId: string) => {
    setDocuments(prev => prev.filter(d => d.id !== docId));
    toast.success('Document deleted successfully');
    if (selectedDocument?.id === docId) {
      setSelectedDocument(null);
    }
  };

  const stats = {
    total: documents.length,
    labReports: documents.filter(d => d.category === 'lab-report').length,
    radiology: documents.filter(d => d.category === 'radiology').length,
    prescriptions: documents.filter(d => d.category === 'prescription').length,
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
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Medical Document Management</h1>
            <p className="text-gray-600">Upload and manage patient medical documents</p>
          </div>
          {canUpload && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowUploadModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Upload className="w-4 h-4" />
              Upload Document
            </motion.button>
          )}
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
              <p className="text-sm text-gray-600 mb-1">Total Documents</p>
              <p className="text-3xl font-bold text-blue-600">{stats.total}</p>
            </div>
            <FileText className="w-10 h-10 text-blue-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Lab Reports</p>
              <p className="text-3xl font-bold text-purple-600">{stats.labReports}</p>
            </div>
            <FileText className="w-10 h-10 text-purple-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Radiology</p>
              <p className="text-3xl font-bold text-blue-600">{stats.radiology}</p>
            </div>
            <ImageIcon className="w-10 h-10 text-blue-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Prescriptions</p>
              <p className="text-3xl font-bold text-green-600">{stats.prescriptions}</p>
            </div>
            <FileText className="w-10 h-10 text-green-600 opacity-20" />
          </div>
        </motion.div>
      </div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search documents by name, tags, or description..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Categories</option>
              <option value="lab-report">Lab Reports</option>
              <option value="radiology">Radiology</option>
              <option value="prescription">Prescriptions</option>
              <option value="consent-form">Consent Forms</option>
              <option value="discharge-summary">Discharge Summaries</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Document List */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-sm border border-gray-200"
          >
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Documents ({filteredDocuments.length})</h2>
            </div>
            <div className="divide-y divide-gray-200 max-h-[700px] overflow-y-auto">
              {filteredDocuments.length === 0 ? (
                <div className="p-12 text-center text-gray-500">
                  <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>No documents found</p>
                </div>
              ) : (
                filteredDocuments.map((doc, index) => {
                  const Icon = getFileIcon(doc.fileType);
                  const color = getFileColor(doc.fileType);
                  return (
                    <motion.div
                      key={doc.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                      onClick={() => setSelectedDocument(doc)}
                      className={`p-6 cursor-pointer transition-all hover:bg-gray-50 ${
                        selectedDocument?.id === doc.id ? 'bg-blue-50 border-l-4 border-blue-500' : ''
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Icon className={`w-6 h-6 text-${color}-600`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-900 truncate">{doc.fileName}</h3>
                              <span className={`inline-block px-2 py-1 text-xs font-medium rounded mt-1 ${getCategoryColor(doc.category)}`}>
                                {doc.category.replace('-', ' ').toUpperCase()}
                              </span>
                            </div>
                          </div>
                          {doc.description && (
                            <p className="text-sm text-gray-600 mb-2 line-clamp-2">{doc.description}</p>
                          )}
                          <div className="flex flex-wrap gap-1 mb-2">
                            {doc.tags.map((tag, idx) => (
                              <span key={idx} className="px-2 py-0.5 text-xs bg-blue-100 text-blue-700 rounded">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {doc.uploadedBy}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {doc.uploadedAt}
                            </span>
                            <span>{doc.fileSize}</span>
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

        {/* Document Details */}
        <div className="lg:col-span-1">
          {selectedDocument ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Document Details</h2>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">File Name</p>
                  <p className="font-medium text-gray-900 break-words">{selectedDocument.fileName}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Category</p>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${getCategoryColor(selectedDocument.category)}`}>
                    {selectedDocument.category.replace('-', ' ').toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Department</p>
                  <p className="font-medium text-gray-900">{selectedDocument.department}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Uploaded By</p>
                  <p className="font-medium text-gray-900">{selectedDocument.uploadedBy}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Upload Date</p>
                  <p className="font-medium text-gray-900">{selectedDocument.uploadedAt}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">File Size</p>
                  <p className="font-medium text-gray-900">{selectedDocument.fileSize}</p>
                </div>
                {selectedDocument.visitId && (
                  <div>
                    <p className="text-sm text-gray-600">Visit ID</p>
                    <p className="font-medium text-gray-900">{selectedDocument.visitId}</p>
                  </div>
                )}
                {selectedDocument.description && (
                  <div>
                    <p className="text-sm text-gray-600">Description</p>
                    <p className="font-medium text-gray-900">{selectedDocument.description}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-600 mb-2">Tags</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedDocument.tags.map((tag, idx) => (
                      <span key={idx} className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 space-y-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toast.info('View document - Backend integration needed')}
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Eye className="w-4 h-4" />
                  View Document
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toast.success('Document downloaded')}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </motion.button>
                {canDeleteDoc && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleDelete(selectedDocument.id)}
                    className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </motion.button>
                )}
              </div>
            </motion.div>
          ) : (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center sticky top-6">
              <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-500">Select a document to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setShowUploadModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl p-6 max-w-2xl w-full"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Upload Medical Document</h2>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500">PDF, DOC, DOCX, JPG, PNG (Max 10MB)</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Select category</option>
                  <option>Lab Report</option>
                  <option>Radiology</option>
                  <option>Prescription</option>
                  <option>Consent Form</option>
                  <option>Discharge Summary</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  rows={3}
                  placeholder="Brief description of the document..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags (comma-separated)</label>
                <input
                  type="text"
                  placeholder="e.g., Lab, Blood Test, Routine"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end mt-6">
              <button
                onClick={() => setShowUploadModal(false)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  toast.success('Document uploaded successfully!');
                  setShowUploadModal(false);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Upload Document
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
