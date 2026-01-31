# HIMS - Module-Centric Architecture

## 🏗️ Architecture Overview

The Hospital Information Management System (HIMS) has been refactored to follow a **MODULE-CENTRIC** architecture instead of a user-role-centric design. This creates a unified, scalable system where user roles control access permissions rather than dictating separate application interfaces.

---

## ✅ Key Architectural Principles

### 1. **Module-Based Organization**
- System is organized by **functional modules**, not by user roles
- Each module represents a complete business function (e.g., Patient Management, Laboratory, Pharmacy)
- Modules contain their own pages, workflows, and business logic

### 2. **Role-Based Access Control (RBAC)**
- User roles define **permissions** to access and interact with modules
- Same module UI is reused across all authorized roles
- Permissions control what actions users can perform (view, create, edit, delete, approve)

### 3. **Single Unified Application**
- One application UI for all users
- Dynamic sidebar shows only accessible modules based on role
- No duplicate screens or role-specific dashboards

---

## 📦 Core Modules

### 1. **Patient Management**
**Path:** `/patients`

**Purpose:** Patient registration, search, medical history, and profile management

**Pages:**
- `/patients` - Module dashboard with stats and quick actions
- `/patients/search` - Search and filter patients
- `/patients/register` - New patient registration form
- `/patients/:patientId` - Complete patient profile

**Role Access:**
- **Receptionist:** View, Create, Edit patients
- **Doctor:** View, Edit patient records
- **Nurse:** View patient information
- **Lab/Pharmacist:** View patient info for orders

---

### 2. **Appointments & Queue**
**Path:** `/appointments`

**Purpose:** Appointment scheduling, token generation, and queue management

**Pages:**
- `/appointments` - Appointments overview
- `/appointments/queue` - Real-time queue management with token system

**Role Access:**
- **Receptionist:** Full access (create, manage queue, generate tokens)
- **Doctor:** View queue and appointments
- **Nurse:** View appointments

---

### 3. **OPD Consultation**
**Path:** `/opd`

**Purpose:** Outpatient consultation, diagnosis, and treatment orders

**Pages:**
- `/opd` - Patient consultation queue
- `/opd/consultation/:patientId` - Full consultation interface (vitals, diagnosis, prescriptions, lab orders)

**Role Access:**
- **Doctor:** Full consultation access (create, edit, approve)
- **Nurse:** View only

---

### 4. **Laboratory**
**Path:** `/laboratory`

**Purpose:** Lab test requests, sample collection, and results management

**Pages:**
- `/laboratory` - Lab dashboard with test stats
- `/laboratory/tests` - Test management and results entry

**Role Access:**
- **Lab Technician:** Full access (process tests, report results)
- **Doctor:** View test results
- **Patient Management Staff:** View for patient context

---

### 5. **Pharmacy**
**Path:** `/pharmacy`

**Purpose:** Prescription processing, medication dispensing, inventory

**Pages:**
- `/pharmacy` - Pharmacy dashboard
- `/pharmacy/queue` - Prescription queue management

**Role Access:**
- **Pharmacist:** Full access (dispense medications, manage inventory)
- **Doctor:** View prescription status
- **Patient Management:** View for billing

---

### 6. **Billing & Finance**
**Path:** `/billing`

**Purpose:** Invoice generation, payment processing, receipts

**Pages:**
- `/billing` - Billing dashboard with revenue stats
- `/billing/invoices` - Invoice management

**Role Access:**
- **Receptionist:** Create invoices, process payments
- **Admin:** Full access including approvals
- **Doctor:** View billing status

---

### 7. **IPD / Ward Management**
**Path:** `/ipd`

**Purpose:** Inpatient admissions, bed management, nursing care

**Pages:**
- `/ipd` - Ward overview and bed occupancy
- `/ipd/wards` - Ward-wise patient management

**Role Access:**
- **Doctor:** Admit patients, manage treatment
- **Nurse:** Full nursing care access (vitals, notes, medication)
- **Receptionist:** View for admissions

---

### 8. **Administration**
**Path:** `/admin`

