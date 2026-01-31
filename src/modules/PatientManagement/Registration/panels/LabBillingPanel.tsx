import React, { useState } from 'react';
import PanelCard from '../PanelCard';
import type {
  RegistrationState,
  LabTestItem,
  SampleStatus,
} from '../registrationTypes';
import { defaultSampleStatus, generateSampleId } from '../registrationUtils';

const labTestCatalog: LabTestItem[] = [
  {
    code: 'CBC',
    name: 'Complete Blood Count',
    price: 25,
    priority: 'normal',
    sampleId: '',
    status: 'Collected',
    qrGenerated: false,
  },
  {
    code: 'LFT',
    name: 'Liver Function Test',
    price: 40,
    priority: 'normal',
    sampleId: '',
    status: 'Collected',
    qrGenerated: false,
  },
];

interface Props {
  state: RegistrationState;
  onChange: (next: RegistrationState) => void;
  onSelectSample: (sampleId: string) => void;
  selectedSampleId: string;
  scanResult: {
    patientName: string;
    age: string;
    gender: string;
    testType: string;
    visitDate: string;
    assignedDoctor: string;
    status: SampleStatus;
  } | null;
}

const statusOptions: SampleStatus[] = [
  'Collected',
  'In Lab',
  'Testing',
  'Completed',
];

function QrPreview({ sampleId }: { sampleId: string }) {
  return (
    <div className="mt-3 flex items-center gap-4">
      <div className="w-36 h-36 border border-dashed border-gray-300 rounded-lg flex items-center justify-center text-xs text-gray-600">
        QR: {sampleId}
      </div>
      <div className="text-sm text-gray-600">
        QR payload only contains the sample ID.
      </div>
    </div>
  );
}

export default function LabBillingPanel({
  state,
  onChange,
  onSelectSample,
  selectedSampleId,
  scanResult,
}: Props) {
  const [selected, setSelected] = useState(labTestCatalog[0]);
  const [scanInput, setScanInput] = useState('');

  const addTest = () => {
    onChange({
      ...state,
      labBilling: {
        ...state.labBilling,
        tests: [
          ...state.labBilling.tests,
          {
            ...selected,
            sampleId: generateSampleId(),
            status: defaultSampleStatus(),
            qrGenerated: false,
          },
        ],
      },
    });
  };

  return (
    <PanelCard title="Lab Billing Panel">
      <div className="flex gap-2 mb-3">
        <select
          className="px-3 py-2 border rounded-lg"
          value={selected.code}
          onChange={(e) =>
            setSelected(labTestCatalog.find((t) => t.code === e.target.value)!)
          }
        >
          {labTestCatalog.map((test) => (
            <option key={test.code} value={test.code}>
              {test.name}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="px-3 py-2 bg-blue-600 text-white rounded-lg"
          onClick={addTest}
        >
          Add Test
        </button>
      </div>

      {state.labBilling.tests.map((test, index) => (
        <div
          key={`${test.code}-${index}`}
          className="grid grid-cols-1 md:grid-cols-7 gap-2 mb-2 text-sm items-center"
        >
          <div>{test.name}</div>
          <div>${test.price}</div>
          <div className="text-xs text-gray-600">Sample: {test.sampleId}</div>
          <select
            className="px-2 py-1 border rounded"
            value={test.priority}
            onChange={(e) => {
              const next = [...state.labBilling.tests];
              next[index] = {
                ...test,
                priority: e.target.value as LabTestItem['priority'],
              };
              onChange({ ...state, labBilling: { ...state.labBilling, tests: next } });
            }}
          >
            <option value="normal">Normal</option>
            <option value="urgent">Urgent</option>
            <option value="stat">STAT</option>
          </select>
          <select
            className="px-2 py-1 border rounded"
            value={test.status}
            onChange={(e) => {
              const next = [...state.labBilling.tests];
              next[index] = {
                ...test,
                status: e.target.value as SampleStatus,
              };
              onChange({ ...state, labBilling: { ...state.labBilling, tests: next } });
            }}
          >
            {statusOptions.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="px-2 py-1 bg-gray-100 rounded"
            onClick={() => {
              const next = [...state.labBilling.tests];
              next[index] = { ...test, qrGenerated: true };
              onChange({ ...state, labBilling: { ...state.labBilling, tests: next } });
              onSelectSample(test.sampleId);
            }}
          >
            Generate QR
          </button>
          <button
            type="button"
            className="px-2 py-1 bg-blue-600 text-white rounded"
            onClick={() => {
              onSelectSample(test.sampleId);
              window.print();
            }}
          >
            Print QR
          </button>
        </div>
      ))}

      {selectedSampleId && <QrPreview sampleId={selectedSampleId} />}

      <textarea
        className="w-full mt-3 px-3 py-2 border rounded-lg"
        placeholder="Invoice remarks"
        value={state.labBilling.invoiceRemarks}
        onChange={(e) =>
          onChange({
            ...state,
            labBilling: { ...state.labBilling, invoiceRemarks: e.target.value },
          })
        }
      />

      <div className="mt-4 rounded-lg border border-gray-200 p-3">
        <p className="text-sm font-semibold text-gray-900 mb-2">QR Scan Result</p>
        <div className="flex flex-col md:flex-row gap-2 mb-3">
          <input
            className="flex-1 px-3 py-2 border rounded-lg text-sm"
            placeholder="Paste scanned sample ID"
            value={scanInput}
            onChange={(e) => setScanInput(e.target.value)}
          />
          <button
            type="button"
            className="px-3 py-2 bg-gray-100 rounded-lg text-sm"
            onClick={() => {
              if (scanInput.trim()) {
                onSelectSample(scanInput.trim());
              }
            }}
          >
            Simulate Scan
          </button>
        </div>
        {scanResult ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-700">
            <div>Patient: {scanResult.patientName}</div>
            <div>Age: {scanResult.age}</div>
            <div>Gender: {scanResult.gender}</div>
            <div>Test Type: {scanResult.testType}</div>
            <div>Visit Date: {scanResult.visitDate}</div>
            <div>Assigned Doctor: {scanResult.assignedDoctor}</div>
            <div>Sample Status: {scanResult.status}</div>
          </div>
        ) : (
          <p className="text-sm text-gray-500">Scan a sample QR to view details.</p>
        )}
      </div>
    </PanelCard>
  );
}
