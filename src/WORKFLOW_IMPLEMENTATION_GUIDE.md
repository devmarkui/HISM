# Hospital Information Management System (HIMS)
## Complete Workflow Implementation Guide

---

## 🎯 **CORE DESIGN PRINCIPLES**

### 1. Single Master Patient Record
- **One Patient = One Unique ID** (UHID)
- All visits, encounters, orders linked to single patient record
- No duplicate patient entries
- Permanent medical history

### 2. Order-Driven Workflows
- All services start with an **Order**
- Orders track: Lab tests, Medications, Procedures, Imaging, Consultations
- Order lifecycle: `Draft → Ordered → Acknowledged → In-Progress → Completed → Resulted → Verified`
- Orders automatically trigger billing

### 3. Clinical-Financial Separation
- **Clinical workflow** independent of payment status
- Doctors order services based on medical need
- Billing happens **after** service completion
- Invoice generation separate from clinical documentation

### 4. Complete Audit Trail
- Every action logged with: Who, What, When, Why
- Immutable audit logs
- Track all status changes
- Regulatory compliance ready

---

## 📋 **CORE ENTITIES & RELATIONSHIPS**

```
Patient (Master Record)
  └─── Visit (Each hospital encounter)
         ├─── Encounter (Clinical consultation)
         │      └─── Orders (Services ordered)
         │             └─── Results (Lab/Radiology results)
         ├─── Admission (IPD only)
         │      └─── Bed Assignment
         ├─── Surgery (OT procedures)
         ├─── Labour Case (Maternity)
         └─── Invoice (Billing)
                └─── Payments (Cashier)
```

---

## 🔄 **WORKFLOW IMPLEMENTATIONS**

### **1. PATIENT REGISTRATION & RECEPTION**

#### **Workflow Steps:**
```
Patient Arrival → Search Existing → Not Found? → Register New → 
Generate UHID → Create Visit → Assign Department → Generate Token
```

#### **Implementation:**

**File**: `/services/workflow-service.ts`

```typescript
// Step 1: Search existing patient
const searchResults = searchPatient(phone, name);

// Step 2: If not found, register new
if (!searchResults.found) {
  const result = WorkflowService.createPatientWorkflow({
    firstName: 'John',
    lastName: 'Doe',
    phone: '+91-9876543210',
    gender: 'Male',
    dateOfBirth: '1985-05-15',
    age: 39,
  });
  
  if (result.success) {
    const patient = result.patient;
    // Patient created with unique UHID
  }
}

// Step 3: Create Visit
const visitResult = WorkflowService.createVisitWorkflow(
  patient.id,
  'OPD', // Visit type
  'CARDIOLOGY', // Department
  'Chest pain for 2 days' // Chief complaint
);

if (visitResult.success) {
  const visit = visitResult.visit;
  // Visit created with token number for OPD
  console.log(`Token: ${visit.tokenNumber}`);
}
```

#### **Business Rules:**
- ✅ Phone number mandatory
- ✅ UHID auto-generated (unique globally)
- ✅ Patient ID follows format: P000001
- ✅ OPD visits get token number automatically
- ✅ Emergency visits skip queue

---

### **2. APPOINTMENTS & QUEUE MANAGEMENT**

#### **Workflow Steps:**
```
Doctor Schedule → Patient Books → Time Slot Assigned → 
Confirmation Sent → Patient Checks In → Queue Entry → 
Doctor Calls → In Consultation → Completed
```

#### **Appointment States:**
| Status | Meaning | Next Action |
|--------|---------|-------------|
| `Scheduled` | Booked, not yet arrived | Check-in |
| `Confirmed` | Patient confirmed attendance | Check-in |
| `Checked-In` | Patient arrived, waiting | Start consultation |
| `In-Consultation` | Doctor consulting | Complete |
| `Completed` | Consultation done | Billing |
| `No-Show` | Patient didn't arrive | Cancel/Reschedule |
| `Cancelled` | Appointment cancelled | - |

