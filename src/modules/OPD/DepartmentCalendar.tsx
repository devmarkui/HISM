import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Users, Calendar, Clock, TrendingUp } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';

interface DepartmentCalendarProps {
  user: UserType;
}

interface DoctorSchedule {
  doctorId: string;
  doctorName: string;
  specialty: string;
  avatar?: string;
  sessions: DailySession[];
  stats: {
    todayPatients: number;
    avgWaitTime: number;
    utilization: number;
  };
}

interface DailySession {
  id: string;
  startTime: string;
  endTime: string;
  bookedPatients: number;
  maxPatients: number;
  status: 'active' | 'upcoming' | 'completed' | 'blocked';
  location: string;
}

const mockDoctorSchedules: DoctorSchedule[] = [
  {
    doctorId: 'DOC001',
    doctorName: 'Dr. Michael Chen',
    specialty: 'Cardiology',
    sessions: [
      { id: 'S1', startTime: '09:00', endTime: '13:00', bookedPatients: 12, maxPatients: 16, status: 'active', location: 'OPD-1' },
      { id: 'S2', startTime: '14:00', endTime: '17:00', bookedPatients: 10, maxPatients: 12, status: 'upcoming', location: 'OPD-1' },
    ],
    stats: { todayPatients: 22, avgWaitTime: 25, utilization: 88 },
  },
  {
    doctorId: 'DOC002',
    doctorName: 'Dr. Sarah Wilson',
    specialty: 'General Medicine',
    sessions: [
      { id: 'S3', startTime: '09:00', endTime: '12:00', bookedPatients: 15, maxPatients: 15, status: 'active', location: 'OPD-2' },
      { id: 'S4', startTime: '14:00', endTime: '18:00', bookedPatients: 14, maxPatients: 16, status: 'upcoming', location: 'OPD-2' },
    ],
    stats: { todayPatients: 29, avgWaitTime: 30, utilization: 93 },
  },
  {
    doctorId: 'DOC003',
    doctorName: 'Dr. James Rodriguez',
    specialty: 'Orthopedics',
    sessions: [
      { id: 'S5', startTime: '10:00', endTime: '13:00', bookedPatients: 8, maxPatients: 12, status: 'active', location: 'OPD-3' },
      { id: 'S6', startTime: '15:00', endTime: '18:00', bookedPatients: 9, maxPatients: 12, status: 'upcoming', location: 'OPD-3' },
    ],
    stats: { todayPatients: 17, avgWaitTime: 20, utilization: 71 },
  },
  {
    doctorId: 'DOC004',
    doctorName: 'Dr. Emily Thompson',
    specialty: 'Pediatrics',
    sessions: [
      { id: 'S7', startTime: '09:00', endTime: '12:00', bookedPatients: 10, maxPatients: 12, status: 'active', location: 'OPD-4' },
      { id: 'S8', startTime: '14:00', endTime: '16:00', bookedPatients: 6, maxPatients: 8, status: 'upcoming', location: 'OPD-4' },
    ],
    stats: { todayPatients: 16, avgWaitTime: 22, utilization: 80 },
  },
  {
    doctorId: 'DOC005',
    doctorName: 'Dr. David Lee',
    specialty: 'Dermatology',
    sessions: [
      { id: 'S9', startTime: '10:00', endTime: '13:00', bookedPatients: 0, maxPatients: 0, status: 'blocked', location: 'N/A' },
    ],
    stats: { todayPatients: 0, avgWaitTime: 0, utilization: 0 },
  },
];

