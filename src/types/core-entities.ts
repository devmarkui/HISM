/**
 * CORE HOSPITAL ENTITIES
 * Single source of truth for all hospital data structures
 * Based on hospital-grade workflow requirements
 */

// ==================== PATIENT & DEMOGRAPHICS ====================

export interface Patient {
  id: string; // Unique Master Patient ID (e.g., "P000001")
  uhid: string; // Universal Health ID
  registrationDate: string; // ISO date
  
  // Demographics
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup?: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  
  // Contact
  phone: string;
  email?: string;
  address: {
    street?: string;
    city?: string;
    state?: string;
    pincode?: string;
    country: string;
  };
  
  // Emergency Contact
  emergencyContact?: {
    name: string;
    relation: string;
    phone: string;
  };
  
  // Medical
  allergies?: string[];
  chronicConditions?: string[];
  
  // System
  status: 'Active' | 'Inactive' | 'Deceased';
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// ==================== VISIT & ENCOUNTER ====================

export type VisitType = 'OPD' | 'IPD' | 'Emergency' | 'Day-Care' | 'Labour';

export type VisitStatus = 
  | 'Registered'    // Just arrived, waiting
  | 'In-Progress'   // Consultation/Treatment ongoing
  | 'Completed'     // Clinical work done
  | 'Billed'        // Invoice generated
  | 'Discharged'    // Patient left
  | 'Cancelled';

export interface Visit {
  id: string; // Visit ID (e.g., "V000001")
  patientId: string; // Link to Patient
  
  type: VisitType;
  status: VisitStatus;
  
  // Visit Details
  visitDate: string; // ISO datetime
  department: string; // Department code
  consultingDoctor?: string; // Doctor ID
  
  // OPD Specific
  tokenNumber?: string; // For queue management
  appointmentId?: string; // If pre-booked
  
  // IPD Specific
  admissionDate?: string;
  dischargeDate?: string;
  bedId?: string;
  wardId?: string;
  
  // Clinical Summary
  chiefComplaint?: string;
  provisionalDiagnosis?: string;
  finalDiagnosis?: string;
  
  // Financial
  invoiceIds: string[]; // Multiple invoices possible
  totalAmount?: number;
  paidAmount?: number;
  
  // Audit
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Encounter {
  id: string; // Encounter ID (e.g., "ENC000001")
  visitId: string; // Parent visit
  patientId: string; // Denormalized for quick access
  
  // Who & When
  doctorId: string;
  departmentId: string;
  encounterDate: string; // ISO datetime
  encounterType: 'Initial' | 'Follow-up' | 'Review' | 'Emergency';
  
  // Clinical Data
  chiefComplaint: string;
  historyOfPresentIllness?: string;
  
  // Vitals
  vitals?: {
    temperature?: number; // Celsius
    bloodPressure?: { systolic: number; diastolic: number };
    pulse?: number; // BPM
    respiratoryRate?: number;
    oxygenSaturation?: number; // SpO2 %
    weight?: number; // kg
    height?: number; // cm
    bmi?: number;
  };
  
  // Examination
  generalExamination?: string;
  systemicExamination?: string;
  
  // Diagnosis
  provisionalDiagnosis?: string;
  finalDiagnosis?: string;
  icdCodes?: string[]; // ICD-10 codes
  
  // Clinical Notes
  notes?: string;
  advice?: string;
  
  // Follow-up
  followUpDate?: string;
  followUpInstructions?: string;
  
  // Orders generated in this encounter
  orderIds: string[];
  
  // Status
  status: 'Draft' | 'In-Progress' | 'Completed' | 'Signed';
  
  // Audit
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  signedBy?: string;
  signedAt?: string;
}

// ==================== ORDER SYSTEM ====================

export type OrderType = 
  | 'Laboratory'
  | 'Radiology'
  | 'Pharmacy'
  | 'Procedure'
  | 'Surgery'
  | 'Nursing'
  | 'Diet'
  | 'Consultation';

export type OrderStatus = 
  | 'Draft'
  | 'Ordered'        // Doctor ordered
  | 'Acknowledged'   // Department received
  | 'In-Progress'    // Being processed
  | 'Completed'      // Service done
  | 'Resulted'       // Results published
  | 'Verified'       // Verified by senior
  | 'Cancelled'
  | 'Rejected';

export type OrderPriority = 'Routine' | 'Urgent' | 'STAT' | 'ASAP';

export interface Order {
  id: string; // Order ID (e.g., "ORD000001")
  