#### **Implementation:**

```typescript
// Book appointment
const appointment: Appointment = {
  id: 'APT000001',
  appointmentNumber: 'APT/2025/01/00001',
  patientId: 'P000001',
  appointmentDate: '2025-01-30',
  appointmentTime: '10:00',
  duration: 15,
  doctorId: 'DOC001',
  doctorName: 'Dr. Smith',
  departmentId: 'CARDIOLOGY',
  type: 'New',
  reasonForVisit: 'Chest pain evaluation',
  status: 'Scheduled',
  bookedAt: new Date().toISOString(),
  bookedBy: 'RECEPTION',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

// When patient arrives - Check in
const checkInResult = WorkflowService.checkInAppointment(
  appointment,
  appointment.patientId
);

if (checkInResult.success) {
  const visit = checkInResult.visit;
  // Visit created, patient in queue
  
  // Update appointment status
  appointment.status = 'Checked-In';
  appointment.visitId = visit.id;
  appointment.checkedInAt = new Date().toISOString();
}
```

---

### **3. OPD CONSULTATION WORKFLOW**

#### **Workflow Steps:**
```
Visit Created → Encounter Started → Record Vitals → 
Clinical Examination → Diagnosis → Create Orders (Lab/Pharmacy/Imaging) → 
Clinical Notes → Sign Encounter → Billing
```

#### **Implementation:**

```typescript
// Step 1: Start encounter
const encounter: Encounter = {
  id: 'ENC000001',
  visitId: visit.id,
  patientId: patient.id,
  doctorId: 'DOC001',
  departmentId: 'CARDIOLOGY',
  encounterDate: new Date().toISOString(),
  encounterType: 'Initial',
  chiefComplaint: 'Chest pain for 2 days',
  
  // Vitals
  vitals: {
    bloodPressure: { systolic: 140, diastolic: 90 },
    pulse: 85,
    temperature: 98.6,
    oxygenSaturation: 98,
    weight: 75,
    height: 170,
    bmi: 26.0,
  },
  
  // Examination
  generalExamination: 'Patient conscious, oriented',
  systemicExamination: 'CVS: S1 S2 normal, no murmur',
  
  // Diagnosis
  provisionalDiagnosis: 'Rule out Angina',
  
  orderIds: [],
  status: 'In-Progress',
  
  createdBy: 'DOC001',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

// Step 2: Create Orders (Lab tests, medications, etc.)
const labOrderResult = WorkflowService.createOrder(
  patient.id,
  visit.id,
  encounter.id,
  'Laboratory',
  'TEST001',
  'ECG',
  'DOC001',
  'LABORATORY',
  'STAT',
  'Rule out MI'
);

const pharmacyOrderResult = WorkflowService.createOrder(
  patient.id,
  visit.id,
  encounter.id,
  'Pharmacy',
  'MED001',
  'Aspirin 75mg',
  'DOC001',
  'PHARMACY',
  'Routine',
  'Once daily for 30 days'
);

// Add order IDs to encounter
encounter.orderIds.push(labOrderResult.order!.id);
encounter.orderIds.push(pharmacyOrderResult.order!.id);

// Step 3: Complete encounter
encounter.status = 'Completed';
encounter.finalDiagnosis = 'Stable Angina';
encounter.advice = 'Low salt diet, regular exercise';
encounter.followUpDate = '2025-02-15';

// Step 4: Sign encounter
encounter.status = 'Signed';
encounter.signedBy = 'DOC001';
encounter.signedAt = new Date().toISOString();
```

---

### **4. LABORATORY WORKFLOW**

#### **Workflow Steps:**
```
Order Received → Sample Collection → Barcode Label → 
Processing → Enter Results → Verify (Senior) → 
Publish to Doctor → Billing Trigger
```

#### **Order Status Flow:**
```
Ordered → Acknowledged (Sample collected) → In-Progress (Testing) → 
Resulted (Results entered) → Verified (QC approved)
```

