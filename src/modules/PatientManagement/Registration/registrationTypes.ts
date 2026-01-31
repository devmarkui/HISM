export type VisitType = 'OPD' | 'IPD';

export type SampleStatus =
  | 'Collected'
  | 'In Lab'
  | 'Testing'
  | 'Completed';

export interface LabTestItem {
  code: string;
  name: string;
  price: number;
  priority: 'normal' | 'urgent' | 'stat';
  sampleId: string;
  status: SampleStatus;
  qrGenerated: boolean;
}

export interface PharmacyItem {
  code: string;
  name: string;
  price: number;
  quantity: number;
}

export interface ServiceItem {
  type: 'xray' | 'procedure' | 'other';
  name: string;
  price: number;
}

export interface RegistrationState {
  identification: {
    patientId: string;
    phone: string;
    searchTerm: string;
  };
  visit: {
    visitType: VisitType;
    visitId: string;
    visitDate: string;
    sampleNumber: string;
    purpose: string;
  };
  profile: {
    firstName: string;
    lastName: string;
    dob: string;
    gender: string;
    nicOrPassport: string;
    address: string;
    guardianName: string;
    guardianPhone: string;
    emergencyName: string;
    emergencyPhone: string;
    emergencyRelation: string;
  };
  labBilling: {
    tests: LabTestItem[];
    invoiceRemarks: string;
  };
  pharmacyBilling: {
    items: PharmacyItem[];
  };
  services: {
    items: ServiceItem[];
  };
  financial: {
    discount: number;
    dailyReportLogged: boolean;
  };
  appointment: {
    doctorId: string;
    doctorName: string;
    queueNumber: string;
  };
  communication: {
    smsAlert: boolean;
    emailAlert: boolean;
  };
}

export const createEmptyRegistrationState = (): RegistrationState => ({
  identification: {
    patientId: '',
    phone: '',
    searchTerm: '',
  },
  visit: {
    visitType: 'OPD',
    visitId: '',
    visitDate: '',
    sampleNumber: '',
    purpose: '',
  },
  profile: {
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
  labBilling: {
    tests: [],
    invoiceRemarks: '',
  },
  pharmacyBilling: {
    items: [],
  },
  services: {
    items: [],
  },
  financial: {
    discount: 0,
    dailyReportLogged: false,
  },
  appointment: {
    doctorId: '',
    doctorName: '',
    queueNumber: '',
  },
  communication: {
    smsAlert: true,
    emailAlert: false,
  },
});

export interface PatientRecord {
  patientId: string;
  firstName: string;
  lastName: string;
  dob: string;
  gender: string;
  nicOrPassport: string;
  phone: string;
  address: string;
  guardianName: string;
  guardianPhone: string;
  emergencyName: string;
  emergencyPhone: string;
  emergencyRelation: string;
}

export interface VisitRecord {
  visitId: string;
  patientId: string;
  visitType: VisitType;
  visitDate: string;
  purpose: string;
  assignedDoctor: string;
}

export interface SampleRecord {
  sampleId: string;
  visitId: string;
  patientId: string;
  testType: string;
  status: SampleStatus;
  createdAt: string;
}

export interface InvoiceRecord {
  invoiceId: string;
  patientId: string;
  visitId: string;
  total: number;
  discount: number;
  grandTotal: number;
  remarks: string;
}