  // Links
  patientId: string;
  visitId: string;
  encounterId: string;
  
  // Order Details
  type: OrderType;
  serviceId: string; // Link to Service master
  serviceName: string; // Denormalized
  
  // Who & When
  orderedBy: string; // Doctor ID
  orderedAt: string; // ISO datetime
  department: string; // Fulfilling department
  
  // Priority & Instructions
  priority: OrderPriority;
  clinicalNotes?: string;
  specialInstructions?: string;
  
  // Status Tracking
  status: OrderStatus;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  completedBy?: string;
  completedAt?: string;
  
  // Results (for Lab/Radiology)
  resultData?: any; // JSON structure based on test type
  resultAttachments?: string[]; // URLs to reports
  resultedBy?: string;
  resultedAt?: string;
  
  // Verification
  verifiedBy?: string;
  verifiedAt?: string;
  
  // Financial
  quantity: number;
  unitPrice?: number;
  totalPrice?: number;
  billingStatus: 'Pending' | 'Billed' | 'Paid' | 'Cancelled';
  invoiceId?: string;
  
  // Audit
  createdAt: string;
  updatedAt: string;
  cancelledBy?: string;
  cancelledAt?: string;
  cancellationReason?: string;
}

// ==================== SERVICES & BILLING ====================

export type ServiceCategory = 
  | 'Consultation'
  | 'Laboratory'
  | 'Radiology'
  | 'Procedure'
  | 'Surgery'
  | 'Bed Charges'
  | 'Pharmacy'
  | 'Consumables'
  | 'Other';

export interface Service {
  id: string;
  code: string; // Unique service code
  name: string;
  category: ServiceCategory;
  departmentId: string;
  
  // Pricing
  basePrice: number;
  discount?: number;
  taxRate?: number;
  
  // Configuration
  isActive: boolean;
  requiresApproval: boolean;
  
  // Metadata
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string; // Invoice ID (e.g., "INV000001")
  invoiceNumber: string; // Human-readable (e.g., "INV/2025/000001")
  
  // Links
  patientId: string;
  visitId: string;
  
  // Invoice Details
  invoiceDate: string;
  dueDate?: string;
  
  // Line Items
  items: InvoiceItem[];
  
  // Amounts
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  totalAmount: number;
  
  // Payment Status
  status: 'Draft' | 'Pending' | 'Partial' | 'Paid' | 'Cancelled' | 'Refunded';
  paidAmount: number;
  balanceAmount: number;
  
  // Payment Info
  paymentIds: string[];
  
  // Audit
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  cancelledBy?: string;
  cancelledAt?: string;
}

export interface InvoiceItem {
  id: string;
  serviceId: string;
  serviceName: string;
  orderId?: string; // Link to order if service was ordered
  
  quantity: number;
  unitPrice: number;
  discountPercent?: number;
  discountAmount?: number;
  taxPercent?: number;
  taxAmount?: number;
  totalAmount: number;
  
  performedBy?: string;
  performedAt?: string;
}

export interface Payment {
  id: string; // Payment ID (e.g., "PAY000001")
  receiptNumber: string; // Receipt number
  
  // Links
  patientId: string;
  invoiceId: string;
  
  // Payment Details
  paymentDate: string;
  amount: number;
  