#### **Implementation:**

```typescript
const labOrder = labOrderResult.order!;

// Step 1: Lab receives order
const collectResult = WorkflowService.processLabOrder(labOrder, 'collect');
if (collectResult.success) {
  labOrder.status = collectResult.newStatus!; // 'Acknowledged'
  labOrder.acknowledgedBy = 'LAB_TECH_001';
  labOrder.acknowledgedAt = new Date().toISOString();
}

// Step 2: Start processing
const processResult = WorkflowService.processLabOrder(labOrder, 'process');
if (processResult.success) {
  labOrder.status = processResult.newStatus!; // 'In-Progress'
}

// Step 3: Enter results
const resultData = {
  testName: 'ECG',
  findings: {
    rate: 75,
    rhythm: 'Sinus',
    axis: 'Normal',
    interpretation: 'Normal ECG',
  },
  interpretation: 'No acute ST-T changes',
  reportedBy: 'DR_PATHOLOGIST_001',
};

const resultResult = WorkflowService.processLabOrder(labOrder, 'result');
if (resultResult.success) {
  labOrder.status = resultResult.newStatus!; // 'Resulted'
  labOrder.resultData = resultData;
  labOrder.resultedBy = 'LAB_TECH_001';
  labOrder.resultedAt = new Date().toISOString();
}

// Step 4: Verify results (Senior pathologist)
const verifyResult = WorkflowService.processLabOrder(labOrder, 'verify');
if (verifyResult.success) {
  labOrder.status = verifyResult.newStatus!; // 'Verified'
  labOrder.verifiedBy = 'DR_PATHOLOGIST_SENIOR';
  labOrder.verifiedAt = new Date().toISOString();
}

// Step 5: Auto-trigger billing
labOrder.billingStatus = 'Pending'; // Ready to bill
```

---

### **5. PHARMACY & STOCK WORKFLOW**

#### **Workflow Steps:**
```
Prescription Order → Stock Check → Batch Selection (FEFO) → 
Expiry Validation → Dispense → Stock Deduction → 
Patient Counseling → Billing Trigger
```

#### **FEFO Logic**: First Expiry, First Out
- Always dispense batch expiring soonest
- Block expired batches automatically
- Alert for batches expiring <30 days

#### **Implementation:**

```typescript
const pharmacyOrder = pharmacyOrderResult.order!;

// Step 1: Fetch available stock batches
const stockBatches: StockBatch[] = [
  {
    id: 'BATCH001',
    stockItemId: 'MED001',
    batchNumber: 'ASP2025001',
    expiryDate: '2026-12-31',
    quantity: 1000,
    remainingQuantity: 500,
    purchasePrice: 5.00,
    sellingPrice: 8.00,
    purchaseDate: '2025-01-01',
    status: 'Active',
  },
  {
    id: 'BATCH002',
    stockItemId: 'MED001',
    batchNumber: 'ASP2025002',
    expiryDate: '2025-06-30', // Expiring sooner - use this
    quantity: 500,
    remainingQuantity: 200,
    purchasePrice: 5.00,
    sellingPrice: 8.00,
    purchaseDate: '2024-12-01',
    status: 'Active',
  },
];

// Step 2: Validate and select batch
const dispenseResult = WorkflowService.validatePharmacyDispense(
  pharmacyOrder,
  stockBatches
);

if (!dispenseResult.success) {
  console.error(dispenseResult.error); // 'Insufficient stock' or 'Expired'
} else {
  const selectedBatch = dispenseResult.batch!;
  
  // Step 3: Dispense and update stock
  selectedBatch.remainingQuantity -= pharmacyOrder.quantity;
  
  // Step 4: Create stock transaction
  const stockTransaction: StockTransaction = {
    id: 'STX000001',
    stockItemId: selectedBatch.stockItemId,
    batchId: selectedBatch.id,
    type: 'Dispense',
    quantity: pharmacyOrder.quantity,
    balanceAfter: selectedBatch.remainingQuantity,
    orderId: pharmacyOrder.id,
    patientId: patient.id,
    performedBy: 'PHARMACIST_001',
    performedAt: new Date().toISOString(),
  };
  
  // Step 5: Update order
  pharmacyOrder.status = 'Completed';
  pharmacyOrder.completedBy = 'PHARMACIST_001';
  pharmacyOrder.completedAt = new Date().toISOString();
  pharmacyOrder.unitPrice = selectedBatch.sellingPrice;
  pharmacyOrder.totalPrice = selectedBatch.sellingPrice * pharmacyOrder.quantity;
  pharmacyOrder.billingStatus = 'Pending'; // Ready to bill
}
```

