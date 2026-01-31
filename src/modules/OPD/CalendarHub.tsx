import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, CalendarDays, Users, Settings, LayoutGrid } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { User as UserType } from '../../App';
import { hasModuleAccess } from '../../config/permissions';

interface CalendarHubProps {
  user: UserType;
}

export default function CalendarHub({ user }: CalendarHubProps) {
  const navigate = useNavigate();

  const calendarViews = [
    {
      id: 'daily',
      title: 'Daily Calendar',
      description: 'Time-slot based appointment scheduling with real-time status',
      icon: Calendar,
      color: 'blue',
      path: '/opd/calendar/daily',
      features: ['15-min slots', 'Live status', 'Walk-ins', 'Quick actions'],
    },
    {
      id: 'weekly',
      title: 'Weekly Schedule',
      description: 'Doctor availability and OPD sessions overview',
      icon: CalendarDays,
      color: 'green',
      path: '/opd/calendar/weekly',
      features: ['Session view', 'Utilization %', 'Block time', 'Multi-day'],
    },
    {
      id: 'department',
      title: 'Department Calendar',
      description: 'Multi-doctor parallel operations dashboard',
      icon: Users,
      color: 'purple',
      path: '/opd/calendar/department',
      features: ['Multi-doctor', 'Real-time', 'Comparison', 'Department stats'],
    },
    {
      id: 'sessions',
      title: 'Session Management',
      description: 'Configure OPD sessions and doctor availability',
      icon: Settings,
      color: 'orange',
      path: '/opd/calendar/sessions',
      features: ['Create sessions', 'Slot config', 'Break times', 'Recurring'],
    },
  ];

  const stats = [
    { label: 'Today\'s Appointments', value: '42', change: '+8%', color: 'blue' },
    { label: 'Active Doctors', value: '12', change: '+2', color: 'green' },
    { label: 'Avg Utilization', value: '87%', change: '+5%', color: 'purple' },
    { label: 'Walk-ins Today', value: '15', change: '+3', color: 'orange' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <LayoutGrid className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">OPD Calendar System</h1>
            <p className="text-gray-600">Appointment scheduling and doctor availability management</p>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 rounded-xl p-6 text-white shadow-lg`}
          >
            <p className="text-sm opacity-90 mb-1">{stat.label}</p>
            <div className="flex items-end justify-between">
              <p className="text-3xl font-bold">{stat.value}</p>
              <span className="text-sm bg-white bg-opacity-20 px-2 py-1 rounded">
                {stat.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Calendar Views Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {calendarViews.map((view, index) => {
          const Icon = view.icon;
          return (
            <motion.div
              key={view.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              onClick={() => navigate(view.path)}
              className="bg-white rounded-xl p-6 shadow-sm border-2 border-gray-200 hover:border-blue-400 cursor-pointer transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 bg-${view.color}-100 rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-7 h-7 text-${view.color}-600`} />
                </div>
                <motion.div
                  whileHover={{ x: 3 }}
                  className={`text-${view.color}-600`}
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.div>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-2">{view.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{view.description}</p>

              <div className="flex flex-wrap gap-2">
                {view.features.map((feature, idx) => (
                  <span
                    key={idx}
                    className={`px-2 py-1 text-xs font-medium bg-${view.color}-50 text-${view.color}-700 rounded`}
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200"
      >
        <h3 className="font-semibold text-gray-900 mb-4">Getting Started</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center font-bold flex-shrink-0">
              1
            </div>
            <div>
              <p className="font-medium text-gray-900">Configure Sessions</p>
              <p className="text-sm text-gray-600">Set up OPD sessions in Session Management</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-purple-500 text-white rounded-lg flex items-center justify-center font-bold flex-shrink-0">
              2
            </div>
            <div>
              <p className="font-medium text-gray-900">Book Appointments</p>
              <p className="text-sm text-gray-600">Use Daily Calendar for scheduling patients</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-green-500 text-white rounded-lg flex items-center justify-center font-bold flex-shrink-0">
              3
            </div>
            <div>
              <p className="font-medium text-gray-900">Monitor Operations</p>
              <p className="text-sm text-gray-600">Track performance in Department Calendar</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Features Highlight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 bg-white rounded-xl p-6 shadow-sm border border-gray-200"
      >
        <h3 className="font-semibold text-gray-900 mb-4">Calendar System Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Flexible Scheduling</h4>
            <p className="text-sm text-blue-700">5/10/15/20/30 minute time slots</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">Real-Time Status</h4>
            <p className="text-sm text-green-700">Live appointment tracking & updates</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <h4 className="font-medium text-purple-900 mb-2">Multi-Doctor View</h4>
            <p className="text-sm text-purple-700">Parallel session management</p>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg">
            <h4 className="font-medium text-orange-900 mb-2">Walk-in Support</h4>
            <p className="text-sm text-orange-700">Handle scheduled & walk-in patients</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
