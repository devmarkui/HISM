# Hospital HIS – Labour & Surgery Module Implementation Guide

## 🎯 **CORE PRINCIPLE**

### **LABOUR ≠ SURGERY**

```
LABOUR = Continuous journey involving Mother AND Baby (linked permanently)
SURGERY = Discrete event involving ONE patient only
```

**CRITICAL RULE**: These modules MUST remain completely separate for:
- ✅ Clinical safety
- ✅ Legal compliance  
- ✅ Accurate reporting
- ✅ Insurance claims
- ✅ Government statistics (maternal mortality, neonatal outcomes, surgical outcomes)

---

## 📋 **SYSTEM ARCHITECTURE**

### **Complete Hospital Flow**

```
┌─────────────────────────────────────────────────────────┐
│                  PATIENT REGISTRATION                    │
│              (Single Master Patient Record)              │
└────────────────────┬────────────────────────────────────┘
                     │
                     ├──→ OPD/Consultation
                     │    └──→ Diagnosis & Orders
                     │
                     ├──→ APPOINTMENTS & QUEUE
                     │    └──→ Scheduling & Wait Management
                     │
          ┌──────────┼──────────┐
          │                     │
    ┌─────▼─────┐        ┌─────▼──────┐
    │  LABOUR   │        │  SURGERY   │
    │  MODULE   │        │   MODULE   │
    └─────┬─────┘        └─────┬──────┘
          │                     │
          │                     │
     ┌────▼────┐           ┌───▼────┐
     │ Mother  │           │ Single │
     │   +     │           │Patient │
     │  Baby   │           │  Only  │
     └────┬────┘           └───┬────┘
          │                     │
          └─────────┬───────────┘
                    │
         ┌──────────▼──────────┐
         │  LABORATORY / PHARMACY │
         │  (Orders & Services)   │
         └──────────┬──────────┘
                    │
         ┌──────────▼──────────┐
         │  BILLING & FINANCE   │
         │  (Invoices/Payments) │
         └──────────┬──────────┘
                    │
         ┌──────────▼──────────┐
         │   DISCHARGE &        │
         │  MEDICAL RECORDS     │
         └─────────────────────┘
```

---

## 🏥 **MODULE DEFINITIONS**

### **1. PATIENT & VISIT MANAGEMENT** (Foundation)

**Purpose**: Central master record for ALL patients

**Entities**:
- `Patient` - One record per person (UHID)
- `Visit` - Each hospital encounter (OPD/IPD/Emergency/Labour)

**Routes**:
- `/patients` - Patient registration and search
- `/patients/:id` - Patient details
- `/patients/:id/visits` - All visits for patient

---

### **2. OPD / CONSULTATION**

**Purpose**: Outpatient consultations and diagnosis

**Workflow**:
```
Patient Check-in → Vitals → Doctor Consultation → 
Diagnosis → Orders (Lab/Pharmacy/Surgery/Labour) → Billing
```

**Routes**:
- `/opd` - OPD queue and consultations
- `/opd/consultation/:patientId` - Active consultation

---

### **3. APPOINTMENTS & QUEUE**

**Purpose**: Scheduling and queue management

**Features**:
- Doctor availability calendars
- Appointment booking
- Token generation
- Queue priority management

**Routes**:
- `/appointments` - Appointment management
- `/opd/calendar-hub` - Calendar system
- `/opd/doctor-calendar-daily` - Daily scheduling

---

### **4. LABOUR & DELIVERY MODULE** ⭐

**Purpose**: Complete maternity care journey

**Key Characteristics**:
- ✅ Involves TWO patients (Mother + Baby)
- ✅ Continuous monitoring (hours to days)
- ✅ Partograph tracking required
- ✅ Permanent mother-baby linkage
- ✅ Dual discharge needed
- ✅ Separate medical records for each

