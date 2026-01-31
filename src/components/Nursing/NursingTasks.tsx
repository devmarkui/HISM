import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, AlertCircle, CheckCircle2, User, Pill, Activity, ThermometerSun } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Task {
  id: string;
  patientName: string;
  patientId: string;
  room: string;
  taskType: 'medication' | 'vitals' | 'procedure' | 'monitoring';
  description: string;
  time: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in-progress' | 'completed';
}

const mockTasks: Task[] = [
  { id: '1', patientName: 'John Doe', patientId: 'P001', room: '201', taskType: 'medication', description: 'Administer IV antibiotics', time: '09:00 AM', priority: 'high', status: 'pending' },
  { id: '2', patientName: 'Jane Smith', patientId: 'P002', room: '205', taskType: 'vitals', description: 'Check vital signs', time: '09:30 AM', priority: 'medium', status: 'pending' },
  { id: '3', patientName: 'Bob Johnson', patientId: 'P003', room: '310', taskType: 'procedure', description: 'Wound dressing change', time: '10:00 AM', priority: 'critical', status: 'in-progress' },
  { id: '4', patientName: 'Alice Brown', patientId: 'P004', room: '112', taskType: 'monitoring', description: 'Post-op monitoring', time: '10:30 AM', priority: 'high', status: 'pending' },
  { id: '5', patientName: 'Charlie Wilson', patientId: 'P005', room: '208', taskType: 'medication', description: 'Pain medication', time: '11:00 AM', priority: 'medium', status: 'completed' },
];

export default function NursingTasks() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks);

  const updateTaskStatus = (taskId: string, status: Task['status']) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId ? { ...task, status } : task
    ));
    
    if (status === 'completed') {
      toast.success('Task marked as completed');
    } else if (status === 'in-progress') {
      toast.info('Task started');
    }
  };

  const getTaskIcon = (type: Task['taskType']) => {
    switch (type) {
      case 'medication': return Pill;
      case 'vitals': return Activity;
      case 'procedure': return ThermometerSun;
      case 'monitoring': return Clock;
    }
  };

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'low': return 'text-gray-600 bg-gray-100 border-gray-200';
      case 'medium': return 'text-blue-600 bg-blue-100 border-blue-200';
      case 'high': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'critical': return 'text-red-600 bg-red-100 border-red-200';
    }
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'pending': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'in-progress': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'completed': return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  const stats = {
    pending: tasks.filter(t => t.status === 'pending').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    completed: tasks.filter(t => t.status === 'completed').length,
    critical: tasks.filter(t => t.priority === 'critical').length,
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Nursing Tasks</h1>
        <p className="text-gray-600">Manage your daily patient care tasks</p>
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
              <Activity className="w-6 h-6 text-blue-600" />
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
              <p className="text-sm text-gray-600 mb-1">Critical</p>
              <p className="text-3xl font-semibold text-red-600">{stats.critical}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Task List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200"
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Today's Tasks</h2>
        </div>

        <div className="divide-y divide-gray-200">
          {tasks.map((task, index) => {
            const TaskIcon = getTaskIcon(task.taskType);

            return (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className={`
                    w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0
                    ${getPriorityColor(task.priority)}
                  `}>
                    <TaskIcon className="w-7 h-7" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900 text-lg">{task.description}</h3>
                          <span className={`
                            px-2 py-0.5 text-xs font-medium rounded-full border
                            ${getPriorityColor(task.priority)}
                          `}>
                            {task.priority}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {task.patientName}
                          </span>
                          <span>Room {task.room}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {task.time}
                          </span>
                        </div>
                      </div>

                      <span className={`
                        px-3 py-1 text-xs font-medium rounded-full border whitespace-nowrap
                        ${getStatusColor(task.status)}
                      `}>
                        {task.status.replace('-', ' ')}
                      </span>
                    </div>

                    {task.status !== 'completed' && (
                      <div className="flex items-center gap-2 mt-4">
                        {task.status === 'pending' && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateTaskStatus(task.id, 'in-progress')}
                            className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors font-medium"
                          >
                            Start Task
                          </motion.button>
                        )}
                        {task.status === 'in-progress' && (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => updateTaskStatus(task.id, 'completed')}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Mark Complete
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
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