---

### **6. BILLING & CASHIER WORKFLOW**

#### **Workflow Steps:**
```
Services Completed → Generate Invoice → 
Show to Patient → Collect Payment → 
Generate Receipt → Update Ledger → Allow Discharge
```

#### **Business Rules:**
- ✅ Only bill **completed** services
- ✅ All orders must be in: `Completed`, `Resulted`, or `Verified` status
- ✅ Invoice generated **after** clinical work done
- ✅ Partial payments allowed
- ✅ Cannot discharge without full payment (configurable)

#### **Implementation:**

```typescript
// Step 1: Collect all completed orders for this visit
const completedOrders: Order[] = [
  labOrder,        // Status: 'Verified'
  pharmacyOrder,   // Status: 'Completed'
];

// Step 2: Generate invoice
const invoiceResult = WorkflowService.createInvoiceFromOrders(
  patient.id,
  visit.id,
  completedOrders
);

if (!invoiceResult.success) {
  console.error(invoiceResult.error); // e.g., "2 orders not completed"
} else {
  const invoice = invoiceResult.invoice!;
  
  console.log(`Invoice: ${invoice.invoiceNumber}`);
  console.log(`Total Amount: ₹${invoice.totalAmount}`);
  
  // Step 3: Collect payment
  const paymentResult = WorkflowService.processPayment(
    invoice,
    invoice.totalAmount, // Full payment
    'Cash',
    'CASHIER_001'
  );
  
  if (paymentResult.success) {
    const payment = paymentResult.payment!;
    const updatedInvoice = paymentResult.updatedInvoice!;
    
    console.log(`Receipt: ${payment.receiptNumber}`);
    console.log(`Invoice Status: ${updatedInvoice.status}`); // 'Paid'
    
    // Step 4: Update visit
    visit.status = 'Billed';
    
    // Step 5: Patient can now be discharged
    visit.status = 'Discharged';
  }
}
```

---

### **7. IPD / INPATIENT WORKFLOW**

#### **Workflow Steps:**
```
Admission Decision → Bed Allocation → Patient Admission → 
Daily Care (Orders, Vitals, Nursing) → Discharge Plan → 
Final Billing → Discharge Summary → Patient Leaves
```

#### **Implementation:**

