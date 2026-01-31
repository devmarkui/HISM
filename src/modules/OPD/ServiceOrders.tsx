import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, TestTube, Pill, Scan, Activity, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User } from '../../App';
import { canEdit } from '../../config/permissions';

interface ServiceOrdersProps {
  user: User;
}

interface ServiceOrder {
  id: string;
  patientName: string;
  patientId: string;
  serviceType: 'lab' | 'pharmacy' | 'radiology' | 'procedure';
  serviceName: string;
  orderedBy: string;
  orderedAt: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  priority: 'routine' | 'urgent' | 'stat';
  department: string;
  notes?: string;
  result?: string;
  completedAt?: string;
  completedBy?: string;
}

const mockOrders: ServiceOrder[] = [
  {
    id: 'ORD001',
    patientName: 'John Doe',
    patientId: 'P001',
    serviceType: 'lab',
    serviceName: 'Complete Blood Count (CBC)',
    orderedBy: 'Dr. Michael Chen',
    orderedAt: '2025-01-29 09:30',
    status: 'in-progress',
    priority: 'urgent',
    department: 'Cardiology',
  },
  {
    id: 'ORD002',
    patientName: 'Jane Smith',
    patientId: 'P002',
    serviceType: 'pharmacy',
    serviceName: 'Amoxicillin 500mg - 21 tablets',
    orderedBy: 'Dr. Sarah Wilson',
    orderedAt: '2025-01-29 10:15',
    status: 'completed',
    priority: 'routine',
    department: 'General Medicine',
    completedAt: '2025-01-29 10:45',
    completedBy: 'Pharmacy Staff',
  },
  {
    id: 'ORD003',
    patientName: 'Bob Johnson',
    patientId: 'P003',
    serviceType: 'radiology',
    serviceName: 'Chest X-Ray (PA View)',
    orderedBy: 'Dr. Michael Chen',
    orderedAt: '2025-01-29 11:00',
    status: 'pending',
    priority: 'routine',
    department: 'Cardiology',
  },
  {
    id: 'ORD004',
    patientName: 'Alice Brown',
    patientId: 'P004',
    serviceType: 'lab',
    serviceName: 'Lipid Profile',
    orderedBy: 'Dr. James Rodriguez',
    orderedAt: '2025-01-29 08:45',
    status: 'completed',
    priority: 'routine',
    department: 'Internal Medicine',
    result: 'Results attached - High cholesterol detected',
    completedAt: '2025-01-29 12:30',
    completedBy: 'Lab Technician',
  },
];

export default function ServiceOrders({ user }: ServiceOrdersProps) {
  const [orders, setOrders] = useState<ServiceOrder[]>(mockOrders);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'in-progress' | 'completed'>('all');
  const [filterType, setFilterType] = useState<'all' | 'lab' | 'pharmacy' | 'radiology' | 'procedure'>('all');

  const canExecute = canEdit(user.role, 'opd-consultation');

  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchesType = filterType === 'all' || order.serviceType === filterType;
    return matchesStatus && matchesType;
  });

  const getServiceIcon = (type: string) => {
    switch (type) {
      case 'lab': return TestTube;
      case 'pharmacy': return Pill;
      case 'radiology': return Scan;
      case 'procedure': return Activity;
      default: return FileText;
    }
  };

  const getServiceColor = (type: string) => {
    switch (type) {
      case 'lab': return 'blue';
      case 'pharmacy': return 'green';
      case 'radiology': return 'purple';
      case 'procedure': return 'orange';
      default: return 'gray';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'in-progress': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'completed': return 'bg-green-100 text-green-700 border-green-300';
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'stat': return 'bg-red-100 text-red-700';
      case 'urgent': return 'bg-orange-100 text-orange-700';
      default: return 'bg-blue-100 text-blue-700';
    }
  };

  const handleCompleteOrder = (orderId: string) => {
    setOrders(prev => prev.map(order =>
      order.id === orderId
        ? {
            ...order,
            status: 'completed',
            completedAt: new Date().toISOString(),
            completedBy: user.name,
          }
        : order
    ));
    toast.success('Service order completed');
  };

  const stats = {
    pending: orders.filter(o => o.status === 'pending').length,
    inProgress: orders.filter(o => o.status === 'in-progress').length,
    completed: orders.filter(o => o.status === 'completed').length,
    total: orders.length,
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Service Orders & Execution</h1>
        <p className="text-gray-600">Track and execute ordered services</p>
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
              <p className="text-sm text-gray-600 mb-1">Total Orders</p>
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
              <p className="text-sm text-gray-600 mb-1">Pending</p>
              <p className="text-3xl font-bold text-orange-600">{stats.pending}</p>
            </div>
            <Clock className="w-10 h-10 text-orange-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">In Progress</p>
              <p className="text-3xl font-bold text-blue-600">{stats.inProgress}</p>
            </div>
            <Activity className="w-10 h-10 text-blue-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Completed</p>
              <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
            </div>
            <CheckCircle2 className="w-10 h-10 text-green-600 opacity-20" />
          </div>
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700 mb-2 block">Filter by Status</label>
            <div className="flex gap-2">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilterStatus('pending')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'pending'
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Pending
              </button>
              <button
                onClick={() => setFilterStatus('in-progress')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'in-progress'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                In Progress
              </button>
              <button
                onClick={() => setFilterStatus('completed')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filterStatus === 'completed'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Completed
              </button>
            </div>
          </div>

          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700 mb-2 block">Filter by Service Type</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Services</option>
              <option value="lab">Laboratory</option>
              <option value="pharmacy">Pharmacy</option>
              <option value="radiology">Radiology</option>
              <option value="procedure">Procedures</option>
            </select>
          </div>
        </div>
      </motion.div>

      {/* Orders List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Service Orders ({filteredOrders.length})</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {filteredOrders.map((order, index) => {
            const Icon = getServiceIcon(order.serviceType);
            const color = getServiceColor(order.serviceType);
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 bg-${color}-100 rounded-lg flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 text-${color}-600`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{order.serviceName}</h3>
                      <p className="text-sm text-gray-600">{order.id}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded border ${getStatusColor(order.status)}`}>
                      {order.status.toUpperCase().replace('-', ' ')}
                    </span>
                    {order.priority !== 'routine' && (
                      <span className={`px-2 py-1 text-xs font-medium rounded ${getPriorityColor(order.priority)}`}>
                        {order.priority.toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-600">Patient</p>
                    <p className="text-sm font-medium text-gray-900">{order.patientName}</p>
                    <p className="text-xs text-gray-500">{order.patientId}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Ordered By</p>
                    <p className="text-sm font-medium text-gray-900">{order.orderedBy}</p>
                    <p className="text-xs text-gray-500">{order.orderedAt}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Department</p>
                    <p className="text-sm font-medium text-gray-900">{order.department}</p>
                  </div>
                  {order.completedAt && (
                    <div>
                      <p className="text-xs text-gray-600">Completed</p>
                      <p className="text-sm font-medium text-gray-900">{order.completedBy}</p>
                      <p className="text-xs text-gray-500">{order.completedAt}</p>
                    </div>
                  )}
                </div>

                {order.result && (
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg mb-3">
                    <p className="text-xs font-medium text-green-700 mb-1">Result</p>
                    <p className="text-sm text-green-900">{order.result}</p>
                  </div>
                )}

                {canExecute && order.status !== 'completed' && order.status !== 'cancelled' && (
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleCompleteOrder(order.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Mark Complete
                    </motion.button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
