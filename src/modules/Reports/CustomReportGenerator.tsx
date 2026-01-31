import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Calendar, Filter, CheckSquare, Square, Play, Save } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';

interface CustomReportGeneratorProps {
  user: User;
}

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  fields: string[];
}

const mockTemplates: ReportTemplate[] = [
  {
    id: 'financial-summary',
    name: 'Financial Summary Report',
    description: 'Comprehensive revenue, expenses, and profitability analysis',
    category: 'Financial',
    fields: ['Revenue by Department', 'Expenses Breakdown', 'Profit Margins', 'Payment Methods', 'Outstanding Invoices'],
  },
  {
    id: 'patient-demographics',
    name: 'Patient Demographics Report',
    description: 'Age, gender, and geographic distribution of patients',
    category: 'Patient',
    fields: ['Age Distribution', 'Gender Split', 'Location Analysis', 'Insurance Types', 'Visit Frequency'],
  },
  {
    id: 'department-performance',
    name: 'Department Performance Report',
    description: 'Department-wise metrics, utilization, and efficiency',
    category: 'Operational',
    fields: ['Patient Volume', 'Revenue by Department', 'Staff Utilization', 'Wait Times', 'Satisfaction Scores'],
  },
  {
    id: 'lab-analytics',
    name: 'Laboratory Analytics Report',
    description: 'Test volumes, turnaround times, and quality metrics',
    category: 'Laboratory',
    fields: ['Test Volume', 'Turnaround Time', 'Sample Collection Stats', 'Most Requested Tests', 'Quality Metrics'],
  },
  {
    id: 'pharmacy-inventory',
    name: 'Pharmacy Inventory Report',
    description: 'Stock levels, expiry tracking, and sales analysis',
    category: 'Pharmacy',
    fields: ['Stock Levels', 'Expiring Items', 'Sales by Drug', 'Low Stock Alerts', 'Reorder Recommendations'],
  },
  {
    id: 'billing-analysis',
    name: 'Billing Analysis Report',
    description: 'Invoice status, collection efficiency, and outstanding payments',
    category: 'Billing',
    fields: ['Total Invoiced', 'Collected Amount', 'Pending Payments', 'Payment Methods', 'Collection Rate'],
  },
];

const reportFields = {
  'Patient Data': ['Patient Demographics', 'Visit History', 'Diagnosis Trends', 'Medication History', 'Allergies'],
  'Financial Data': ['Revenue Breakdown', 'Expenses Analysis', 'Payment Methods', 'Outstanding Balances', 'Profit Margins'],
  'Operational Data': ['Department Performance', 'Staff Utilization', 'Wait Times', 'Bed Occupancy', 'Equipment Usage'],
  'Clinical Data': ['Consultation Notes', 'Lab Results', 'Radiology Reports', 'Procedures Performed', 'Prescriptions'],
  'Quality Metrics': ['Patient Satisfaction', 'Service Quality', 'Outcome Measures', 'Adverse Events', 'Readmission Rates'],
};