  paymentMethod: 'Cash' | 'Card' | 'UPI' | 'Online' | 'Cheque' | 'Insurance';
  
  // Method-specific details
  transactionId?: string;
  cardLast4?: string;
  chequeNumber?: string;
  bankName?: string;
  
  // Status
  status: 'Pending' | 'Completed' | 'Failed' | 'Refunded';
  
  // Audit
  receivedBy: string;
  createdAt: string;
  refundedAt?: string;
  refundReason?: string;
}

// ==================== STOCK & INVENTORY ====================

export type StockCategory = 
  | 'Medicine'
  | 'Consumable'
  | 'Surgical'
  | 'Laboratory'
  | 'Radiology'
  | 'General';

export interface StockItem {
  id: string;
  itemCode: string;
  name: string;
  genericName?: string;
  
  category: StockCategory;
  unit: string; // 'tablet', 'ml', 'piece', etc.
  
  // Inventory
  currentStock: number;
  reorderLevel: number;
  maxStockLevel?: number;
  
  // Pricing
  purchasePrice: number;
  sellingPrice: number;
  
  // Storage
  storageLocation?: string;
  requiresRefrigeration?: boolean;
  
  // Metadata
  manufacturer?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface StockBatch {
  id: string;
  stockItemId: string;
  
  batchNumber: string;
  expiryDate: string;
  
  quantity: number;
  remainingQuantity: number;
  
  purchasePrice: number;
  sellingPrice: number;
  
  supplierId?: string;
  purchaseDate: string;
  
  status: 'Active' | 'Expired' | 'Depleted' | 'Quarantined';
}

export interface StockTransaction {
  id: string;
  stockItemId: string;
  batchId?: string;
  
  type: 'Purchase' | 'Dispense' | 'Return' | 'Adjustment' | 'Transfer' | 'Wastage';
  
  quantity: number;
  balanceAfter: number;
  
  // Context
  orderId?: string;
  patientId?: string;
  
  reason?: string;
  
  // Audit
  performedBy: string;
  performedAt: string;
}

// ==================== IPD & BED MANAGEMENT ====================

export type BedStatus = 'Available' | 'Occupied' | 'Reserved' | 'Maintenance' | 'Blocked';

export interface Ward {
  id: string;
  code: string;
  name: string;
  
  departmentId: string;
  floor: number;
  
  bedCount: number;
  availableBeds: number;
  
  wardType: 'General' | 'Private' | 'ICU' | 'NICU' | 'HDU' | 'Isolation';
  
  dailyCharges: number;
  
  isActive: boolean;
}

export interface Bed {
  id: string;
  bedNumber: string;
  
  wardId: string;
  wardName: string; // Denormalized
  
  bedType: 'General' | 'Private' | 'Semi-Private' | 'ICU' | 'Ventilator';
  
  status: BedStatus;
  
  currentPatientId?: string;
  currentAdmissionId?: string;
  
  dailyCharges: number;
  
  isActive: boolean;
}

export interface Admission {
  id: string; // Admission ID (e.g., "ADM000001")
  
  // Links
  patientId: string;
  visitId: string;
  
  // Admission Details
  admissionDate: string;
  admittingDoctorId: string;
  departmentId: string;
  
  // Bed Assignment
  bedId: string;
  wardId: string;
  
  // Clinical
  admissionReason: string;
  provisionalDiagnosis: string;
  
  // Discharge
  status: 'Active' | 'Discharged' | 'Transferred' | 'Deceased';
  dischargeDate?: string;
  dischargeSummary?: string;
  finalDiagnosis?: string;
  dischargeAdvice?: string;
  
  // Billing
  totalStayDays?: number;
  bedCharges?: number;
  
  // Audit
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// ==================== OPERATION THEATRE ====================

export type SurgeryStatus = 
  | 'Requested'
  | 'Scheduled'
  | 'Pre-Op-Check'
  | 'In-Progress'
  | 'Completed'
  | 'Post-Op-Care'
  | 'Cancelled';

export interface Surgery {
  id: string;
  
