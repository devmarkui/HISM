import type {
  LabTestItem,
  PatientRecord,
  PharmacyItem,
  ServiceItem,
} from '../modules/PatientManagement/Registration/registrationTypes';

export const receptionApi = {
  async generatePatientId(): Promise<string> {
    const res = await fetch('/api/reception/patient-id');
    const data = await res.json();
    return data.patientId;
  },

  async generateSampleNumber(): Promise<string> {
    const res = await fetch('/api/reception/sample-number');
    const data = await res.json();
    return data.sampleNumber;
  },

  async generateQueueNumber(doctorId: string): Promise<string> {
    const res = await fetch(`/api/reception/queue-number?doctorId=${doctorId}`);
    const data = await res.json();
    return data.queueNumber;
  },

  async lookupByPhone(phone: string): Promise<PatientRecord | null> {
    const res = await fetch(`/api/reception/patients/lookup?phone=${phone}`);
    if (!res.ok) return null;
    return res.json();
  },

  async searchPatients(term: string): Promise<PatientRecord[]> {
    const res = await fetch(`/api/reception/patients/search?q=${term}`);
    return res.json();
  },

  async saveRegistration(payload: {
    patientId: string;
    labTests: LabTestItem[];
    pharmacyItems: PharmacyItem[];
    services: ServiceItem[];
  }): Promise<void> {
    await fetch('/api/reception/registrations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  },

  async logDailyReport(payload: {
    total: number;
    discount: number;
    grandTotal: number;
  }): Promise<void> {
    await fetch('/api/reception/reports/daily', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  },
};