export default function CustomReportGenerator({ user }: CustomReportGeneratorProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [reportName, setReportName] = useState('');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [selectedFields, setSelectedFields] = useState<Set<string>>(new Set());
  const [reportFormat, setReportFormat] = useState<'pdf' | 'excel' | 'csv'>('pdf');
  const [schedule, setSchedule] = useState<'once' | 'daily' | 'weekly' | 'monthly'>('once');

  const handleToggleField = (field: string) => {
    const newSelected = new Set(selectedFields);
    if (newSelected.has(field)) {
      newSelected.delete(field);
    } else {
      newSelected.add(field);
    }
    setSelectedFields(newSelected);
  };

  const handleSelectTemplate = (templateId: string) => {
    setSelectedTemplate(templateId);
    const template = mockTemplates.find(t => t.id === templateId);
    if (template) {
      setReportName(template.name);
      setSelectedFields(new Set(template.fields));
    }
  };

  const handleGenerateReport = () => {
    if (!reportName) {
      toast.error('Please enter a report name');
      return;
    }
    if (selectedFields.size === 0) {
      toast.error('Please select at least one field');
      return;
    }
    if (!dateRange.from || !dateRange.to) {
      toast.error('Please select date range');
      return;
    }

    toast.success('Generating report... This may take a moment');
    
    setTimeout(() => {
      toast.success(`${reportName} generated successfully!`);
    }, 2000);
  };

  const handleSaveTemplate = () => {
    if (!reportName) {
      toast.error('Please enter a template name');
      return;
    }
    toast.success('Template saved successfully!');
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Custom Report Generator</h1>
        <p className="text-gray-600">Create custom reports with specific data fields and filters</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Templates Sidebar */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Report Templates</h2>
            <div className="space-y-2">
              {mockTemplates.map((template, index) => (
                <motion.button
                  key={template.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleSelectTemplate(template.id)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    selectedTemplate === template.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <FileText className={`w-5 h-5 flex-shrink-0 ${
                      selectedTemplate === template.id ? 'text-blue-600' : 'text-gray-400'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className={`font-medium mb-1 ${
                        selectedTemplate === template.id ? 'text-blue-900' : 'text-gray-900'
                      }`}>
                        {template.name}
                      </p>
                      <p className="text-xs text-gray-600 mb-2">{template.description}</p>
                      <span className={`inline-block px-2 py-0.5 text-xs rounded ${
                        selectedTemplate === template.id
                          ? 'bg-blue-200 text-blue-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {template.category}
                      </span>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Report Configuration */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Report Configuration</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Report Name</label>
                <input
                  type="text"
                  value={reportName}
                  onChange={(e) => setReportName(e.target.value)}
                  placeholder="Enter report name..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">From Date</label>
                  <input
                    type="date"
                    value={dateRange.from}
                    onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">To Date</label>
                  <input
                    type="date"
                    value={dateRange.to}
                    onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
                  <select
                    value={reportFormat}
                    onChange={(e) => setReportFormat(e.target.value as any)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="pdf">PDF</option>
                    <option value="excel">Excel (XLSX)</option>
                    <option value="csv">CSV</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Schedule</label>
                  <select
                    value={schedule}
                    onChange={(e) => setSchedule(e.target.value as any)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="once">Generate Once</option>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Data Fields */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Select Data Fields</h2>
              <span className="text-sm text-gray-600">
                {selectedFields.size} fields selected
              </span>
            </div>

            <div className="space-y-4">
              {Object.entries(reportFields).map(([category, fields], categoryIndex) => (
                <div key={category}>
                  <h3 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                    <Filter className="w-4 h-4 text-blue-600" />
                    {category}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-6">
                    {fields.map((field, fieldIndex) => (
                      <motion.button
                        key={field}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (categoryIndex * 0.05) + (fieldIndex * 0.02) }}
                        onClick={() => handleToggleField(field)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg border-2 transition-all text-left ${
                          selectedFields.has(field)
                            ? 'border-blue-500 bg-blue-50 text-blue-900'
                            : 'border-gray-200 hover:border-gray-300 bg-white text-gray-700'
                        }`}
                      >
                        {selectedFields.has(field) ? (
                          <CheckSquare className="w-4 h-4 text-blue-600 flex-shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        )}
                        <span className="text-sm">{field}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGenerateReport}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <Play className="w-5 h-5" />
                Generate Report
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSaveTemplate}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                <Save className="w-5 h-5" />
                Save Template
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                <Download className="w-5 h-5" />
                Schedule
              </motion.button>
            </div>
          </motion.div>

          {/* Preview Info */}
          {selectedFields.size > 0 && dateRange.from && dateRange.to && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200"
            >
              <h3 className="font-semibold text-blue-900 mb-3">Report Preview</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-blue-600 mb-1">Report Name</p>
                  <p className="font-medium text-blue-900">{reportName || 'Untitled Report'}</p>
                </div>
                <div>
                  <p className="text-blue-600 mb-1">Date Range</p>
                  <p className="font-medium text-blue-900">{dateRange.from} to {dateRange.to}</p>
                </div>
                <div>
                  <p className="text-blue-600 mb-1">Format</p>
                  <p className="font-medium text-blue-900 uppercase">{reportFormat}</p>
                </div>
                <div>
                  <p className="text-blue-600 mb-1">Data Fields</p>
                  <p className="font-medium text-blue-900">{selectedFields.size} selected</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