  // Links
  patientId: string;
  visitId: string;
  admissionId?: string;
  
  // Surgery Details
  surgeryName: string;
  surgeryCode?: string;
  procedureType: 'Elective' | 'Emergency';
  
  // Scheduling
  requestedDate: string;
  scheduledDate?: string;
  startTime?: string;
  endTime?: string;
  duration?: number; // minutes
  
  otRoomId?: string;
  otTableNumber?: string;
  
  // Team
  primarySurgeon: string;
  assistingSurgeons?: string[];
  anesthetist?: string;
  nurses?: string[];
  
  // Clinical
  preOpDiagnosis: string;
  postOpDiagnosis?: string;
  
  anesthesiaType?: 'General' | 'Spinal' | 'Epidural' | 'Local' | 'Sedation';
  
  // Consumables & Implants
  consumablesUsed?: {
    itemId: string;
    itemName: string;
    quantity: number;
    batchId?: string;
  }[];
  
  implantsUsed?: {
    itemId: string;
    itemName: string;
    quantity: number;
    batchId?: string;
  }[];
  
  // Documentation
  operativeNotes?: string;
  complications?: string;
  bloodLoss?: number; // ml
  
  // Status
  status: SurgeryStatus;
  
  // Audit
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// ==================== LABOUR & CHILDBIRTH ====================

export type LabourStatus = 
  | 'Antenatal'
  | 'Admitted'
  | 'In-Labour'
  | 'Delivery'
  | 'Post-Partum'
  | 'Discharged';

export interface LabourCase {
  id: string; // Labour Case ID (e.g., "LAB000001")
  
  // Mother (existing patient)
  motherId: string;
  motherVisitId: string;
  
  // Baby (will be created at birth)
  babyId?: string;
  babyVisitId?: string;
  
  // Pregnancy Details
  gravida: number; // Total pregnancies
  para: number; // Deliveries > 20 weeks
  lmp: string; // Last Menstrual Period
  edd: string; // Expected Date of Delivery
  gestationalAge: number; // weeks
  
  // Admission
  admissionDate: string;
  admissionReason: string;
  
  // Labour Progress
  status: LabourStatus;
  labourStartTime?: string;
  deliveryTime?: string;
  
  // Delivery Details
  deliveryType?: 'Normal' | 'Assisted' | 'C-Section' | 'Forceps' | 'Vacuum';
  deliveryOutcome?: 'Live Birth' | 'Still Birth' | 'Neonatal Death';
  
  // Baby Details (at birth)
  babyGender?: 'Male' | 'Female';
  birthWeight?: number; // grams
  apgarScore1Min?: number;
  apgarScore5Min?: number;
  
  // Complications
  maternalComplications?: string;
  fetalComplications?: string;
  
  // Partograph Data (stored as JSON)
  partographData?: any;
  
  // Discharge
  motherDischargeDate?: string;
  babyDischargeDate?: string;
  
  // Audit
  attendingDoctor: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface PartographEntry {
  id: string;
  labourCaseId: string;
  
  recordedAt: string;
  hoursInLabour: number;
  
  // Fetal Monitoring
  fetalHeartRate?: number;
  membranes?: 'Intact' | 'Ruptured';
  liquorColor?: 'Clear' | 'Meconium' | 'Blood-Stained';
  moulding?: 'None' | '+' | '++' | '+++';
  
  // Maternal Monitoring
  cervicalDilation?: number; // cm
  cervicalEffacement?: number; // %
  descentOfHead?: number; // Station -5 to +5
  contractions?: {
    frequency: number; // per 10 min
    duration: number; // seconds
    intensity: 'Mild' | 'Moderate' | 'Strong';
  };
  
  // Vitals
  bloodPressure?: { systolic: number; diastolic: number };
  pulse?: number;
  temperature?: number;
  
  // Medications/Interventions
  oxytocin?: boolean;
  analgesics?: string;
  
  recordedBy: string;
}

// ==================== APPOINTMENTS & QUEUE ====================

export type AppointmentStatus = 
  | 'Scheduled'
  | 'Confirmed'
  | 'Checked-In'
  | 'In-Consultation'
  | 'Completed'
  | 'No-Show'
  | 'Cancelled'
  | 'Rescheduled';

export interface Appointment {
  id: string;
  appointmentNumber: string;
  
