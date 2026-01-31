import React from 'react';
import PanelCard from '../PanelCard';
import type { RegistrationState } from '../registrationTypes';

const doctors = [
  { id: 'doc-1', name: 'Dr. Michael Chen' },
  { id: 'doc-2', name: 'Dr. Aisha Rahman' },
];

interface Props {
  state: RegistrationState;
  onChange: (next: RegistrationState) => void;
  onGenerateQueueNumber: () => string;
}

export default function AppointmentQueuePanel({
  state,
  onChange,
  onGenerateQueueNumber,
}: Props) {
  const generateQueue = () => {
    if (!state.appointment.doctorId) return;
    const num = onGenerateQueueNumber();
    onChange({
      ...state,
      appointment: { ...state.appointment, queueNumber: num },
    });
  };

  return (
    <PanelCard title="Appointment Queue Panel">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <select
          className="px-3 py-2 border rounded-lg"
          value={state.appointment.doctorId}
          onChange={(e) => {
            const doctor = doctors.find((item) => item.id === e.target.value);
            onChange({
              ...state,
              appointment: {
                ...state.appointment,
                doctorId: e.target.value,
                doctorName: doctor?.name || '',
              },
            });
          }}
        >
          <option value="">Select Doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor.id} value={doctor.id}>
              {doctor.name}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="px-3 py-2 bg-blue-600 text-white rounded-lg"
          onClick={generateQueue}
        >
          Generate Queue
        </button>
        <div>Queue Number: {state.appointment.queueNumber || '--'}</div>
      </div>

      <button
        type="button"
        className="mt-3 px-3 py-2 bg-gray-100 rounded-lg"
        onClick={() => window.print()}
      >
        Print Token
      </button>
    </PanelCard>
  );
}