**Workflow**:
```
Antenatal Care → Labour Admission → Active Labour Monitoring → 
Partograph Entries (hourly) → Delivery → Newborn Registration → 
APGAR Scoring → Post-partum Care → Dual Discharge (Mother + Baby)
```

**Sub-Modules**:

#### **4.1 Antenatal Clinic**
- Routine checkups
- Ultrasound scans
- Blood tests
- Risk assessment
- Expected delivery date calculation

#### **4.2 Labour Admission**
- Labour case creation
- Mother's obstetric history (Gravida, Para)
- Gestational age verification
- Initial assessment
- Bed allocation

#### **4.3 Labour Monitoring (Active Labour)**
- **Partograph** - Digital tracking:
  - Cervical dilation (cm)
  - Cervical effacement (%)
  - Descent of head (station)
  - Contractions (frequency, duration, intensity)
  - Fetal heart rate
  - Membrane status
  - Liquor color
  - Maternal vitals (BP, pulse, temp)
- Hourly recordings
- Alert lines for complications
- Decision support (normal vs intervention)

#### **4.4 Delivery Types**
- Normal vaginal delivery
- Assisted delivery (Forceps/Vacuum)
- Caesarean section (C-section)
  - *Note: C-section is recorded in Labour module, NOT Surgery*
  - *Reason: It's part of labour journey, involves baby creation*

#### **4.5 Newborn Registration**
- Automatic baby patient creation
- Birth details:
  - Gender
  - Birth weight
  - APGAR score (1 min, 5 min)
  - Birth time
  - Delivery outcome (Live/Still)
- Mother-baby permanent link via `LabourCase.babyId`

#### **4.6 Post-partum Care**
- Mother recovery monitoring
- Breastfeeding support
- Newborn vitals
- Vaccination schedule
- Complications monitoring

#### **4.7 Dual Discharge**
- Mother discharge clearance
- Baby discharge clearance
- **Both must be discharged together**
- Discharge summary for both
- Follow-up appointments

**Entities**:
```typescript
LabourCase {
  id: string
  motherId: string          // Links to Patient
  motherVisitId: string
  babyId?: string           // Created at birth, links to Patient
  babyVisitId?: string
  
  // Pregnancy details
  gravida, para, lmp, edd, gestationalAge
  
  // Labour tracking
  status: 'Antenatal' | 'Admitted' | 'In-Labour' | 'Delivery' | 'Post-Partum' | 'Discharged'
  labourStartTime, deliveryTime
  deliveryType: 'Normal' | 'Assisted' | 'C-Section'
  
  // Baby details (at birth)
  babyGender, birthWeight, apgarScore1Min, apgarScore5Min
  
  // Partograph data (JSON array of hourly entries)
  partographData: PartographEntry[]
  
  // Discharge
  motherDischargeDate
  babyDischargeDate
}

PartographEntry {
  recordedAt, hoursInLabour
  fetalHeartRate, membranes, liquorColor
  cervicalDilation, cervicalEffacement, descentOfHead
  contractions: { frequency, duration, intensity }
  bloodPressure, pulse, temperature
}
```

**Routes**:
- `/labour` - Labour dashboard (all active cases)
- `/labour/admit` - Admit new mother
- `/labour/case/:id` - Labour case details
- `/labour/partograph/:id` - Digital partograph
- `/labour/antenatal` - Antenatal clinic
- `/labour/reports` - Delivery statistics

**Reports**:
- Total deliveries (daily/monthly/yearly)
- Normal vs C-section vs Assisted
- Maternal complications
- Neonatal outcomes
- APGAR score distribution
- Average labour duration

---

### **5. OPERATION THEATRE (SURGICAL MODULE)** ⭐

**Purpose**: Surgical procedures management

**Key Characteristics**:
- ✅ ONE patient only
- ✅ Discrete event (scheduled time)
- ✅ Pre-defined duration
- ✅ Specific OT room allocation
- ✅ Surgical team assignment
- ✅ Consumables & implant tracking