```typescript
// Step 1: Create admission
const admissionResult = WorkflowService.createAdmission(
  patient.id,
  visit.id,
  'BED_A101', // Bed ID
  'WARD_A', // Ward ID
  'DOC001', // Admitting doctor
  'CARDIOLOGY',
  'Unstable angina, needs monitoring',
  'Acute coronary syndrome'
);

const admission = admissionResult.admission!;

// Step 2: Daily care - create orders
const nursingSheetsOrders = [
  // Vital monitoring every 4 hours
  WorkflowService.createOrder(
    patient.id,
    visit.id,
    'ENC_IPD_001',
    'Nursing',
    'VITAL_CHECK',
    'Vital Signs Monitoring',
    'DOC001',
    'NURSING',
    'Routine',
    'Q4H'
  ),
  
  // IV medications
  WorkflowService.createOrder(
    patient.id,
    visit.id,
    'ENC_IPD_001',
    'Pharmacy',
    'MED_IV_001',
    'Heparin IV',
    'DOC001',
    'PHARMACY',
    'STAT'
  ),
];

// Step 3: Calculate bed charges (daily)
const stayDays = 3;
const bedCharges = stayDays * 1500; // ₹1500 per day

admission.totalStayDays = stayDays;
admission.bedCharges = bedCharges;

// Step 4: Check discharge eligibility
const pendingOrders = nursingSheetsOrders.filter(
  o => !['Completed', 'Verified'].includes(o.order!.status)
);

const dischargeCheck = BusinessRules.canDischarge(
  visit,
  pendingOrders,
  invoice
);

if (!dischargeCheck.canDischarge) {
  console.log('Cannot discharge:', dischargeCheck.reasons);
  // Output: ['2 orders pending', 'Outstanding balance: ₹45,000']
} else {
  // Step 5: Discharge patient
  admission.status = 'Discharged';
  admission.dischargeDate = new Date().toISOString();
  admission.finalDiagnosis = 'Stable angina, controlled';
  admission.dischargeAdvice = '1. Continue medications\n2. Follow-up in 1 week\n3. Cardiac rehab program';
  
  visit.status = 'Discharged';
}
```

---

### **8. OPERATION THEATRE (OT) WORKFLOW**

#### **Workflow Steps:**
```
Surgery Request → OT Scheduling → Pre-op Checklist → 
Anesthesia → Surgery Start → Intra-op Notes → 
Surgery Complete → Post-op Care → Consumables Billing → Recovery
```

#### **Implementation:**

```typescript
// Step 1: Request surgery
const surgeryResult = WorkflowService.scheduleSurgery(
  patient.id,
  visit.id,
  'Laparoscopic Cholecystectomy',
  'Elective',
  'DR_SURGEON_001',
  'Cholelithiasis with chronic cholecystitis',
  '2025-02-05T09:00:00' // Scheduled date/time
);

const surgery = surgeryResult.surgery!;

// Step 2: Pre-op checklist (before surgery)
surgery.status = 'Pre-Op-Check';
// Checklist: Consent signed, NPO confirmed, Pre-op meds given, etc.

// Step 3: Surgery starts
surgery.status = 'In-Progress';
surgery.startTime = new Date().toISOString();

// Step 4: Record consumables used
surgery.consumablesUsed = [
  {
    itemId: 'SURG_CONS_001',
    itemName: 'Surgical Gloves (Pair)',
    quantity: 3,
    batchId: 'BATCH_GLOVE_001',
  },
  {
    itemId: 'SURG_CONS_002',
    itemName: 'Suture 2-0 Vicryl',
    quantity: 2,
    batchId: 'BATCH_SUTURE_001',
  },
];

surgery.implantsUsed = [
  {
    itemId: 'IMPLANT_001',
    itemName: 'Surgical Mesh',
    quantity: 1,
    batchId: 'BATCH_MESH_001',
  },
];

// Step 5: Surgery completed
surgery.status = 'Completed';
surgery.endTime = new Date().toISOString();
surgery.duration = 120; // 2 hours
surgery.postOpDiagnosis = 'Cholelithiasis with chronic cholecystitis - Resolved';
surgery.operativeNotes = 'Laparoscopic cholecystectomy performed successfully...';
surgery.bloodLoss = 50; // ml
surgery.complications = 'None';

// Step 6: Create billing orders for consumables
surgery.consumablesUsed.forEach(item => {
  WorkflowService.createOrder(
    patient.id,
    visit.id,
    'ENC_SURGERY_001',
    'Consumables',
    item.itemId,
    item.itemName,
    surgery.primarySurgeon,
    'OT',
    'Routine'
  );
});

// Step 7: Post-op care
surgery.status = 'Post-Op-Care';
// Patient moves to recovery room / ICU
```

---

### **9. LABOUR & CHILDBIRTH WORKFLOW**

#### **Workflow Steps:**
```
Antenatal Care → Labour Admission → Active Labour → 
Partograph Monitoring → Delivery → Newborn Registration → 
Mother-Baby Link → Post-partum Care → Dual Discharge
```

