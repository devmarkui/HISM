import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bed, User, AlertCircle, CheckCircle2, X } from 'lucide-react';
import type { User as UserType } from '../../App';

interface BedManagementProps {
  user: UserType;
}

interface BedInfo {
  bedNumber: string;
  status: 'available' | 'occupied' | 'maintenance' | 'reserved';
  patientName?: string;
  patientId?: string;
  admissionDate?: string;
  condition?: 'stable' | 'critical' | 'recovering';
}

const wards = [
  {
    id: 'W001',
    name: 'General Ward',
    floor: '1st Floor',
    capacity: 20,
    beds: generateBeds(20, 'W001'),
  },
  {
    id: 'W002',
    name: 'ICU',
    floor: '2nd Floor',
    capacity: 10,
    beds: generateBeds(10, 'W002'),
  },
  {
    id: 'W003',
    name: 'Private Rooms',
    floor: '3rd Floor',
    capacity: 15,
    beds: generateBeds(15, 'W003'),
  },
];

function generateBeds(count: number, wardId: string): BedInfo[] {
  const beds: BedInfo[] = [];
  for (let i = 1; i <= count; i++) {
    const random = Math.random();
    beds.push({
      bedNumber: `${wardId}-B${i.toString().padStart(2, '0')}`,
      status: random > 0.7 ? 'available' : random > 0.5 ? 'occupied' : random > 0.3 ? 'maintenance' : 'reserved',
      patientName: random > 0.5 && random <= 0.7 ? 'John Doe' : undefined,
      patientId: random > 0.5 && random <= 0.7 ? 'P001' : undefined,
      admissionDate: random > 0.5 && random <= 0.7 ? '2025-01-28' : undefined,
      condition: random > 0.65 ? 'stable' : random > 0.6 ? 'recovering' : 'critical',
    });
  }
  return beds;
}

export default function BedManagement({ user }: BedManagementProps) {
  const [selectedWard, setSelectedWard] = useState(wards[0]);
  const [selectedBed, setSelectedBed] = useState<BedInfo | null>(null);

  const getStatusColor = (status: BedInfo['status']) => {
    switch (status) {
      case 'available': return 'bg-green-100 border-green-300 text-green-700';
      case 'occupied': return 'bg-red-100 border-red-300 text-red-700';
      case 'maintenance': return 'bg-gray-100 border-gray-300 text-gray-700';
      case 'reserved': return 'bg-yellow-100 border-yellow-300 text-yellow-700';
    }
  };

  const getConditionColor = (condition?: string) => {
    switch (condition) {
      case 'stable': return 'text-green-600';
      case 'critical': return 'text-red-600';
      case 'recovering': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  const stats = {
    available: selectedWard.beds.filter(b => b.status === 'available').length,
    occupied: selectedWard.beds.filter(b => b.status === 'occupied').length,
    maintenance: selectedWard.beds.filter(b => b.status === 'maintenance').length,
    occupancyRate: Math.round((selectedWard.beds.filter(b => b.status === 'occupied').length / selectedWard.capacity) * 100),
  };

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Bed Management</h1>
        <p className="text-gray-600">Real-time bed availability and allocation</p>
      </motion.div>

      {/* Ward Selector */}
      <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
        {wards.map((ward, index) => (
          <motion.button
            key={ward.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => {
              setSelectedWard(ward);
              setSelectedBed(null);
            }}
            className={`
              px-6 py-4 rounded-xl border-2 transition-all whitespace-nowrap
              ${selectedWard.id === ward.id
                ? 'bg-blue-50 border-blue-500 shadow-md'
                : 'bg-white border-gray-200 hover:border-blue-300'
              }
            `}
          >
            <div className="text-left">
              <h3 className="font-semibold text-gray-900">{ward.name}</h3>
              <p className="text-sm text-gray-600">{ward.floor}</p>
              <p className="text-xs text-gray-500 mt-1">
                {ward.beds.filter(b => b.status === 'occupied').length}/{ward.capacity} occupied
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Available</p>
              <p className="text-3xl font-semibold text-green-600">{stats.available}</p>
            </div>
            <CheckCircle2 className="w-12 h-12 text-green-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Occupied</p>
              <p className="text-3xl font-semibold text-red-600">{stats.occupied}</p>
            </div>
            <Bed className="w-12 h-12 text-red-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Maintenance</p>
              <p className="text-3xl font-semibold text-gray-600">{stats.maintenance}</p>
            </div>
            <AlertCircle className="w-12 h-12 text-gray-600 opacity-20" />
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
              <p className="text-sm text-gray-600 mb-1">Occupancy Rate</p>
              <p className="text-3xl font-semibold text-blue-600">{stats.occupancyRate}%</p>
            </div>
            <div className="w-12 h-12 rounded-full border-4 border-blue-600 flex items-center justify-center">
              <span className="text-xs font-semibold text-blue-600">{stats.occupancyRate}%</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bed Layout */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {selectedWard.name} - Bed Layout
            </h2>
            <div className="grid grid-cols-4 gap-3">
              {selectedWard.beds.map((bed, index) => (
                <motion.button
                  key={bed.bedNumber}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.02 }}
                  onClick={() => setSelectedBed(bed)}
                  className={`
                    aspect-square p-3 rounded-lg border-2 transition-all
                    ${selectedBed?.bedNumber === bed.bedNumber ? 'ring-2 ring-blue-500' : ''}
                    ${getStatusColor(bed.status)}
                    hover:scale-105
                  `}
                >
                  <div className="flex flex-col items-center justify-center h-full">
                    <Bed className="w-6 h-6 mb-1" />
                    <span className="text-xs font-semibold">{bed.bedNumber.split('-')[1]}</span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Legend */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-700 mb-3">Status Legend</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { status: 'available', label: 'Available', color: 'bg-green-100 border-green-300' },
                  { status: 'occupied', label: 'Occupied', color: 'bg-red-100 border-red-300' },
                  { status: 'maintenance', label: 'Maintenance', color: 'bg-gray-100 border-gray-300' },
                  { status: 'reserved', label: 'Reserved', color: 'bg-yellow-100 border-yellow-300' },
                ].map((item) => (
                  <div key={item.status} className="flex items-center gap-2">
                    <div className={`w-4 h-4 rounded border-2 ${item.color}`} />
                    <span className="text-xs text-gray-600">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bed Details */}
        <div className="lg:col-span-1">
          {selectedBed ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 sticky top-6"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Bed Details</h2>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Bed Number</p>
                  <p className="font-medium text-gray-900">{selectedBed.bedNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <span className={`inline-block px-3 py-1 text-sm font-medium rounded ${getStatusColor(selectedBed.status)}`}>
                    {selectedBed.status.toUpperCase()}
                  </span>
                </div>
                {selectedBed.status === 'occupied' && (
                  <>
                    <div>
                      <p className="text-sm text-gray-600">Patient</p>
                      <p className="font-medium text-gray-900">{selectedBed.patientName}</p>
                      <p className="text-sm text-gray-600">{selectedBed.patientId}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Admission Date</p>
                      <p className="font-medium text-gray-900">{selectedBed.admissionDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Condition</p>
                      <p className={`font-medium capitalize ${getConditionColor(selectedBed.condition)}`}>
                        {selectedBed.condition}
                      </p>
                    </div>
                  </>
                )}
              </div>

              {selectedBed.status === 'occupied' && (
                <div className="mt-6 pt-6 border-t border-gray-200 space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    View Patient Details
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Discharge Patient
                  </motion.button>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 text-center sticky top-6">
              <Bed className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <p className="text-gray-500">Select a bed to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