**Workflow**:
```
Surgery Request → OT Scheduling → Pre-op Checklist → 
Anesthesia → Surgery Start → Intra-op Notes → 
Consumables Tracking → Surgery Complete → Post-op Care → 
Recovery → Discharge
```

**Surgery Types**:

#### **5.1 General Surgery**
- Appendectomy
- Hernia repair
- Gallbladder removal
- Intestinal surgery
- Thyroid surgery

#### **5.2 Orthopedic Surgery**
- Fracture fixation
- Joint replacement
- Arthroscopy
- Spine surgery
- Limb surgery

#### **5.3 ENT Surgery**
- Tonsillectomy
- Adenoidectomy
- Septoplasty
- Mastoidectomy
- Sinus surgery

#### **5.4 Laparoscopy**
- Laparoscopic cholecystectomy
- Laparoscopic appendectomy
- Laparoscopic hernia repair
- Diagnostic laparoscopy

#### **5.5 Endoscopy**
- Upper GI endoscopy
- Colonoscopy
- ERCP
- Bronchoscopy
- Cystoscopy

#### **5.6 Emergency Surgery**
- Trauma surgery
- Acute abdomen
- Emergency C-section (if NOT in labour - rare)
  - *Note: Most C-sections are in Labour module*

**Sub-Modules**:

#### **5.1 Surgery Request**
- Patient selection
- Surgery type selection
- Pre-op diagnosis
- Urgency (Elective/Emergency)
- Surgeon assignment
- Estimated duration

#### **5.2 OT Scheduling**
- OT room allocation (OT-1, OT-2, etc.)
- Date & time booking
- Surgical team assignment:
  - Primary surgeon
  - Assistant surgeons
  - Anesthetist
  - Nurses
  - Technicians
- Conflict detection
- OT availability calendar

#### **5.3 Pre-op Checklist**
- Consent signed
- NPO (nil per oral) confirmed
- Pre-op investigations reviewed
- Anesthesia clearance
- Blood arrangement (if needed)
- Equipment readiness
- Implant availability

#### **5.4 Intra-op Documentation**
- Surgery start time
- Anesthesia type (General/Spinal/Local)
- Incision details
- Procedure steps
- Findings
- Complications
- Blood loss measurement
- **Consumables used**:
  - Surgical gloves
  - Sutures
  - Gauze
  - Drains
  - Catheters
- **Implants used** (with batch tracking):
  - Prosthetic joints
  - Surgical mesh
  - Screws/plates
  - Stents
- Surgery end time
- Actual duration

#### **5.5 Post-op Care**
- Post-op diagnosis
- Post-op instructions
- Pain management
- Wound care
- Drain management
- Mobility instructions
- Diet progression

**Entities**:
```typescript
Surgery {
  id: string
  patientId: string         // ONE patient only
  visitId: string
  admissionId?: string      // If IPD patient
  
  // Surgery details
  surgeryName: string
  surgeryCode: string
  surgeryType: 'General' | 'Orthopedic' | 'ENT' | 'Laparoscopy' | 'Endoscopy' | 'Emergency'
  procedureType: 'Elective' | 'Emergency'
  
  // Scheduling
  requestedDate, scheduledDate, startTime, endTime, duration
  otRoomId, otTableNumber
  
  // Team
  primarySurgeon, assistingSurgeons[], anesthetist, nurses[]
  
  // Clinical
  preOpDiagnosis, postOpDiagnosis
  anesthesiaType: 'General' | 'Spinal' | 'Epidural' | 'Local'
  
  // Consumables & Implants (with batch tracking)
  consumablesUsed: [{ itemId, itemName, quantity, batchId }]
  implantsUsed: [{ itemId, itemName, quantity, batchId }]
  
  // Documentation
  operativeNotes, complications, bloodLoss
  
  status: 'Requested' | 'Scheduled' | 'Pre-Op-Check' | 'In-Progress' | 
          'Completed' | 'Post-Op-Care' | 'Cancelled'
}
```

