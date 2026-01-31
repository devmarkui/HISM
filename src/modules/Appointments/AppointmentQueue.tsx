import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Users, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../../App';
import { canCreate } from '../../config/permissions';

interface AppointmentQueueProps {
  user: User;
}

export default function AppointmentQueue({ user }: AppointmentQueueProps) {
  const navigate = useNavigate();
  const canCreateAppointment = canCreate(user.role, 'appointments');

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Appointments & Queue</h1>
            <p className="text-gray-600">Manage appointments and patient queue</p>
          </div>
          {canCreateAppointment && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              New Appointment
            </motion.button>
          )}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <Calendar className="w-12 h-12 text-blue-600 mb-4" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">42</div>
          <div className="text-sm text-gray-600">Today's Appointments</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <Clock className="w-12 h-12 text-orange-600 mb-4" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">15</div>
          <div className="text-sm text-gray-600">In Queue</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <Users className="w-12 h-12 text-green-600 mb-4" />
          <div className="text-3xl font-semibold text-gray-900 mb-1">27</div>
          <div className="text-sm text-gray-600">Completed</div>
        </motion.div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Quick Access</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            onClick={() => navigate('/appointments/queue')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-6 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-left"
          >
            <Clock className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-semibold text-gray-900 mb-1">Queue Management</h3>
            <p className="text-sm text-gray-600">View and manage patient queue</p>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="p-6 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-left"
          >
            <Calendar className="w-8 h-8 text-green-600 mb-2" />
            <h3 className="font-semibold text-gray-900 mb-1">Appointment Calendar</h3>
            <p className="text-sm text-gray-600">Schedule and view appointments</p>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
