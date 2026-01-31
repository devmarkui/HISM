import React, { useEffect } from 'react';
import PanelCard from '../PanelCard';
import type { RegistrationState, VisitType } from '../registrationTypes';

interface Props {
  state: RegistrationState;
  onChange: (next: RegistrationState) => void;
  onGenerateVisitId: () => string;
  onGenerateSampleNumber: () => string;
  onDefaultVisitDate: () => string;
}

export default function VisitTypePanel({
  state,
  onChange,
  onGenerateVisitId,
  onGenerateSampleNumber,
  onDefaultVisitDate,
}: Props) {
  useEffect(() => {
    const nextVisit = { ...state.visit };
    let changed = false;
    if (!nextVisit.visitId) {
      nextVisit.visitId = onGenerateVisitId();
      changed = true;
    }
    if (!nextVisit.sampleNumber) {
      nextVisit.sampleNumber = onGenerateSampleNumber();
      changed = true;
    }
    if (!nextVisit.visitDate) {
      nextVisit.visitDate = onDefaultVisitDate();
      changed = true;
    }
    if (changed) {
      onChange({ ...state, visit: nextVisit });
    }
  }, [state, onChange, onGenerateVisitId, onGenerateSampleNumber, onDefaultVisitDate]);

  return (
    <PanelCard title="Visit Type Panel">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Visit Type
          </label>
          <select
            className="w-full px-3 py-2 border rounded-lg"
            value={state.visit.visitType}
            onChange={(e) =>
              onChange({
                ...state,
                visit: {
                  ...state.visit,
                  visitType: e.target.value as VisitType,
                },
              })
            }
          >
            <option value="OPD">OPD</option>
            <option value="IPD">IPD</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Visit ID
          </label>
          <input
            className="w-full px-3 py-2 border rounded-lg"
            value={state.visit.visitId}
            readOnly
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Visit Date
          </label>
          <input
            type="date"
            className="w-full px-3 py-2 border rounded-lg"
            value={state.visit.visitDate}
            onChange={(e) =>
              onChange({
                ...state,
                visit: { ...state.visit, visitDate: e.target.value },
              })
            }
          />
        </div>
        <div className="md:col-span-3">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Visit Purpose
          </label>
          <input
            className="w-full px-3 py-2 border rounded-lg"
            value={state.visit.purpose}
            onChange={(e) =>
              onChange({
                ...state,
                visit: { ...state.visit, purpose: e.target.value },
              })
            }
            placeholder="Checkup / Follow-up"
          />
        </div>
        <div className="md:col-span-3">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sample Batch Number
          </label>
          <input
            className="w-full px-3 py-2 border rounded-lg"
            value={state.visit.sampleNumber}
            readOnly
          />
        </div>
      </div>
    </PanelCard>
  );
}
