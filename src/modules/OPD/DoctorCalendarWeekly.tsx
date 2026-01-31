import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Calendar, Clock, X, Check } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';

interface DoctorCalendarWeeklyProps {
  user: UserType;
}

interface WeekSession {
  day: string;
  date: string;
  sessions: Session[];
}

interface Session {
  id: string;
  startTime: string;
  endTime: string;
  type: 'opd' | 'surgery' | 'rounds' | 'blocked';
  maxPatients?: number;
  bookedPatients?: number;
  location?: string;
  status: 'available' | 'full' | 'blocked';
}

const mockWeekData: WeekSession[] = [
  {
    day: 'Monday',
    date: '2025-01-27',
    sessions: [
      { id: 'MON-1', startTime: '09:00', endTime: '13:00', type: 'opd', maxPatients: 16, bookedPatients: 12, location: 'OPD-1', status: 'available' },
      { id: 'MON-2', startTime: '14:00', endTime: '17:00', type: 'opd', maxPatients: 12, bookedPatients: 12, location: 'OPD-1', status: 'full' },
    ],
  },
  {
    day: 'Tuesday',
    date: '2025-01-28',
    sessions: [
      { id: 'TUE-1', startTime: '09:00', endTime: '12:00', type: 'opd', maxPatients: 12, bookedPatients: 8, location: 'OPD-1', status: 'available' },
      { id: 'TUE-2', startTime: '14:00', endTime: '18:00', type: 'surgery', location: 'OT-2', status: 'blocked' },
    ],
  },
  {
    day: 'Wednesday',
    date: '2025-01-29',
    sessions: [
      { id: 'WED-1', startTime: '09:00', endTime: '13:00', type: 'opd', maxPatients: 16, bookedPatients: 15, location: 'OPD-1', status: 'available' },
      { id: 'WED-2', startTime: '14:00', endTime: '17:00', type: 'opd', maxPatients: 12, bookedPatients: 6, location: 'OPD-1', status: 'available' },
    ],
  },
  {
    day: 'Thursday',
    date: '2025-01-30',
    sessions: [
      { id: 'THU-1', startTime: '09:00', endTime: '12:00', type: 'rounds', location: 'Ward-A', status: 'blocked' },
      { id: 'THU-2', startTime: '14:00', endTime: '18:00', type: 'opd', maxPatients: 16, bookedPatients: 10, location: 'OPD-1', status: 'available' },
    ],
  },
  {
    day: 'Friday',
    date: '2025-01-31',
    sessions: [
      { id: 'FRI-1', startTime: '09:00', endTime: '13:00', type: 'opd', maxPatients: 16, bookedPatients: 14, location: 'OPD-1', status: 'available' },
      { id: 'FRI-2', startTime: '14:00', endTime: '16:00', type: 'opd', maxPatients: 8, bookedPatients: 8, location: 'OPD-1', status: 'full' },
    ],
  },
  {
    day: 'Saturday',
    date: '2025-02-01',
    sessions: [
      { id: 'SAT-1', startTime: '09:00', endTime: '12:00', type: 'opd', maxPatients: 12, bookedPatients: 5, location: 'OPD-1', status: 'available' },
    ],
  },
  {
    day: 'Sunday',
    date: '2025-02-02',
    sessions: [
      { id: 'SUN-1', startTime: '09:00', endTime: '18:00', type: 'blocked', status: 'blocked' },
    ],
  },
];