**Purpose:** System configuration, user management, reports, audit logs

**Pages:**
- `/admin` - Admin dashboard with system stats
- `/admin/config` - System configuration and settings

**Role Access:**
- **Admin:** Full system access
- Others: No access

---

## 🔐 Role-Permission Matrix

| Module | Admin | Receptionist | Doctor | Nurse | Lab | Pharmacist |
|--------|-------|--------------|--------|-------|-----|------------|
| **Patient Management** | Full | Create, Edit, View | Edit, View | View | View | View |
| **Appointments** | Full | Full | View | View | - | - |
| **OPD Consultation** | View, Edit | - | Full | View | - | - |
| **Laboratory** | View, Edit | - | View | - | Full | - |
| **Pharmacy** | View, Edit | - | View | - | - | Full |
| **Billing** | Full | Create, Edit, View | View | - | - | - |
| **IPD Ward** | Full | View | Create, Edit, View | Edit, View | - | - |
| **Administration** | Full | - | - | - | - | - |

---

## 🛠️ Permission System

### Permission Types
```typescript
type Permission = 
  | 'view'      // Read-only access
  | 'create'    // Create new records
  | 'edit'      // Modify existing records
  | 'delete'    // Remove records
  | 'approve'   // Approve/finalize actions
  | 'dispense'  // Pharmacy-specific dispensing
  | 'report';   // Generate reports
```

### Permission Checks in Code

```typescript
// Example: Check if user can create patients
import { canCreate } from './config/permissions';

if (canCreate(user.role, 'patient-management')) {
  // Show "Register New Patient" button
}

// Example: Check specific permission
import { hasPermission } from './config/permissions';

if (hasPermission(user.role, 'opd-consultation', 'approve')) {
  // Show "Complete Consultation" button
}
```

---

## 🎯 How It Works

### 1. **Login Flow**
```
User Login → Role Identified → Accessible Modules Loaded → Dynamic Sidebar Built
```

### 2. **Module Access**
```typescript
// Sidebar dynamically shows only accessible modules
const accessibleModules = getAccessibleModules(user.role);
// Receptionist sees: Patient Management, Appointments, Billing
// Doctor sees: Patient Management, Appointments, OPD, IPD
```

### 3. **Page-Level Protection**
```typescript
// Routes are conditionally rendered based on module access
{hasModuleAccess(currentUser.role, 'patient-management') && (
  <Route path="/patients" element={<PatientManagement user={currentUser} />} />
)}
```

### 4. **Action-Level Permissions**
```typescript
// Within pages, actions are enabled/disabled based on permissions
const canEditPatient = canEdit(user.role, 'patient-management');

<button disabled={!canEditPatient}>Edit Patient</button>
```

---

## 📁 File Structure

```
/config
  permissions.ts          # RBAC configuration and helper functions

/modules
  /PatientManagement
    PatientManagement.tsx       # Module dashboard
    PatientSearch.tsx           # Search patients
    PatientRegistration.tsx     # Register new patient
    PatientProfile.tsx          # Patient detail view
  
  /Appointments
    AppointmentQueue.tsx        # Appointments overview
    QueueManagement.tsx         # Queue and token management
  
  /OPD
    OPDConsultation.tsx         # Consultation queue
    ConsultationView.tsx        # Consultation interface
  
  /Laboratory
    Laboratory.tsx              # Lab dashboard
    TestManagement.tsx          # Test processing
  
  /Pharmacy
    Pharmacy.tsx                # Pharmacy dashboard
    PrescriptionQueue.tsx       # Prescription processing
  
  /Billing
    Billing.tsx                 # Billing dashboard
    InvoiceManagement.tsx       # Invoice management
  
  /IPD
    IPDWard.tsx                 # IPD dashboard
    WardManagement.tsx          # Ward management
  
  /Admin
    Administration.tsx          # Admin dashboard
    SystemConfig.tsx            # System configuration

/components
  /Layout
    MainLayout.tsx              # Main app layout
    Sidebar.tsx                 # Dynamic sidebar (shows accessible modules)
    Header.tsx                  # Top header with search and profile
  
  /Dashboard
    UnifiedDashboard.tsx        # Role-adaptive unified dashboard
  
  /Auth
    Login.tsx                   # Login page

App.tsx                         # Main app with module-based routing
```

