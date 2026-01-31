import React, { useEffect, useState } from 'react';
import PanelCard from '../PanelCard';
import type {
  PatientRecord,
  RegistrationState,
} from '../registrationTypes';

interface Props {
  state: RegistrationState;
  onChange: (next: RegistrationState) => void;
  onGeneratePatientId: () => string;
  onLookupByPhone: (phone: string) => PatientRecord | null;
  onSearch: (term: string) => PatientRecord[];
}

export default function PatientIdentificationPanel({
  state,
  onChange,
  onGeneratePatientId,
  onLookupByPhone,
  onSearch,
}: Props) {
  const [searchResults, setSearchResults] = useState<
    { id: string; name: string; phone: string }[]
  >([]);

  useEffect(() => {
    if (!state.identification.patientId) {
      const id = onGeneratePatientId();
      onChange({
        ...state,
        identification: { ...state.identification, patientId: id },
      });
    }
  }, [state, onChange, onGeneratePatientId]);

  const handlePhoneLookup = () => {
    if (!state.identification.phone) return;
    const found = onLookupByPhone(state.identification.phone);
    if (found) {
      const nameParts = `${found.firstName} ${found.lastName}`.trim().split(' ');
      onChange({
        ...state,
        profile: {
          ...state.profile,
          firstName: nameParts[0] || '',
          lastName: nameParts.slice(1).join(' '),
        },
      });
    }
  };

  const handleSearch = async () => {
    if (!state.identification.searchTerm) return;
    const results = onSearch(state.identification.searchTerm);
    setSearchResults(
      results.map((record) => ({
        id: record.patientId,
        name: `${record.firstName} ${record.lastName}`.trim(),
        phone: record.phone,
      }))
    );
  };

  return (
    <PanelCard title="Patient Identification Panel">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Patient ID
          </label>
          <input
            className="w-full px-3 py-2 border rounded-lg"
            value={state.identification.patientId}
            readOnly
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number (lookup)
          </label>
          <div className="flex gap-2">
            <input
              className="w-full px-3 py-2 border rounded-lg"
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
              onBlur={handlePhoneLookup}
              placeholder="Enter phone"
            />
            <button
              type="button"
              className="px-3 py-2 bg-gray-100 rounded-lg"
              onClick={handlePhoneLookup}
            >
              Lookup
            </button>
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search by Patient ID / Barcode / Phone / Name
          </label>
          <div className="flex gap-2">
            <input
              className="w-full px-3 py-2 border rounded-lg"
              value={state.identification.searchTerm}
              onChange={(e) =>
                onChange({
                  ...state,
                  identification: {
                    ...state.identification,
                    searchTerm: e.target.value,
                  },
                })
              }
              placeholder="Search term"
            />
            <button
              type="button"
              className="px-3 py-2 bg-blue-600 text-white rounded-lg"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>
          {searchResults.length > 0 && (
            <div className="mt-3 text-sm text-gray-700">
              {searchResults.map((result) => (
                <div key={result.id}>
                  {result.id} - {result.name} - {result.phone}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PanelCard>
  );
}