export default function DoctorCalendarWeekly({ user }: DoctorCalendarWeeklyProps) {
  const [weekData, setWeekData] = useState<WeekSession[]>(mockWeekData);
  const [currentWeekStart, setCurrentWeekStart] = useState(new Date('2025-01-27'));

  const changeWeek = (direction: number) => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() + (direction * 7));
    setCurrentWeekStart(newDate);
    toast.info(`${direction > 0 ? 'Next' : 'Previous'} week loaded`);
  };

  const getSessionColor = (session: Session) => {
    if (session.status === 'blocked') return 'bg-gray-200 border-gray-400 text-gray-600';
    if (session.status === 'full') return 'bg-red-100 border-red-400 text-red-700';
    
    switch (session.type) {
      case 'opd': return 'bg-blue-50 border-blue-400 text-blue-700';
      case 'surgery': return 'bg-purple-50 border-purple-400 text-purple-700';
      case 'rounds': return 'bg-green-50 border-green-400 text-green-700';
      default: return 'bg-gray-100 border-gray-300 text-gray-600';
    }
  };

  const getSessionIcon = (type: string) => {
    switch (type) {
      case 'opd': return <Calendar className="w-4 h-4" />;
      case 'surgery': return <X className="w-4 h-4" />;
      case 'rounds': return <Check className="w-4 h-4" />;
      case 'blocked': return <X className="w-4 h-4" />;
      default: return <Calendar className="w-4 h-4" />;
    }
  };

  const getWeekRange = () => {
    const endDate = new Date(currentWeekStart);
    endDate.setDate(endDate.getDate() + 6);
    return `${currentWeekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  const calculateStats = () => {
    let totalSessions = 0;
    let opdSessions = 0;
    let totalCapacity = 0;
    let totalBooked = 0;

    weekData.forEach(day => {
      day.sessions.forEach(session => {
        totalSessions++;
        if (session.type === 'opd') {
          opdSessions++;
          totalCapacity += session.maxPatients || 0;
          totalBooked += session.bookedPatients || 0;
        }
      });
    });

    return {
      totalSessions,
      opdSessions,
      utilizationRate: totalCapacity > 0 ? Math.round((totalBooked / totalCapacity) * 100) : 0,
      availableSlots: totalCapacity - totalBooked,
    };
  };

  const stats = calculateStats();

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Weekly Schedule</h1>
            <p className="text-gray-600">Doctor availability and OPD sessions</p>
          </div>
        </div>

        {/* Week Navigation */}
        <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => changeWeek(-1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </motion.button>

          <div className="text-center">
            <motion.h2
              key={currentWeekStart.toISOString()}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xl font-semibold text-gray-900"
            >
              {getWeekRange()}
            </motion.h2>
            <p className="text-sm text-gray-600 mt-1">
              {stats.opdSessions} OPD sessions • {stats.totalSessions} total sessions
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => changeWeek(1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </motion.button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Total Sessions</p>
          <p className="text-2xl font-bold text-blue-600">{stats.totalSessions}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">OPD Sessions</p>
          <p className="text-2xl font-bold text-green-600">{stats.opdSessions}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Utilization</p>
          <p className="text-2xl font-bold text-purple-600">{stats.utilizationRate}%</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
        >
          <p className="text-sm text-gray-600 mb-1">Available Slots</p>
          <p className="text-2xl font-bold text-orange-600">{stats.availableSlots}</p>
        </motion.div>
      </div>

      {/* Weekly Calendar Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
      >
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">Session Overview</h3>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span className="text-gray-600">OPD</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-500 rounded"></div>
                <span className="text-gray-600">Surgery</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-gray-600">Rounds</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-gray-400 rounded"></div>
                <span className="text-gray-600">Blocked</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-7 divide-x divide-gray-200">
          {weekData.map((dayData, dayIndex) => {
            const isToday = dayData.date === '2025-01-29'; // Mock today
            
            return (
              <motion.div
                key={dayData.day}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: dayIndex * 0.05 }}
                className={`min-h-[400px] ${isToday ? 'bg-blue-50' : ''}`}
              >
                {/* Day Header */}
                <div className={`p-4 border-b border-gray-200 ${
                  isToday ? 'bg-blue-100' : 'bg-gray-50'
                }`}>
                  <div className="text-center">
                    <p className={`text-sm font-medium ${
                      isToday ? 'text-blue-700' : 'text-gray-600'
                    }`}>
                      {dayData.day}
                    </p>
                    <p className={`text-lg font-bold mt-1 ${
                      isToday ? 'text-blue-900' : 'text-gray-900'
                    }`}>
                      {new Date(dayData.date).getDate()}
                    </p>
                    {isToday && (
                      <motion.span
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="inline-block px-2 py-0.5 bg-blue-600 text-white text-xs rounded-full mt-1"
                      >
                        Today
                      </motion.span>
                    )}
                  </div>
                </div>

                {/* Sessions */}
                <div className="p-3 space-y-3">
                  {dayData.sessions.map((session, sessionIndex) => (
                    <motion.div
                      key={session.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: dayIndex * 0.05 + sessionIndex * 0.1 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${getSessionColor(session)}`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {getSessionIcon(session.type)}
                        <span className="text-xs font-semibold uppercase">
                          {session.type}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-1 text-xs mb-2">
                        <Clock className="w-3 h-3" />
                        <span>{session.startTime} - {session.endTime}</span>
                      </div>

                      {session.location && (
                        <p className="text-xs mb-2">{session.location}</p>
                      )}

                      {session.type === 'opd' && session.maxPatients && (
                        <>
                          <div className="bg-white bg-opacity-50 rounded p-2">
                            <div className="flex justify-between text-xs mb-1">
                              <span>{session.bookedPatients}/{session.maxPatients}</span>
                              <span>{Math.round((session.bookedPatients! / session.maxPatients) * 100)}%</span>
                            </div>
                            <div className="w-full bg-white rounded-full h-1.5">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(session.bookedPatients! / session.maxPatients) * 100}%` }}
                                transition={{ delay: 0.5, duration: 0.5 }}
                                className={`h-1.5 rounded-full ${
                                  session.status === 'full' ? 'bg-red-500' : 'bg-green-500'
                                }`}
                              />
                            </div>
                          </div>
                          {session.status === 'full' && (
                            <motion.p
                              animate={{ opacity: [0.5, 1, 0.5] }}
                              transition={{ repeat: Infinity, duration: 2 }}
                              className="text-xs text-red-700 font-semibold mt-2"
                            >
                              FULL
                            </motion.p>
                          )}
                        </>
                      )}

                      {session.type === 'blocked' && (
                        <p className="text-xs font-semibold mt-2">OFF DAY</p>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 grid grid-cols-3 gap-4"
      >
        <button
          onClick={() => toast.info('Session management - Backend integration needed')}
          className="p-4 bg-white border-2 border-blue-300 rounded-lg hover:bg-blue-50 transition-colors text-left"
        >
          <p className="font-semibold text-blue-700 mb-1">Manage Sessions</p>
          <p className="text-xs text-blue-600">Create, edit, or delete OPD sessions</p>
        </button>
        <button
          onClick={() => toast.info('Block time - Backend integration needed')}
          className="p-4 bg-white border-2 border-orange-300 rounded-lg hover:bg-orange-50 transition-colors text-left"
        >
          <p className="font-semibold text-orange-700 mb-1">Block Time</p>
          <p className="text-xs text-orange-600">Mark unavailable slots for leave</p>
        </button>
        <button
          onClick={() => toast.info('View appointments - Backend integration needed')}
          className="p-4 bg-white border-2 border-green-300 rounded-lg hover:bg-green-50 transition-colors text-left"
        >
          <p className="font-semibold text-green-700 mb-1">View Appointments</p>
          <p className="text-xs text-green-600">See all scheduled patients</p>
        </button>
      </motion.div>
    </div>
  );
}