  // Patient & Visit
  patientId: string;
  visitId?: string; // Created when checked in
  
  // Schedule
  appointmentDate: string;
  appointmentTime: string;
  duration: number; // minutes
  
  // Doctor & Location
  doctorId: string;
  doctorName: string; // Denormalized
  departmentId: string;
  locationId?: string;
  
  // Type
  type: 'New' | 'Follow-Up' | 'Routine' | 'Emergency';
  
  // Reason
  reasonForVisit?: string;
  chiefComplaint?: string;
  
  // Status
  status: AppointmentStatus;
  
  // Queue Management
  tokenNumber?: string;
  queuePosition?: number;
  estimatedWaitTime?: number; // minutes
  
  // Timestamps
  bookedAt: string;
  confirmedAt?: string;
  checkedInAt?: string;
  consultationStartedAt?: string;
  consultationEndedAt?: string;
  
  // Audit
  bookedBy: string;
  createdAt: string;
  updatedAt: string;
  cancelledAt?: string;
  cancellationReason?: string;
}

// ==================== DEPARTMENTS & LOCATIONS ====================

export interface Department {
  id: string;
  code: string;
  name: string;
  
  type: 'Clinical' | 'Diagnostic' | 'Support' | 'Administrative';
  
  headOfDepartment?: string;
  
  isActive: boolean;
  createdAt: string;
}

export interface Location {
  id: string;
  code: string;
  name: string;
  
  type: 'OPD' | 'IPD' | 'OT' | 'Lab' | 'Radiology' | 'Pharmacy' | 'Emergency';
  
  departmentId: string;
  floor?: number;
  building?: string;
  
  isActive: boolean;
}

// ==================== AUDIT & SYSTEM ====================

export interface AuditLog {
  id: string;
  
  entityType: string; // 'Patient', 'Visit', 'Order', etc.
  entityId: string;
  
  action: 'Create' | 'Update' | 'Delete' | 'View' | 'Sign' | 'Verify' | 'Cancel';
  
  // Changes
  previousValue?: any;
  newValue?: any;
  
  // Context
  userId: string;
  userName: string;
  ipAddress?: string;
  
  timestamp: string;
}

// ==================== WORKFLOW STATE MACHINES ====================

export const VisitWorkflow = {
  'Registered': ['In-Progress', 'Cancelled'],
  'In-Progress': ['Completed', 'Cancelled'],
  'Completed': ['Billed', 'Cancelled'],
  'Billed': ['Discharged'],
  'Discharged': [],
  'Cancelled': [],
} as const;

export const OrderWorkflow = {
  'Draft': ['Ordered', 'Cancelled'],
  'Ordered': ['Acknowledged', 'Cancelled'],
  'Acknowledged': ['In-Progress', 'Rejected', 'Cancelled'],
  'In-Progress': ['Completed', 'Cancelled'],
  'Completed': ['Resulted', 'Verified'],
  'Resulted': ['Verified'],
  'Verified': [],
  'Cancelled': [],
  'Rejected': [],
} as const;

export const InvoiceWorkflow = {
  'Draft': ['Pending', 'Cancelled'],
  'Pending': ['Partial', 'Paid', 'Cancelled'],
  'Partial': ['Paid', 'Cancelled'],
  'Paid': ['Refunded'],
  'Cancelled': [],
  'Refunded': [],
} as const;
