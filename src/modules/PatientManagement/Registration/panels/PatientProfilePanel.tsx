import React, { useEffect, useState } from 'react';
import PanelCard from '../PanelCard';
import type { PatientRecord, RegistrationState } from '../registrationTypes';

interface Props {
  state: RegistrationState;
  onChange: (next: RegistrationState) => void;
  onGeneratePatientId: () => string;
  onLookupByPhone: (phone: string) => Promise<PatientRecord | null>;
}

export default function PatientProfilePanel({
  state,
  onChange,
  onGeneratePatientId,
  onLookupByPhone,
}: Props) {
  const profile = state.profile;
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const fullName = `${profile.firstName} ${profile.lastName}`.trim();
  const labSampleId = state.labBilling.tests[0]?.sampleId || 'NA';
  const barcodePayload = `PID:${state.identification.patientId}|VID:${state.visit.visitId}|LAB:${labSampleId}|PH:${state.identification.phone}|NM:${fullName}`;
  const barcodeImageUrl = `https://bwipjs-api.metafloor.com/?bcid=code128&scale=2&includetext&textxalign=center&text=${encodeURIComponent(
    barcodePayload
  )}`;

  useEffect(() => {
    if (!state.identification.patientId) {
      const id = onGeneratePatientId();
      onChange({
        ...state,
        identification: { ...state.identification, patientId: id },
      });
    }
  }, [state, onChange, onGeneratePatientId]);

  const handlePhoneLookup = async () => {
    if (!state.identification.phone) return;
    setLookupLoading(true);
    setLookupError('');
    try {
      const found = await onLookupByPhone(state.identification.phone);
      if (found) {
        onChange({
          ...state,
          identification: {
            ...state.identification,
            patientId: found.patientId,
          },
          profile: {
            ...profile,
            firstName: found.firstName,
            lastName: found.lastName,
            dob: found.dob,
            gender: found.gender,
            nicOrPassport: found.nicOrPassport,
            address: found.address,
            guardianName: found.guardianName,
            guardianPhone: found.guardianPhone,
            emergencyName: found.emergencyName,
            emergencyPhone: found.emergencyPhone,
            emergencyRelation: found.emergencyRelation,
          },
        });
      } else {
        onChange({
          ...state,
          identification: {
            ...state.identification,
            patientId: '',
          },
          profile: {
            ...profile,
            firstName: '',
            lastName: '',
            dob: '',
            gender: '',
            nicOrPassport: '',
            address: '',
            guardianName: '',
            guardianPhone: '',
            emergencyName: '',
            emergencyPhone: '',
            emergencyRelation: '',
          },
        });
      }
    } catch (error) {
      setLookupError('Lookup failed. Please try again.');
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <PanelCard title="Patient Profile Panel">
      <div className="mb-6">
        <p className="text-sm font-semibold text-gray-700 mb-3">
          Patient Identification
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Patient ID
            </label>
            <input
              className="px-3 py-2 border rounded-lg w-full"
              value={state.identification.patientId}
              readOnly
            />
            <div className="mt-3">
              <p className="text-xs text-gray-600 mb-2">Patient Barcode</p>
              <img
                src={barcodeImageUrl}
                alt="Patient Barcode"
                className="w-full max-w-sm border border-gray-200 rounded-lg"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number (lookup)
            </label>
            <div className="flex gap-2">
              <input
                className="px-3 py-2 border rounded-lg w-full"
                placeholder="Enter phone"
                value={state.identification.phone}
                onChange={(e) =>
                  onChange({
                    ...state,
                    identification: {
                      ...state.identification,
                      phone: e.target.value,
                    },
                  })
                }
              />
              <button
                type="button"
                className="px-3 py-2 bg-gray-100 rounded-lg"
                onClick={handlePhoneLookup}
                disabled={lookupLoading}
              >
                {lookupLoading ? 'Looking...' : 'Lookup'}
              </button>
            </div>
          </div>
        </div>
        {lookupError && (
          <p className="text-sm text-red-600 mt-2">{lookupError}</p>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          className="px-3 py-2 border rounded-lg"
          placeholder="First Name"
          value={profile.firstName}
          onChange={(e) =>
            onChange({
              ...state,
              profile: { ...profile, firstName: e.target.value },
            })
          }
        />
        <input
          className="px-3 py-2 border rounded-lg"
          placeholder="Last Name"
          value={profile.lastName}
          onChange={(e) =>
            onChange({
              ...state,
              profile: { ...profile, lastName: e.target.value },
            })
          }
        />
        <input
          className="px-3 py-2 border rounded-lg"
          type="date"
          value={profile.dob}
          onChange={(e) =>
            onChange({
              ...state,
              profile: { ...profile, dob: e.target.value },
            })
          }
        />
        <select
          className="px-3 py-2 border rounded-lg"
          value={profile.gender}
          onChange={(e) =>
            onChange({
              ...state,
              profile: { ...profile, gender: e.target.value },
            })
          }
        >
          <option value="">Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <input
          className="px-3 py-2 border rounded-lg"
          placeholder="NIC / Passport"
          value={profile.nicOrPassport}
          onChange={(e) =>
            onChange({
              ...state,
              profile: { ...profile, nicOrPassport: e.target.value },
            })
          }
        />
        <textarea
          className="px-3 py-2 border rounded-lg md:col-span-2"
          placeholder="Full Address"
          value={profile.address}
          onChange={(e) =>
            onChange({
              ...state,
              profile: { ...profile, address: e.target.value },
            })
          }
        />
        <input
          className="px-3 py-2 border rounded-lg"
          placeholder="Guardian Name"
          value={profile.guardianName}
          onChange={(e) =>
            onChange({
              ...state,
              profile: { ...profile, guardianName: e.target.value },
            })
          }
        />
        <input
          className="px-3 py-2 border rounded-lg"
          placeholder="Guardian Phone"
          value={profile.guardianPhone}
          onChange={(e) =>
            onChange({
              ...state,
              profile: { ...profile, guardianPhone: e.target.value },
            })
          }
        />
        <input
          className="px-3 py-2 border rounded-lg"
          placeholder="Emergency Contact Name"
          value={profile.emergencyName}
          onChange={(e) =>
            onChange({
              ...state,
              profile: { ...profile, emergencyName: e.target.value },
            })
          }
        />
        <input
          className="px-3 py-2 border rounded-lg"
          placeholder="Emergency Contact Phone"
          value={profile.emergencyPhone}
          onChange={(e) =>
            onChange({
              ...state,
              profile: { ...profile, emergencyPhone: e.target.value },
            })
          }
        />
        <input
          className="px-3 py-2 border rounded-lg"
          placeholder="Relationship"
          value={profile.emergencyRelation}
          onChange={(e) =>
            onChange({
              ...state,
              profile: { ...profile, emergencyRelation: e.target.value },
            })
          }
        />
      </div>
    </PanelCard>
  );
}
