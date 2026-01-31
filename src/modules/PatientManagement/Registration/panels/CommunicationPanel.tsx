import React from 'react';
import PanelCard from '../PanelCard';
import type { RegistrationState } from '../registrationTypes';

interface Props {
  state: RegistrationState;
  onChange: (next: RegistrationState) => void;
}

export default function CommunicationPanel({ state, onChange }: Props) {
  return (
    <PanelCard title="Communication Panel">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={state.communication.smsAlert}
          onChange={(e) =>
            onChange({
              ...state,
              communication: {
                ...state.communication,
                smsAlert: e.target.checked,
              },
            })
          }
        />
        SMS alerts
      </label>
      <label className="flex items-center gap-2 mt-2">
        <input
          type="checkbox"
          checked={state.communication.emailAlert}
          onChange={(e) =>
            onChange({
              ...state,
              communication: {
                ...state.communication,
                emailAlert: e.target.checked,
              },
            })
          }
        />
        Email alerts
      </label>
    </PanelCard>
  );
}
