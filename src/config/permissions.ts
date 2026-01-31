import { UserRole } from '../App';

// Module definitions
export type ModuleId = 
  | 'patient-management'
  | 'appointments'
  | 'opd-consultation'
  | 'laboratory'
  | 'pharmacy'
  | 'billing'
  | 'ipd-ward'
  | 'emr'
  | 'admin';

export interface Module {
  id: ModuleId;
  name: string;
  icon: string;
  path: string;
  description: string;
}

export const modules: Module[] = [
  {
    id: 'patient-management',
    name: 'Patient Management',
    icon: 'Users',
    path: '/patients',
    description: 'Patient registration, search, and medical history',
  },
  {
    id: 'appointments',
    name: 'Appointments & Queue',
    icon: 'Calendar',
    path: '/appointments',
    description: 'Appointment scheduling and queue management',
  },
  {
    id: 'opd-consultation',
    name: 'OPD Consultation',
    icon: 'Stethoscope',
    path: '/opd',
    description: 'Outpatient consultation and diagnosis',
  },
  {
    id: 'laboratory',
    name: 'Laboratory',
    icon: 'TestTube',
    path: '/laboratory',
    description: 'Lab test requests and results',
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    icon: 'Pill',
    path: '/pharmacy',
    description: 'Prescription management and dispensing',
  },
  {
    id: 'billing',
    name: 'Billing & Finance',
    icon: 'DollarSign',
    path: '/billing',
    description: 'Invoicing, payments, and receipts',
  },
  {
    id: 'ipd-ward',
    name: 'IPD / Ward Management',
    icon: 'Bed',
    path: '/ipd',
    description: 'Inpatient admission and ward management',
  },
  {
    id: 'emr',
    name: 'Medical Records (EMR)',
    icon: 'FileText',
    path: '/emr',
    description: 'Electronic medical records and patient history',
  },
  {
    id: 'admin',
    name: 'Administration',
    icon: 'Settings',
    path: '/admin',
    description: 'System configuration and reports',
  },
];

// Role-based module access matrix
export const roleModuleAccess: Record<UserRole, ModuleId[]> = {
  admin: [
    'patient-management',
    'appointments',
    'opd-consultation',
    'laboratory',
    'pharmacy',
    'billing',
    'ipd-ward',
    'emr',
    'admin',
  ],
  receptionist: [
    'patient-management',
    'appointments',
    'billing',
    'emr',
  ],
  doctor: [
    'patient-management',
    'appointments',
    'opd-consultation',
    'ipd-ward',
    'emr',
  ],
  nurse: [
    'patient-management',
    'ipd-ward',
    'appointments',
    'emr',
  ],
  lab: [
    'laboratory',
    'patient-management',
    'emr',
  ],
  pharmacist: [
    'pharmacy',
    'patient-management',
    'emr',
  ],
};

// Permission types for actions within modules
export type Permission = 
  | 'view'
  | 'create'
  | 'edit'
  | 'delete'
  | 'approve'
  | 'dispense'
  | 'report';

// Role-based permissions per module
export const modulePermissions: Record<ModuleId, Record<UserRole, Permission[]>> = {
  'patient-management': {
    admin: ['view', 'create', 'edit', 'delete'],
    receptionist: ['view', 'create', 'edit'],
    doctor: ['view', 'edit'],
    nurse: ['view'],
    lab: ['view'],
    pharmacist: ['view'],
  },
  'appointments': {
    admin: ['view', 'create', 'edit', 'delete'],
    receptionist: ['view', 'create', 'edit', 'delete'],
    doctor: ['view'],
    nurse: ['view'],
    lab: [],
    pharmacist: [],
  },
  'opd-consultation': {
    admin: ['view', 'edit'],
    receptionist: [],
    doctor: ['view', 'create', 'edit', 'approve'],
    nurse: ['view'],
    lab: [],
    pharmacist: [],
  },
  'laboratory': {
    admin: ['view', 'edit', 'delete'],
    receptionist: [],
    doctor: ['view'],
    nurse: [],
    lab: ['view', 'edit', 'approve', 'report'],
    pharmacist: [],
  },
  'pharmacy': {
    admin: ['view', 'edit', 'delete'],
    receptionist: [],
    doctor: ['view'],
    nurse: [],
    lab: [],
    pharmacist: ['view', 'dispense', 'edit'],
  },
  'billing': {
    admin: ['view', 'create', 'edit', 'delete', 'approve'],
    receptionist: ['view', 'create', 'edit'],
    doctor: ['view'],
    nurse: [],
    lab: [],
    pharmacist: [],
  },
  'ipd-ward': {
    admin: ['view', 'create', 'edit', 'delete'],
    receptionist: ['view'],
    doctor: ['view', 'create', 'edit'],
    nurse: ['view', 'edit'],
    lab: [],
    pharmacist: [],
  },
  'emr': {
    admin: ['view', 'edit'],
    receptionist: ['view'],
    doctor: ['view', 'edit', 'create'],
    nurse: ['view'],
    lab: ['view'],
    pharmacist: ['view'],
  },
  'admin': {
    admin: ['view', 'create', 'edit', 'delete', 'approve'],
    receptionist: [],
    doctor: [],
    nurse: [],
    lab: [],
    pharmacist: [],
  },
};

// Helper functions
export function getAccessibleModules(role: UserRole): Module[] {
  const accessibleModuleIds = roleModuleAccess[role] || [];
  return modules.filter(module => accessibleModuleIds.includes(module.id));
}

export function hasModuleAccess(role: UserRole, moduleId: ModuleId): boolean {
  return roleModuleAccess[role]?.includes(moduleId) || false;
}

export function hasPermission(
  role: UserRole,
  moduleId: ModuleId,
  permission: Permission
): boolean {
  const permissions = modulePermissions[moduleId]?.[role] || [];
  return permissions.includes(permission);
}

export function canCreate(role: UserRole, moduleId: ModuleId): boolean {
  return hasPermission(role, moduleId, 'create');
}

export function canEdit(role: UserRole, moduleId: ModuleId): boolean {
  return hasPermission(role, moduleId, 'edit');
}

export function canDelete(role: UserRole, moduleId: ModuleId): boolean {
  return hasPermission(role, moduleId, 'delete');
}

export function canApprove(role: UserRole, moduleId: ModuleId): boolean {
  return hasPermission(role, moduleId, 'approve');
}