**Routes**:
- `/surgery` - Surgery dashboard (all cases)
- `/surgery/request` - Request new surgery
- `/surgery/case/:id` - Surgery case details
- `/surgery/ot-schedule` - OT calendar
- `/surgery/reports` - Surgical statistics

**Reports**:
- Total surgeries (daily/monthly/yearly)
- Surgery type breakdown
- Average duration by procedure
- Surgeon performance
- OT utilization
- Complication rates
- Emergency vs Elective ratio

---

### **6. INWARD / IPD MANAGEMENT**

**Purpose**: Inpatient admission and ward management

**Workflow**:
```
Admission Decision → Bed Allocation → Daily Care → 
Nursing Notes → Doctor Rounds → Orders → 
Discharge Planning → Final Billing → Discharge
```

**Features**:
- Ward & bed management
- Daily clinical notes
- Medication administration
- IV fluid charts
- Input-output charts
- Transfer between wards

**Routes**:
- `/ipd` - IPD dashboard
- `/ipd/admissions` - Admission management
- `/ipd/beds` - Bed status
- `/ipd/patient/:id` - IPD patient details

---

### **7. LABORATORY**

**Purpose**: Test orders and result management

**Workflow**:
```
Order → Sample Collection → Processing → 
Result Entry → Verification → Publish
```

**Routes**:
- `/laboratory` - Lab dashboard
- `/laboratory/orders` - Pending orders
- `/laboratory/results` - Result entry

---

### **8. PHARMACY & STOCK**

**Purpose**: Medicine dispensing and inventory

**Workflow**:
```
Prescription Order → Stock Check → Batch Selection (FEFO) → 
Dispense → Stock Deduction → Patient Counseling
```

**Routes**:
- `/pharmacy` - Pharmacy dashboard
- `/pharmacy/dispense` - Dispense medicines
- `/pharmacy/stock` - Stock management

---

### **9. BILLING & FINANCE**

**Purpose**: Invoicing and payment collection

**Workflow**:
```
Services Completed → Generate Invoice → 
Payment Collection → Receipt → Discharge Clearance
```

**Special Cases**:

#### **Labour Billing**:
- Mother's invoice (delivery charges, room, medications)
- Baby's invoice (nursery, vaccinations, treatments)
- Option to combine or separate invoices
- Package pricing (Normal delivery package, C-section package)

#### **Surgery Billing**:
- Surgeon fees
- Anesthesia charges
- OT charges (per hour)
- Consumables used
- Implants used (with batch tracking)
- Post-op care

**Routes**:
- `/billing` - Billing dashboard
- `/billing/invoice/:id` - Invoice details
- `/billing/payments` - Payment collection

---

### **10. ELECTRONIC MEDICAL RECORD (EMR)**

**Purpose**: Unified clinical view of patient

**Sections**:
- Patient demographics
- Visit history
- OPD consultations
- IPD admissions
- Labour & delivery records
- Surgery records
- Lab results
- Radiology reports
- Prescriptions
- Discharge summaries

**Routes**:
- `/emr` - EMR dashboard
- `/emr/patient/:id` - Complete patient record

---

## 🚨 **CRITICAL DESIGN RULES**

### **Rule 1: NEVER Mix Labour & Surgery**

❌ **WRONG**:
```typescript
// Don't do this!
Surgery {
  type: 'General' | 'Orthopedic' | 'C-Section'  // ❌ WRONG!
}
```

✅ **CORRECT**:
```typescript
// Labour Module
LabourCase {
  deliveryType: 'Normal' | 'Assisted' | 'C-Section'  // ✅ CORRECT
}

// Surgery Module  
Surgery {
  surgeryType: 'General' | 'Orthopedic' | 'ENT' | 'Laparoscopy'  // ✅ CORRECT
}
```

**Reason**: C-section during labour is part of childbirth journey, not a standalone surgery.