---

## 🎨 UI Behavior

### Unified Dashboard
- Shows stats and quick actions **based on user's accessible modules**
- Receptionist sees: Patient stats, Appointment stats, Billing stats
- Doctor sees: Consultation queue, Patient stats, Lab results
- **Same component, different data based on role**

### Dynamic Sidebar
- Automatically shows only modules the user can access
- Modules are displayed in logical order
- Current role badge shown at bottom

### Permission-Based UI
```typescript
// ❌ Don't create separate components per role
<ReceptionistPatientSearch />
<DoctorPatientSearch />

// ✅ Do create reusable components with permission checks
<PatientSearch user={user} />
  {canEdit(user.role, 'patient-management') && (
    <EditButton />
  )}
```

---

## 🚀 Benefits of Module-Centric Architecture

### 1. **Scalability**
- Add new modules without affecting existing ones
- Easy to extend functionality

### 2. **Maintainability**
- Single source of truth for each business function
- No code duplication across roles
- Easier to update and debug

### 3. **Consistency**
- Same UI/UX across all user roles
- Uniform workflows and patterns

### 4. **Flexibility**
- Easy to change permission rules
- Add new roles without UI changes
- Customize access per module

### 5. **Security**
- Centralized permission management
- Clear access control rules
- Audit trail friendly

---

## 🔄 Migration from Role-Centric

### Old Structure (Role-Centric)
```
/components
  /Reception      # Separate UI for receptionists
  /Doctor         # Separate UI for doctors
  /Nursing        # Separate UI for nurses
  /Lab            # Separate UI for lab techs
  /Pharmacy       # Separate UI for pharmacists
```

### New Structure (Module-Centric)
```
/modules
  /PatientManagement    # Used by all roles with different permissions
  /Appointments         # Used by all roles with different permissions
  /OPD                  # Used by doctors, nurses (view only)
  /Laboratory           # Used by lab techs, doctors (view)
```

---

## 📝 Implementation Guidelines

### Adding a New Module

1. **Define the module** in `/config/permissions.ts`
```typescript
const modules = [
  {
    id: 'new-module',
    name: 'New Module',
    icon: 'IconName',
    path: '/new-module',
    description: 'Module description',
  },
];
```

2. **Set role access**
```typescript
export const roleModuleAccess: Record<UserRole, ModuleId[]> = {
  receptionist: ['patient-management', 'appointments', 'new-module'],
  // ... other roles
};
```

3. **Define permissions**
```typescript
export const modulePermissions: Record<ModuleId, Record<UserRole, Permission[]>> = {
  'new-module': {
    receptionist: ['view', 'create', 'edit'],
    doctor: ['view'],
    // ... other roles
  },
};
```

4. **Create module pages** in `/modules/NewModule/`

5. **Add routes** in `App.tsx`
```typescript
{hasModuleAccess(currentUser.role, 'new-module') && (
  <Route path="/new-module" element={<NewModule user={currentUser} />} />
)}
```

### Adding a New Role

1. Update `UserRole` type in `App.tsx`
2. Add role to `roleModuleAccess` in `/config/permissions.ts`
3. Define permissions per module for the new role
4. Add login credentials in `Login.tsx` (for demo)

---

## ✅ Best Practices

1. **Always check permissions** before rendering actions
2. **Pass user object** to all module components
3. **Use helper functions** from permissions.ts
4. **Don't duplicate code** across roles
5. **Keep modules independent** from each other
6. **Centralize permission logic** in config

---

## 🎯 Result

A **unified, maintainable, and scalable** hospital management system where:
- ✅ Modules define functionality
- ✅ Roles define permissions
- ✅ Single application for all users
- ✅ No code duplication
- ✅ Easy to extend and maintain
- ✅ Clear separation of concerns
