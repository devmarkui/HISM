import React from 'react';
import PanelCard from '../PanelCard';
import type { RegistrationState } from '../registrationTypes';

interface Props {
  state: RegistrationState;
  onChange: (next: RegistrationState) => void;
}

export default function PharmacyBillingPanel({ state, onChange }: Props) {
  const addItem = () => {
    onChange({
      ...state,
      pharmacyBilling: {
        items: [
          ...state.pharmacyBilling.items,
          { code: 'MED-001', name: 'Paracetamol', price: 2, quantity: 1 },
        ],
      },
    });
  };

  return (
    <PanelCard title="Pharmacy Billing Panel">
      <button
        type="button"
        className="px-3 py-2 bg-blue-600 text-white rounded-lg mb-3"
        onClick={addItem}
      >
        Add Medicine
      </button>
      {state.pharmacyBilling.items.map((item, index) => (
        <div key={index} className="grid grid-cols-4 gap-2 text-sm mb-2">
          <div>{item.name}</div>
          <input
            className="px-2 py-1 border rounded"
            type="number"
            min={1}
            value={item.quantity}
            onChange={(e) => {
              const next = [...state.pharmacyBilling.items];
              next[index] = {
                ...item,
                quantity: Number(e.target.value),
              };
              onChange({ ...state, pharmacyBilling: { items: next } });
            }}
          />
          <div>${item.price}</div>
          <div>Total: ${(item.price * item.quantity).toFixed(2)}</div>
        </div>
      ))}
    </PanelCard>
  );
}