---

### **Rule 2: Mother-Baby Permanent Link**

✅ **CORRECT Implementation**:
```typescript
const labourCase = {
  id: 'LAB000001',
  motherId: 'P000245',        // Mother is existing patient
  motherVisitId: 'V000512',
  babyId: 'P000789',          // Baby created at delivery
  babyVisitId: 'V000513',
  // ... other fields
};

// Both are separate patients
const motherPatient = { id: 'P000245', name: 'Sarah Williams', ... };
const babyPatient = { id: 'P000789', name: 'Baby of Sarah Williams', ... };

// Linked permanently through labourCase
```

❌ **WRONG**:
```typescript
// Don't store baby inside mother's record
const patient = {
  id: 'P000245',
  name: 'Sarah Williams',
  babies: [...]  // ❌ WRONG! Baby should be separate patient
};
```

---

### **Rule 3: Separate Medical Records**

**Mother's EMR**:
- Antenatal checkups
- Labour monitoring
- Delivery details (from her perspective)
- Post-partum care
- Previous deliveries

**Baby's EMR**:
- Birth details
- APGAR scores
- Birth weight
- Neonatal care
- Vaccinations
- Growth monitoring

Both linked via `LabourCase` but stored separately.

---

### **Rule 4: Surgery is Discrete, Labour is Continuous**

**Surgery**:
- Clear start time
- Clear end time
- Pre-defined duration (60 min, 120 min, etc.)
- Single OT room
- Scheduled in advance (usually)

**Labour**:
- Variable duration (2-24+ hours)
- Continuous monitoring needed
- Multiple stages
- Cannot predict exact end time
- Hourly documentation required

---

## 📊 **REPORTING & COMPLIANCE**

### **Government Reporting Requirements**

#### **Maternal Health Reports**:
- Total deliveries per month
- Normal vs C-section vs Assisted
- Maternal mortality rate
- Maternal complications
- High-risk pregnancy outcomes
- Antenatal care attendance

#### **Neonatal Health Reports**:
- Live births vs still births
- Neonatal mortality rate
- Birth weight distribution
- APGAR score statistics
- Neonatal complications
- Vaccination coverage

#### **Surgical Reports**:
- Total surgeries per month
- Surgery type breakdown
- Emergency vs Elective ratio
- Average duration
- Complication rates
- Post-op infection rates

**CRITICAL**: These reports require separate data sources (Labour ≠ Surgery).

---

## 🔗 **MODULE INTEGRATION**

### **How Modules Connect**

```
Patient Registration (Master)
    ↓
OPD Consultation
    ↓
    ├─→ Order: "Labour admission needed"
    │   └─→ LABOUR MODULE
    │       └─→ Creates LabourCase
    │           └─→ Creates Baby Patient at delivery
    │               └─→ Both get separate Visits
    │                   └─→ Orders (Lab, Pharmacy)
    │                       └─→ Billing (2 invoices possible)
    │
    ├─→ Order: "Surgery needed"
    │   └─→ SURGERY MODULE
    │       └─→ Creates Surgery case
    │           └─→ OT Scheduling
    │               └─→ Orders (consumables)
    │                   └─→ Billing (single invoice)
    │
    └─→ Other orders
        └─→ Laboratory, Pharmacy, etc.
```

### **Data Flow Example: Normal Delivery**

1. **OPD**: Pregnant woman comes for checkup
   - Doctor: "Antenatal care, come at 38 weeks"
   
2. **Antenatal Clinic**: Regular checkups
   - Ultrasounds, blood tests, risk assessment
   
3. **Labour Admission**: Woman arrives in labour
   - Create `LabourCase`
   - Link to mother's `Visit`
   - Assign bed in labour ward
   
4. **Active Labour**: Continuous monitoring
   - Partograph entries every hour
   - Cervical dilation, contractions, fetal heart rate
   
