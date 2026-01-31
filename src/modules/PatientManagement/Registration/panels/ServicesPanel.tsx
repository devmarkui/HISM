import React from 'react';
import PanelCard from '../PanelCard';
import type { RegistrationState, ServiceItem } from '../registrationTypes';

interface Props {
  state: RegistrationState;
  onChange: (next: RegistrationState) => void;
}

export default function ServicesPanel({ state, onChange }: Props) {
  const addService = (type: ServiceItem['type']) => {
    onChange({
      ...state,
      services: {
        items: [
          ...state.services.items,
          { type, name: type.toUpperCase(), price: 20 },
        ],
      },
    });
  };

  return (
    <PanelCard title="Services Panel">
      <div className="flex gap-2 mb-3">
        <button
          type="button"
          className="px-3 py-2 bg-gray-100 rounded-lg"
          onClick={() => addService('xray')}
        >
          Add X-Ray
        </button>
        <button
          type="button"
          className="px-3 py-2 bg-gray-100 rounded-lg"
          onClick={() => addService('procedure')}
        >
          Add Procedure
        </button>
        <button
          type="button"
          className="px-3 py-2 bg-gray-100 rounded-lg"
          onClick={() => addService('other')}
        >
          Add Other
        </button>
      </div>
      {state.services.items.map((service, index) => (
        <div key={index} className="grid grid-cols-3 gap-2 text-sm mb-2">
          <div>{service.type}</div>
          <div>{service.name}</div>
          <div>${service.price}</div>
        </div>
      ))}
    </PanelCard>
  );
}