#### **Mother-Baby Logic:**
- **Mother and Baby = Two separate patients**
- Linked permanently through **Labour Case ID**
- Both have own medical records
- Billing can be separate or combined
- Both must be discharged (dual discharge)

#### **Implementation:**

```typescript
// Step 1: Admit mother in labour
const labourResult = WorkflowService.createLabourCase(
  motherPatient.id,
  motherVisit.id,
  2, // Gravida (2nd pregnancy)
  1, // Para (1 previous delivery)
  '2024-06-15', // LMP
  '2025-03-22', // EDD
  38, // Gestational age (weeks)
  'DR_OBSTETRICIAN_001'
);

const labourCase = labourResult.labourCase!;

// Step 2: Monitor labour progress (Partograph)
const partographEntries: PartographEntry[] = [];

// Entry every hour
for (let hour = 0; hour < 8; hour++) {
  partographEntries.push({
    id: `PARTO_${hour}`,
    labourCaseId: labourCase.id,
    recordedAt: new Date(Date.now() + hour * 3600000).toISOString(),
    hoursInLabour: hour,
    
    // Fetal monitoring
    fetalHeartRate: 140 + Math.random() * 10,
    membranes: hour < 4 ? 'Intact' : 'Ruptured',
    liquorColor: 'Clear',
    
    // Maternal progress
    cervicalDilation: Math.min(2 + hour * 1.2, 10), // cm
    cervicalEffacement: Math.min(50 + hour * 6, 100), // %
    descentOfHead: -3 + hour * 0.5, // Station
    
    contractions: {
      frequency: Math.min(2 + hour * 0.5, 5),
      duration: 40 + hour * 2,
      intensity: hour < 3 ? 'Mild' : hour < 6 ? 'Moderate' : 'Strong',
    },
    
    bloodPressure: { systolic: 120, diastolic: 80 },
    pulse: 75,
    temperature: 37.0,
    
    recordedBy: 'NURSE_001',
  });
}

labourCase.partographData = partographEntries;

// Step 3: Delivery
labourCase.status = 'Delivery';
labourCase.labourStartTime = partographEntries[0].recordedAt;
labourCase.deliveryTime = new Date().toISOString();
labourCase.deliveryType = 'Normal';
labourCase.deliveryOutcome = 'Live Birth';

// Step 4: Create baby patient
const babyResult = WorkflowService.createNewbornPatient(
  labourCase,
  motherPatient,
  'Male',
  3200, // grams
  8, // Apgar 1 min
  9  // Apgar 5 min
);

const babyPatient = babyResult.babyPatient!;

// Step 5: Link baby to labour case
labourCase.babyId = babyPatient.id;
labourCase.babyGender = 'Male';
labourCase.birthWeight = 3200;
labourCase.apgarScore1Min = 8;
labourCase.apgarScore5Min = 9;

// Step 6: Create baby visit
const babyVisitResult = WorkflowService.createVisitWorkflow(
  babyPatient.id,
  'IPD',
  'NICU', // Or postnatal ward
  'Newborn - Normal delivery'
);

const babyVisit = babyVisitResult.visit!;
labourCase.babyVisitId = babyVisit.id;

// Step 7: Post-partum monitoring
labourCase.status = 'Post-Partum';

// Step 8: Dual discharge (both mother and baby must be discharged)
labourCase.motherDischargeDate = '2025-01-30T10:00:00';
labourCase.babyDischargeDate = '2025-01-30T10:00:00';
labourCase.status = 'Discharged';

motherVisit.status = 'Discharged';
babyVisit.status = 'Discharged';
```

---

## 🔐 **AUDIT TRAIL IMPLEMENTATION**

### **What to Log:**
```typescript
// Log every critical action
const auditLog = WorkflowService.createAuditLog(
  'Visit',              // Entity type
  visit.id,             // Entity ID
  'Update',             // Action
  'DOC001',             // User ID
  'Dr. Smith',          // User name
  { status: 'Registered' },  // Previous value
  { status: 'In-Progress' }  // New value
);

// Audit logs are immutable - never update/delete
```