5. **Delivery**: Baby is born
   - Create baby `Patient` record
   - Record birth details, APGAR scores
   - Link baby to labour case: `labourCase.babyId`
   
6. **Post-partum**: Both monitored
   - Mother recovery
   - Baby vitals, feeding
   
7. **Orders**: Lab tests, medications
   - Orders for mother (antibiotics, pain relief)
   - Orders for baby (vitamin K, hepatitis B vaccine)
   
8. **Billing**: Generate invoices
   - Mother's invoice (delivery, room, meds)
   - Baby's invoice (nursery, vaccines)
   - Or single combined invoice
   
9. **Discharge**: Both must be cleared
   - Mother discharge summary
   - Baby discharge summary
   - Follow-up appointments scheduled

### **Data Flow Example: Elective Surgery**

1. **OPD**: Patient comes with gallstones
   - Doctor: "Need laparoscopic cholecystectomy"
   - Create surgery request order
   
2. **Surgery Scheduling**: Book OT
   - Select date, time, OT room
   - Assign surgeon, anesthetist
   - Pre-op investigations ordered
   
3. **IPD Admission**: Patient admitted day before
   - Bed allocation
   - Pre-op checklist
   - NPO from midnight
   
4. **Surgery Day**: Pre-op preparation
   - Consent verification
   - Anesthesia clearance
   - Patient to OT
   
5. **Surgery**: Procedure performed
   - Start time recorded
   - Intra-op findings documented
   - Consumables used (gloves, sutures, gauze)
   - Blood loss measured
   - End time recorded
   
6. **Post-op**: Recovery
   - Post-op orders (pain meds, antibiotics)
   - Wound care instructions
   - Mobilization protocol
   
7. **Orders**: Generated automatically
   - Consumables → Stock deduction
   - Medications → Pharmacy
   - Lab tests → Laboratory
   
8. **Billing**: Single invoice
   - Surgeon fee
   - Anesthesia charges
   - OT charges (2 hours)
   - Consumables
   - Post-op care
   - IPD stay
   
9. **Discharge**: Patient cleared
   - Discharge summary
   - Post-op instructions
   - Follow-up appointment

---

## ✅ **IMPLEMENTATION CHECKLIST**

### **Phase 1: Module Creation**
- [x] Create `/modules/Labour/LabourDashboard.tsx`
- [x] Create `/modules/Surgery/SurgeryDashboard.tsx`
- [ ] Create `/modules/Labour/LabourAdmit.tsx`
- [ ] Create `/modules/Labour/LabourCase.tsx`
- [ ] Create `/modules/Labour/Partograph.tsx`
- [ ] Create `/modules/Surgery/SurgeryRequest.tsx`
- [ ] Create `/modules/Surgery/SurgeryCase.tsx`
- [ ] Create `/modules/Surgery/OTSchedule.tsx`

### **Phase 2: Workflow Integration**
- [ ] Update OPD to create labour orders
- [ ] Update OPD to create surgery orders
- [ ] Connect Labour to patient registration
- [ ] Connect Surgery to patient registration
- [ ] Implement mother-baby linking in Labour
- [ ] Implement consumables tracking in Surgery

### **Phase 3: Billing Integration**
- [ ] Labour billing (dual invoice support)
- [ ] Surgery billing (consumables + implants)
- [ ] Package pricing for deliveries
- [ ] OT charges calculation

### **Phase 4: Reporting**
- [ ] Maternal health reports
- [ ] Neonatal health reports
- [ ] Surgical statistics
- [ ] Government compliance reports

---

## 📞 **SUPPORT**

For questions:
- Review `/types/core-entities.ts` for data structures
- Review `/services/workflow-service.ts` for workflows
- See `LabourCase` and `Surgery` entity definitions
- Check partograph and consumables tracking examples

---

**Last Updated**: January 29, 2025  
**Version**: 1.0  
**Status**: ✅ Labour & Surgery Modules - Separate and Compliant
