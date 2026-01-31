import React, { useMemo } from 'react';
import PanelCard from '../PanelCard';
import type { RegistrationState } from '../registrationTypes';

interface Props {
  state: RegistrationState;
  onChange: (next: RegistrationState) => void;
}

export default function FinancialPanel({ state, onChange }: Props) {
  const totals = useMemo(() => {
    const lab = state.labBilling.tests.reduce((sum, test) => sum + test.price, 0);
    const pharmacy = state.pharmacyBilling.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const services = state.services.items.reduce(
      (sum, item) => sum + item.price,
      0
    );
    const total = lab + pharmacy + services;
    const grandTotal = Math.max(0, total - state.financial.discount);
    return { total, grandTotal };
  }, [state]);

  const logDaily = async () => {
    onChange({
      ...state,
      financial: { ...state.financial, dailyReportLogged: true },
    });
  };

  return (
    <PanelCard title="Financial Panel">
      <div className="grid grid-cols-3 gap-4">
        <div>Total: ${totals.total.toFixed(2)}</div>
        <label className="flex items-center gap-2">
          Discount
          <input
            className="px-2 py-1 border rounded"
            type="number"
            min={0}
            value={state.financial.discount}
            onChange={(e) =>
              onChange({
                ...state,
                financial: {
                  ...state.financial,
                  discount: Number(e.target.value),
                },
              })
            }
          />
        </label>
        <div>Grand Total: ${totals.grandTotal.toFixed(2)}</div>
      </div>
      <button
        type="button"
        className="mt-3 px-3 py-2 bg-blue-600 text-white rounded-lg"
        onClick={logDaily}
      >
        {state.financial.dailyReportLogged ? 'Logged' : 'Log Daily Report'}
      </button>
    </PanelCard>
  );
}