### **Actions to Track:**
- Patient registration
- Visit creation
- Order placement
- Status changes
- Result entry
- Payment collection
- Discharge
- Prescription dispense
- Surgery scheduling
- EMR access (view/edit)

---

## ✅ **BUSINESS RULES VALIDATION**

### **Before Creating Visit:**
```typescript
const canCreate = BusinessRules.canCreateVisit(patient);
if (!canCreate) {
  throw new Error('Patient is inactive or deceased');
}
```

### **Before Discharging:**
```typescript
const dischargeCheck = BusinessRules.canDischarge(visit, pendingOrders, invoice);
if (!dischargeCheck.canDischarge) {
  console.log('Discharge blocked:', dischargeCheck.reasons);
  // Show reasons to user
}
```

### **Before Dispensing Stock:**
```typescript
const stockCheck = BusinessRules.canUseStockBatch(batch, quantity);
if (!stockCheck.canUse) {
  throw new Error(stockCheck.reason); // 'Batch expired' or 'Insufficient stock'
}
```

---

## 📊 **DATA INTEGRITY RULES**

### **1. Referential Integrity:**
```
Visit.patientId → Patient.id (Must exist)
Order.visitId → Visit.id (Must exist)
Invoice.visitId → Visit.id (Must exist)
Payment.invoiceId → Invoice.id (Must exist)
```

### **2. Status Consistency:**
```
Visit.status = 'Discharged' → All Orders must be Completed/Verified
Invoice.status = 'Paid' → balanceAmount must be 0
Bed.status = 'Occupied' → Must have currentPatientId
```

### **3. Financial Consistency:**
```
Invoice.totalAmount = sum of all InvoiceItem.totalAmount
Payment.amount <= Invoice.balanceAmount
Invoice.paidAmount = sum of all Payment.amount
```

---

## 🚀 **IMPLEMENTATION CHECKLIST**

### **Phase 1: Core Entities**
- [x] Create type definitions (`/types/core-entities.ts`)
- [x] Create workflow service (`/services/workflow-service.ts`)
- [x] Implement ID generators
- [x] Implement status transition validators

### **Phase 2: Module Updates**
- [ ] Update Patient Management to use Patient entity
- [ ] Update OPD to use Visit/Encounter/Order workflow
- [ ] Update Laboratory to use Order workflow
- [ ] Update Pharmacy to use Order + Stock workflow
- [ ] Update Billing to use Invoice/Payment workflow
- [ ] Update IPD to use Admission workflow
- [ ] Add OT module with Surgery workflow
- [ ] Add Labour module with LabourCase workflow

### **Phase 3: Integration**
- [ ] Connect Calendar to Visit creation
- [ ] Connect Consultation to Order creation
- [ ] Connect Lab results to Order updates
- [ ] Connect Pharmacy to Stock deduction
- [ ] Connect Billing to Order completion
- [ ] Implement audit logging across all modules

### **Phase 4: Business Rules**
- [ ] Implement all BusinessRules validators
- [ ] Add workflow state transition guards
- [ ] Add stock validation in pharmacy
- [ ] Add discharge validation in IPD
- [ ] Add payment validation in billing

---

## 📖 **NEXT STEPS**

1. **Review** this document with your team
2. **Validate** workflows match your hospital processes
3. **Customize** business rules as needed
4. **Implement** one module at a time
5. **Test** thoroughly before deployment
6. **Train** staff on workflows

---

## 📞 **SUPPORT**

For questions or clarifications:
- Review `/types/core-entities.ts` for all data structures
- Review `/services/workflow-service.ts` for workflow implementations
- Refer to specific workflow sections above for examples

---

**Last Updated**: January 29, 2025  
**Version**: 1.0  
**Status**: ✅ Complete Workflow Framework Ready for Implementation