export default function DepartmentCalendar({ user }: DepartmentCalendarProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [doctorSchedules] = useState<DoctorSchedule[]>(mockDoctorSchedules);
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorSchedule | null>(null);
  const [currentTime] = useState('10:30'); // Mock current time

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const changeDate = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + days);
    setSelectedDate(newDate);
  };

  const getSessionColor = (session: DailySession) => {
    if (session.status === 'blocked') return 'bg-gray-200 border-gray-400';
    if (session.status === 'completed') return 'bg-green-100 border-green-400';
    if (session.status === 'active') return 'bg-blue-100 border-blue-500';
    
    const utilization = (session.bookedPatients / session.maxPatients) * 100;
    if (utilization === 100) return 'bg-red-100 border-red-400';
    if (utilization >= 75) return 'bg-orange-100 border-orange-400';
    return 'bg-blue-50 border-blue-300';
  };

  const calculateDepartmentStats = () => {
    const totalPatients = doctorSchedules.reduce((sum, doc) => sum + doc.stats.todayPatients, 0);
    const avgWaitTime = Math.round(
      doctorSchedules.reduce((sum, doc) => sum + doc.stats.avgWaitTime, 0) / doctorSchedules.length
    );
    const avgUtilization = Math.round(
      doctorSchedules.reduce((sum, doc) => sum + doc.stats.utilization, 0) / doctorSchedules.length
    );
    const activeDoctors = doctorSchedules.filter(doc => 
      doc.sessions.some(s => s.status === 'active')
    ).length;

    return { totalPatients, avgWaitTime, avgUtilization, activeDoctors };
  };

  const deptStats = calculateDepartmentStats();

  const timeSlots = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

  const isTimeInSession = (time: string, session: DailySession) => {
    const [timeHour, timeMin] = time.split(':').map(Number);
    const [startHour, startMin] = session.startTime.split(':').map(Number);
    const [endHour, endMin] = session.endTime.split(':').map(Number);
    
    const timeMinutes = timeHour * 60 + timeMin;
    const startMinutes = startHour * 60 + startMin;
    const endMinutes = endHour * 60 + endMin;
    
    return timeMinutes >= startMinutes && timeMinutes < endMinutes;
  };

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
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Department Calendar</h1>
            <p className="text-gray-600">Multi-doctor view - OPD operations overview</p>
          </div>
        </div>

        {/* Date Navigation */}
        <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => changeDate(-1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </motion.button>

          <div className="text-center">
            <motion.h2 
              key={selectedDate.toISOString()}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xl font-semibold text-gray-900"
            >
              {formatDate(selectedDate)}
            </motion.h2>
            <p className="text-sm text-gray-600 mt-1">
              {deptStats.activeDoctors} doctors active • {deptStats.totalPatients} patients today
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => changeDate(1)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </motion.button>
        </div>
      </motion.div>

      {/* Department Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 shadow-lg text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 opacity-80" />
            <TrendingUp className="w-5 h-5" />
          </div>
          <p className="text-sm opacity-90 mb-1">Total Patients</p>
          <p className="text-3xl font-bold">{deptStats.totalPatients}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 shadow-lg text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 opacity-80" />
            <span className="text-sm font-medium bg-white bg-opacity-20 px-2 py-1 rounded">Active</span>
          </div>
          <p className="text-sm opacity-90 mb-1">Doctors On Duty</p>
          <p className="text-3xl font-bold">{deptStats.activeDoctors}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-4 shadow-lg text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <Clock className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-sm opacity-90 mb-1">Avg Wait Time</p>
          <p className="text-3xl font-bold">{deptStats.avgWaitTime}<span className="text-lg">min</span></p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-4 shadow-lg text-white"
        >
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-sm opacity-90 mb-1">Avg Utilization</p>
          <p className="text-3xl font-bold">{deptStats.avgUtilization}<span className="text-lg">%</span></p>
        </motion.div>
      </div>

      {/* Multi-Doctor Calendar Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 sticky left-0 bg-gray-50 z-10 min-w-[200px]">
                  Doctor / Time
                </th>
                {timeSlots.map(time => (
                  <th key={time} className="px-4 py-3 text-center text-sm font-medium text-gray-600 min-w-[100px]">
                    {time}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {doctorSchedules.map((doctor, docIndex) => (
                <motion.tr
                  key={doctor.doctorId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: docIndex * 0.05 }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  {/* Doctor Info Column */}
                  <td className="px-4 py-4 sticky left-0 bg-white border-r border-gray-200 z-10">
                    <div
                      onClick={() => setSelectedDoctor(doctor)}
                      className="cursor-pointer hover:bg-blue-50 p-2 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                          {doctor.doctorName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-sm">{doctor.doctorName}</p>
                          <p className="text-xs text-gray-600">{doctor.specialty}</p>
                        </div>
                      </div>
                      <div className="mt-2 flex items-center gap-3 text-xs text-gray-600">
                        <span>{doctor.stats.todayPatients} pts</span>
                        <span>•</span>
                        <span>{doctor.stats.utilization}% util</span>
                      </div>
                    </div>
                  </td>

                  {/* Time Slots */}
                  {timeSlots.map((time, timeIndex) => {
                    const sessionsAtTime = doctor.sessions.filter(s => isTimeInSession(time, s));
                    const session = sessionsAtTime[0];

                    return (
                      <td
                        key={time}
                        className={`px-2 py-2 text-center relative ${
                          time === currentTime.substring(0, 5) ? 'bg-yellow-50' : ''
                        }`}
                      >
                        {session ? (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: timeIndex * 0.02 }}
                            whileHover={{ scale: 1.05 }}
                            className={`p-2 rounded-lg border-2 cursor-pointer ${getSessionColor(session)}`}
                            onClick={() => toast.info(`${doctor.doctorName} - ${session.startTime} to ${session.endTime}`)}
                          >
                            {session.status !== 'blocked' ? (
                              <>
                                <p className="text-xs font-semibold text-gray-700">
                                  {session.bookedPatients}/{session.maxPatients}
                                </p>
                                <div className="w-full bg-white rounded-full h-1 mt-1">
                                  <div
                                    className={`h-1 rounded-full ${
                                      (session.bookedPatients / session.maxPatients) * 100 === 100
                                        ? 'bg-red-500'
                                        : 'bg-blue-500'
                                    }`}
                                    style={{
                                      width: `${(session.bookedPatients / session.maxPatients) * 100}%`,
                                    }}
                                  />
                                </div>
                              </>
                            ) : (
                              <p className="text-xs font-semibold text-gray-500">OFF</p>
                            )}
                          </motion.div>
                        ) : (
                          <div className="h-full flex items-center justify-center">
                            <span className="text-xs text-gray-300">-</span>
                          </div>
                        )}

                        {time === currentTime.substring(0, 5) && (
                          <motion.div
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="absolute top-0 left-0 w-full h-1 bg-yellow-500"
                          />
                        )}
                      </td>
                    );
                  })}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-white rounded-lg p-4 shadow-sm border border-gray-200"
      >
        <p className="text-sm font-semibold text-gray-700 mb-3">Legend</p>
        <div className="grid grid-cols-5 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-100 border-2 border-blue-500 rounded"></div>
            <span className="text-xs text-gray-600">Active Session</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-100 border-2 border-orange-400 rounded"></div>
            <span className="text-xs text-gray-600">75-99% Full</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-100 border-2 border-red-400 rounded"></div>
            <span className="text-xs text-gray-600">100% Full</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-200 border-2 border-gray-400 rounded"></div>
            <span className="text-xs text-gray-600">Blocked/Off</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-50 border-2 border-yellow-400 rounded"></div>
            <span className="text-xs text-gray-600">Current Time</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
