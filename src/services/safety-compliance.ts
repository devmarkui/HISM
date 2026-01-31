/**
 * SAFETY & COMPLIANCE SERVICE
 * Implements mandatory validations, time-based alerts, escalations, and audit controls
 * Ensures patient safety and regulatory compliance
 */

import type {
  Patient,
  Visit,
  Encounter,
  Order,
  Admission,
  Surgery,
  LabourCase,
  AuditLog,
} from '../types/core-entities';

// ==================== MANDATORY FIELD VALIDATION ====================

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export class MandatoryFieldValidator {
  
  /**
   * PATIENT REGISTRATION - Mandatory Fields
   * Critical for identity and contact
   */
  static validatePatientRegistration(patient: Partial<Patient>): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];
    
    // Absolutely mandatory
    if (!patient.firstName || patient.firstName.trim().length === 0) {
      errors.push('First name is mandatory');
    }
    
    if (!patient.lastName || patient.lastName.trim().length === 0) {
      errors.push('Last name is mandatory');
    }
    
    if (!patient.gender) {
      errors.push('Gender is mandatory');
    }
    
    if (!patient.phone || patient.phone.trim().length < 10) {
      errors.push('Valid phone number is mandatory (minimum 10 digits)');
    }
    
    if (!patient.dateOfBirth && !patient.age) {
      errors.push('Either date of birth or age is mandatory');
    }
    
    // Highly recommended
    if (!patient.address?.city) {
      warnings.push('City is recommended for better patient tracking');
    }
    
    if (!patient.bloodGroup) {
      warnings.push('Blood group is recommended for emergency situations');
    }
    
    if (!patient.emergencyContact) {
      warnings.push('Emergency contact is strongly recommended');
    }
    
    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  }
  
  /**
   * CLINICAL ENCOUNTER - Mandatory Fields
   * Critical for medical documentation
   */
  static validateEncounter(encounter: Partial<Encounter>): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];
    
    // Absolutely mandatory before completion
    if (encounter.status === 'Completed' || encounter.status === 'Signed') {
      if (!encounter.chiefComplaint || encounter.chiefComplaint.trim().length === 0) {
        errors.push('Chief complaint is mandatory');
      }
      
      if (!encounter.vitals || Object.keys(encounter.vitals).length === 0) {
        errors.push('At least one vital sign must be recorded');
      }
      
      if (!encounter.generalExamination || encounter.generalExamination.trim().length === 0) {
        errors.push('General examination findings are mandatory');
      }
      
      if (!encounter.provisionalDiagnosis || encounter.provisionalDiagnosis.trim().length === 0) {
        errors.push('Provisional diagnosis is mandatory');
      }
    }
    
    // Signing validation
    if (encounter.status === 'Signed') {
      if (!encounter.signedBy) {
        errors.push('Signed by field is mandatory for signed encounters');
      }
      
      if (!encounter.signedAt) {
        errors.push('Signed at timestamp is mandatory');
      }
      
      if (!encounter.finalDiagnosis) {
        warnings.push('Final diagnosis is recommended before signing');
      }
    }
    
    // Critical vitals warnings
    if (encounter.vitals) {
      if (!encounter.vitals.bloodPressure) {
        warnings.push('Blood pressure should be recorded');
      }
      
      if (!encounter.vitals.pulse) {
        warnings.push('Pulse rate should be recorded');
      }
      
      if (!encounter.vitals.temperature) {
        warnings.push('Temperature should be recorded');
      }
    }
    
    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  }
  
  /**
   * PHARMACY ORDER - Mandatory Fields
   * Critical for medication safety
   */
  static validatePharmacyOrder(order: Partial<Order>): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];
    
    if (order.type !== 'Pharmacy') {
      return { isValid: true, errors: [], warnings: [] };
    }
    
    if (!order.serviceName || order.serviceName.trim().length === 0) {
      errors.push('Medication name is mandatory');
    }
    
    if (!order.quantity || order.quantity <= 0) {
      errors.push('Valid quantity is mandatory');
    }
    
    if (!order.clinicalNotes || order.clinicalNotes.trim().length === 0) {
      errors.push('Dosage instructions are mandatory (e.g., "1 tablet twice daily for 7 days")');
    }
    
    if (!order.priority) {
      warnings.push('Priority should be specified');
    }
    
    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  }
  
  /**
   * SURGERY - Mandatory Fields
   * Critical for surgical safety
   */
  static validateSurgery(surgery: Partial<Surgery>): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];
    
    // Pre-surgery mandatory
    if (!surgery.surgeryName) {
      errors.push('Surgery name is mandatory');
    }
    
    if (!surgery.primarySurgeon) {
      errors.push('Primary surgeon is mandatory');
    }
    
    if (!surgery.preOpDiagnosis) {
      errors.push('Pre-operative diagnosis is mandatory');
    }
    
    if (!surgery.procedureType) {
      errors.push('Procedure type (Elective/Emergency) is mandatory');
    }
    
    // Post-surgery mandatory
    if (surgery.status === 'Completed' || surgery.status === 'Post-Op-Care') {
      if (!surgery.postOpDiagnosis) {
        errors.push('Post-operative diagnosis is mandatory after surgery');
      }
      
      if (!surgery.operativeNotes) {
        errors.push('Operative notes are mandatory after surgery');
      }
      
      if (!surgery.anesthesiaType) {
        warnings.push('Anesthesia type should be documented');
      }
      
      if (surgery.bloodLoss === undefined) {
        warnings.push('Blood loss should be documented');
      }
    }
    
    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  }
  
  /**
   * DISCHARGE - Mandatory Fields
   * Critical for patient safety post-discharge
   */
  static validateDischarge(
    visit: Visit,
    admission?: Admission
  ): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];
    
    if (visit.type === 'IPD' && admission) {
      if (!admission.finalDiagnosis) {
        errors.push('Final diagnosis is mandatory for discharge');
      }
      
      if (!admission.dischargeSummary) {
        errors.push('Discharge summary is mandatory');
      }
      
      if (!admission.dischargeAdvice) {
        errors.push('Discharge advice is mandatory for patient safety');
      }
    }
    
    if (!visit.finalDiagnosis) {
      warnings.push('Final diagnosis should be documented');
    }
    
    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  }
  
  /**
   * LABOUR CASE - Mandatory Fields
   * Critical for maternal and neonatal safety
   */
  static validateLabourCase(labourCase: Partial<LabourCase>): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];
    
    // Pre-delivery mandatory
    if (!labourCase.gravida || labourCase.gravida < 1) {
      errors.push('Gravida (number of pregnancies) is mandatory');
    }
    
    if (!labourCase.para || labourCase.para < 0) {
      errors.push('Para (number of deliveries) is mandatory');
    }
    
    if (!labourCase.lmp) {
      errors.push('Last Menstrual Period (LMP) is mandatory');
    }
    
    if (!labourCase.edd) {
      errors.push('Expected Date of Delivery (EDD) is mandatory');
    }
    
    if (!labourCase.gestationalAge || labourCase.gestationalAge < 1) {
      errors.push('Gestational age is mandatory');
    }
    
    // Post-delivery mandatory
    if (labourCase.status === 'Delivery' || labourCase.status === 'Post-Partum') {
      if (!labourCase.deliveryType) {
        errors.push('Delivery type is mandatory after delivery');
      }
      
      if (!labourCase.deliveryOutcome) {
        errors.push('Delivery outcome is mandatory');
      }
      
      if (labourCase.deliveryOutcome === 'Live Birth') {
        if (!labourCase.babyGender) {
          errors.push('Baby gender is mandatory for live birth');
        }
        
        if (!labourCase.birthWeight || labourCase.birthWeight <= 0) {
          errors.push('Birth weight is mandatory');
        }
        
        if (labourCase.apgarScore1Min === undefined) {
          errors.push('Apgar score at 1 minute is mandatory');
        }
        
        if (labourCase.apgarScore5Min === undefined) {
          errors.push('Apgar score at 5 minutes is mandatory');
        }
        
        if (!labourCase.babyId) {
          errors.push('Baby patient must be created and linked');
        }
      }
    }
    
    // Partograph tracking
    if (labourCase.status === 'In-Labour' && !labourCase.partographData) {
      warnings.push('Partograph monitoring is strongly recommended during active labour');
    }
    
    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  }
}

// ==================== TIME-BASED ALERTS ====================

export interface TimeAlert {
  id: string;
  severity: 'Info' | 'Warning' | 'Critical' | 'Emergency';
  entityType: string;
  entityId: string;
  message: string;
  timeElapsed: number; // minutes
  threshold: number; // minutes
  triggeredAt: string;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
}

export class TimeBasedAlertService {
  
  /**
   * LAB ORDER - Alert if result not published within threshold
   */
  static checkLabOrderDelay(order: Order, thresholds: {
    routine: number; // minutes
    urgent: number;
    stat: number;
  }): TimeAlert | null {
    
    if (order.type !== 'Laboratory') return null;
    if (['Verified', 'Cancelled'].includes(order.status)) return null;
    
    const orderedAt = new Date(order.orderedAt).getTime();
    const now = Date.now();
    const elapsed = Math.floor((now - orderedAt) / (1000 * 60));
    
    let threshold = thresholds.routine;
    let severity: 'Info' | 'Warning' | 'Critical' | 'Emergency' = 'Warning';
    
    switch (order.priority) {
      case 'STAT':
        threshold = thresholds.stat;
        severity = 'Emergency';
        break;
      case 'Urgent':
      case 'ASAP':
        threshold = thresholds.urgent;
        severity = 'Critical';
        break;
      case 'Routine':
        threshold = thresholds.routine;
        severity = 'Warning';
        break;
    }
    
    if (elapsed > threshold) {
      return {
        id: `ALERT_LAB_${order.id}`,
        severity,
        entityType: 'Order',
        entityId: order.id,
        message: `Lab test "${order.serviceName}" pending for ${elapsed} minutes (Threshold: ${threshold} min, Priority: ${order.priority})`,
        timeElapsed: elapsed,
        threshold,
        triggeredAt: new Date().toISOString(),
      };
    }
    
    return null;
  }
  
  /**
   * EMERGENCY PATIENT - Alert if not seen by doctor within threshold
   */
  static checkEmergencyWaitTime(
    visit: Visit,
    thresholdMinutes: number = 15
  ): TimeAlert | null {
    
    if (visit.type !== 'Emergency') return null;
    if (visit.status !== 'Registered') return null;
    
    const visitTime = new Date(visit.visitDate).getTime();
    const now = Date.now();
    const elapsed = Math.floor((now - visitTime) / (1000 * 60));
    
    if (elapsed > thresholdMinutes) {
      return {
        id: `ALERT_EMERGENCY_${visit.id}`,
        severity: 'Emergency',
        entityType: 'Visit',
        entityId: visit.id,
        message: `Emergency patient waiting for ${elapsed} minutes without consultation (Threshold: ${thresholdMinutes} min)`,
        timeElapsed: elapsed,
        threshold: thresholdMinutes,
        triggeredAt: new Date().toISOString(),
      };
    }
    
    return null;
  }
  
  /**
   * SURGERY - Alert if surgery exceeds expected duration
   */
  static checkSurgeryDuration(
    surgery: Surgery,
    expectedDurationMinutes: number
  ): TimeAlert | null {
    
    if (surgery.status !== 'In-Progress') return null;
    if (!surgery.startTime) return null;
    
    const startTime = new Date(surgery.startTime).getTime();
    const now = Date.now();
    const elapsed = Math.floor((now - startTime) / (1000 * 60));
    
    const threshold = expectedDurationMinutes * 1.5; // 150% of expected time
    
    if (elapsed > threshold) {
      return {
        id: `ALERT_SURGERY_${surgery.id}`,
        severity: 'Critical',
        entityType: 'Surgery',
        entityId: surgery.id,
        message: `Surgery "${surgery.surgeryName}" in progress for ${elapsed} minutes (Expected: ${expectedDurationMinutes} min)`,
        timeElapsed: elapsed,
        threshold,
        triggeredAt: new Date().toISOString(),
      };
    }
    
    return null;
  }
  
  /**
   * MEDICATION - Alert if medication not dispensed within threshold
   */
  static checkMedicationDelay(
    order: Order,
    thresholdMinutes: number = 30
  ): TimeAlert | null {
    
    if (order.type !== 'Pharmacy') return null;
    if (['Completed', 'Cancelled'].includes(order.status)) return null;
    
    const orderedAt = new Date(order.orderedAt).getTime();
    const now = Date.now();
    const elapsed = Math.floor((now - orderedAt) / (1000 * 60));
    
    let severity: 'Info' | 'Warning' | 'Critical' | 'Emergency' = 'Warning';
    
    if (order.priority === 'STAT' || order.priority === 'Urgent') {
      severity = 'Critical';
      thresholdMinutes = 15;
    }
    
    if (elapsed > thresholdMinutes) {
      return {
        id: `ALERT_PHARMACY_${order.id}`,
        severity,
        entityType: 'Order',
        entityId: order.id,
        message: `Medication "${order.serviceName}" not dispensed for ${elapsed} minutes (Threshold: ${thresholdMinutes} min)`,
        timeElapsed: elapsed,
        threshold: thresholdMinutes,
        triggeredAt: new Date().toISOString(),
      };
    }
    
    return null;
  }
  
  /**
   * IPD - Alert if daily vitals not recorded
   */
  static checkDailyVitals(
    admission: Admission,
    lastVitalTime?: string
  ): TimeAlert | null {
    
    if (admission.status !== 'Active') return null;
    
    const threshold = 8 * 60; // 8 hours
    let elapsed = threshold + 1;
    
    if (lastVitalTime) {
      const lastTime = new Date(lastVitalTime).getTime();
      const now = Date.now();
      elapsed = Math.floor((now - lastTime) / (1000 * 60));
    }
    
    if (elapsed > threshold) {
      return {
        id: `ALERT_VITALS_${admission.id}`,
        severity: 'Warning',
        entityType: 'Admission',
        entityId: admission.id,
        message: `Patient vitals not recorded for ${Math.floor(elapsed / 60)} hours (Threshold: 8 hours)`,
        timeElapsed: elapsed,
        threshold,
        triggeredAt: new Date().toISOString(),
      };
    }
    
    return null;
  }
  
  /**
   * PENDING BILLING - Alert if patient waiting for bill
   */
  static checkBillingDelay(
    visit: Visit,
    thresholdMinutes: number = 30
  ): TimeAlert | null {
    
    if (visit.status !== 'Completed') return null;
    
    const updatedAt = new Date(visit.updatedAt).getTime();
    const now = Date.now();
    const elapsed = Math.floor((now - updatedAt) / (1000 * 60));
    
    if (elapsed > thresholdMinutes) {
      return {
        id: `ALERT_BILLING_${visit.id}`,
        severity: 'Info',
        entityType: 'Visit',
        entityId: visit.id,
        message: `Patient waiting for billing for ${elapsed} minutes`,
        timeElapsed: elapsed,
        threshold: thresholdMinutes,
        triggeredAt: new Date().toISOString(),
      };
    }
    
    return null;
  }
}

// ==================== SUPERVISOR ESCALATION ====================

export interface Escalation {
  id: string;
  level: 1 | 2 | 3; // Level 1: Team Lead, Level 2: HOD, Level 3: Medical Director
  reason: string;
  entityType: string;
  entityId: string;
  triggeredBy?: string;
  triggeredAt: string;
  escalatedTo: string[];
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  resolvedBy?: string;
  resolvedAt?: string;
  resolution?: string;
  status: 'Pending' | 'Acknowledged' | 'Resolved' | 'Closed';
}

export class EscalationService {
  
  /**
   * CRITICAL LAB RESULT - Escalate to doctor immediately
   */
  static escalateCriticalLabResult(
    order: Order,
    resultValue: any,
    doctorId: string
  ): Escalation {
    return {
      id: `ESC_LAB_${order.id}_${Date.now()}`,
      level: 1,
      reason: `Critical lab result for test "${order.serviceName}" - Immediate doctor notification required`,
      entityType: 'Order',
      entityId: order.id,
      triggeredAt: new Date().toISOString(),
      escalatedTo: [doctorId],
      status: 'Pending',
    };
  }
  
  /**
   * STAT ORDER DELAY - Escalate to supervisor
   */
  static escalateStatOrderDelay(
    order: Order,
    delayMinutes: number,
    supervisorId: string
  ): Escalation {
    return {
      id: `ESC_STAT_${order.id}_${Date.now()}`,
      level: 2,
      reason: `STAT order "${order.serviceName}" pending for ${delayMinutes} minutes - Supervisor intervention required`,
      entityType: 'Order',
      entityId: order.id,
      triggeredAt: new Date().toISOString(),
      escalatedTo: [supervisorId],
      status: 'Pending',
    };
  }
  
  /**
   * MEDICATION ERROR - Escalate to pharmacy head
   */
  static escalateMedicationError(
    order: Order,
    errorType: string,
    errorDetails: string,
    pharmacyHeadId: string
  ): Escalation {
    return {
      id: `ESC_MED_ERR_${order.id}_${Date.now()}`,
      level: 2,
      reason: `Medication error detected: ${errorType} - "${errorDetails}"`,
      entityType: 'Order',
      entityId: order.id,
      triggeredAt: new Date().toISOString(),
      escalatedTo: [pharmacyHeadId],
      status: 'Pending',
    };
  }
  
  /**
   * SURGERY COMPLICATION - Escalate to medical director
   */
  static escalateSurgeryComplication(
    surgery: Surgery,
    complicationDetails: string,
    medicalDirectorId: string
  ): Escalation {
    return {
      id: `ESC_SURGERY_${surgery.id}_${Date.now()}`,
      level: 3,
      reason: `Surgery complication reported: "${complicationDetails}"`,
      entityType: 'Surgery',
      entityId: surgery.id,
      triggeredAt: new Date().toISOString(),
      escalatedTo: [medicalDirectorId],
      status: 'Pending',
    };
  }
  
  /**
   * PATIENT DETERIORATION - Escalate to senior doctor
   */
  static escalatePatientDeterioration(
    visit: Visit,
    vitalsConcern: string,
    seniorDoctorId: string
  ): Escalation {
    return {
      id: `ESC_DETERIORATION_${visit.id}_${Date.now()}`,
      level: 2,
      reason: `Patient showing signs of deterioration: "${vitalsConcern}" - Senior review required`,
      entityType: 'Visit',
      entityId: visit.id,
      triggeredAt: new Date().toISOString(),
      escalatedTo: [seniorDoctorId],
      status: 'Pending',
    };
  }
  
  /**
   * DISCHARGE AGAINST MEDICAL ADVICE - Escalate to HOD
   */
  static escalateDischargeAgainstAdvice(
    admission: Admission,
    reason: string,
    hodId: string
  ): Escalation {
    return {
      id: `ESC_DAMA_${admission.id}_${Date.now()}`,
      level: 2,
      reason: `Patient requesting discharge against medical advice: "${reason}" - HOD approval required`,
      entityType: 'Admission',
      entityId: admission.id,
      triggeredAt: new Date().toISOString(),
      escalatedTo: [hodId],
      status: 'Pending',
    };
  }
  
  /**
   * EMERGENCY CAPACITY - Escalate to admin
   */
  static escalateEmergencyCapacity(
    departmentId: string,
    waitingPatients: number,
    adminIds: string[]
  ): Escalation {
    return {
      id: `ESC_CAPACITY_${departmentId}_${Date.now()}`,
      level: 2,
      reason: `Emergency department at capacity - ${waitingPatients} patients waiting - Resource allocation needed`,
      entityType: 'Department',
      entityId: departmentId,
      triggeredAt: new Date().toISOString(),
      escalatedTo: adminIds,
      status: 'Pending',
    };
  }
}

// ==================== IMMUTABLE AUDIT LOGS ====================

export class ImmutableAuditService {
  
  private static auditLogs: Map<string, AuditLog> = new Map();
  
  /**
   * Create audit log (immutable - cannot be edited or deleted)
   */
  static createAuditLog(
    entityType: string,
    entityId: string,
    action: 'Create' | 'Update' | 'Delete' | 'View' | 'Sign' | 'Verify' | 'Cancel',
    userId: string,
    userName: string,
    ipAddress: string,
    previousValue?: any,
    newValue?: any
  ): AuditLog {
    
    const auditLog: AuditLog = {
      id: `AUDIT_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      entityType,
      entityId,
      action,
      previousValue: previousValue ? JSON.parse(JSON.stringify(previousValue)) : undefined,
      newValue: newValue ? JSON.parse(JSON.stringify(newValue)) : undefined,
      userId,
      userName,
      ipAddress,
      timestamp: new Date().toISOString(),
    };
    
    // Store immutably (no update/delete methods)
    this.auditLogs.set(auditLog.id, Object.freeze(auditLog));
    
    return auditLog;
  }
  
  /**
   * Get audit logs (read-only)
   */
  static getAuditLogs(filters: {
    entityType?: string;
    entityId?: string;
    userId?: string;
    action?: string;
    fromDate?: string;
    toDate?: string;
  }): AuditLog[] {
    
    let logs = Array.from(this.auditLogs.values());
    
    if (filters.entityType) {
      logs = logs.filter(l => l.entityType === filters.entityType);
    }
    
    if (filters.entityId) {
      logs = logs.filter(l => l.entityId === filters.entityId);
    }
    
    if (filters.userId) {
      logs = logs.filter(l => l.userId === filters.userId);
    }
    
    if (filters.action) {
      logs = logs.filter(l => l.action === filters.action);
    }
    
    if (filters.fromDate) {
      logs = logs.filter(l => l.timestamp >= filters.fromDate!);
    }
    
    if (filters.toDate) {
      logs = logs.filter(l => l.timestamp <= filters.toDate!);
    }
    
    // Sort by timestamp descending
    return logs.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }
  
  /**
   * Generate audit trail report
   */
  static generateAuditTrail(entityType: string, entityId: string): {
    entity: string;
    totalActions: number;
    timeline: AuditLog[];
    userActivity: Map<string, number>;
  } {
    
    const logs = this.getAuditLogs({ entityType, entityId });
    
    const userActivity = new Map<string, number>();
    logs.forEach(log => {
      userActivity.set(log.userName, (userActivity.get(log.userName) || 0) + 1);
    });
    
    return {
      entity: `${entityType}:${entityId}`,
      totalActions: logs.length,
      timeline: logs,
      userActivity,
    };
  }
  
  /**
   * Verify audit log integrity (check if tampered)
   */
  static verifyIntegrity(auditLogId: string): {
    isValid: boolean;
    reason?: string;
  } {
    
    const log = this.auditLogs.get(auditLogId);
    
    if (!log) {
      return { isValid: false, reason: 'Audit log not found' };
    }
    
    // Check if frozen (immutable)
    if (!Object.isFrozen(log)) {
      return { isValid: false, reason: 'Audit log is not immutable' };
    }
    
    // Check required fields
    if (!log.timestamp || !log.userId || !log.action) {
      return { isValid: false, reason: 'Missing required fields' };
    }
    
    // Check timestamp is not in future
    if (new Date(log.timestamp) > new Date()) {
      return { isValid: false, reason: 'Invalid timestamp (future date)' };
    }
    
    return { isValid: true };
  }
}

// ==================== CRITICAL VALUE CHECKS ====================

export class CriticalValueChecker {
  
  /**
   * Check if lab result is critical
   */
  static checkLabResultCritical(testName: string, value: number): {
    isCritical: boolean;
    message?: string;
    action?: string;
  } {
    
    const criticalRanges: Record<string, { low?: number; high?: number; unit: string }> = {
      'Hemoglobin': { low: 7, high: 20, unit: 'g/dL' },
      'WBC Count': { low: 2, high: 30, unit: '10^3/μL' },
      'Platelet Count': { low: 50, high: 1000, unit: '10^3/μL' },
      'Blood Sugar': { low: 50, high: 400, unit: 'mg/dL' },
      'Serum Creatinine': { high: 5, unit: 'mg/dL' },
      'Serum Potassium': { low: 2.5, high: 6.5, unit: 'mEq/L' },
      'Serum Sodium': { low: 120, high: 160, unit: 'mEq/L' },
    };
    
    const range = criticalRanges[testName];
    if (!range) return { isCritical: false };
    
    if (range.low && value < range.low) {
      return {
        isCritical: true,
        message: `${testName} critically low: ${value} ${range.unit} (Critical threshold: <${range.low})`,
        action: 'Notify doctor immediately',
      };
    }
    
    if (range.high && value > range.high) {
      return {
        isCritical: true,
        message: `${testName} critically high: ${value} ${range.unit} (Critical threshold: >${range.high})`,
        action: 'Notify doctor immediately',
      };
    }
    
    return { isCritical: false };
  }
  
  /**
   * Check if vitals are critical
   */
  static checkVitalsCritical(vitals: {
    bloodPressure?: { systolic: number; diastolic: number };
    pulse?: number;
    temperature?: number;
    oxygenSaturation?: number;
  }): {
    isCritical: boolean;
    concerns: string[];
    actions: string[];
  } {
    
    const concerns: string[] = [];
    const actions: string[] = [];
    
    // Blood Pressure
    if (vitals.bloodPressure) {
      const { systolic, diastolic } = vitals.bloodPressure;
      
      if (systolic > 180 || diastolic > 120) {
        concerns.push(`Hypertensive crisis: BP ${systolic}/${diastolic}`);
        actions.push('Immediate doctor review required');
      } else if (systolic < 90 || diastolic < 60) {
        concerns.push(`Hypotension: BP ${systolic}/${diastolic}`);
        actions.push('Monitor closely, consider IV fluids');
      }
    }
    
    // Pulse
    if (vitals.pulse) {
      if (vitals.pulse > 120) {
        concerns.push(`Tachycardia: Pulse ${vitals.pulse} bpm`);
        actions.push('ECG recommended');
      } else if (vitals.pulse < 50) {
        concerns.push(`Bradycardia: Pulse ${vitals.pulse} bpm`);
        actions.push('Cardiac monitoring required');
      }
    }
    
    // Temperature
    if (vitals.temperature) {
      if (vitals.temperature > 103) {
        concerns.push(`High fever: ${vitals.temperature}°F`);
        actions.push('Antipyretics and close monitoring');
      } else if (vitals.temperature < 95) {
        concerns.push(`Hypothermia: ${vitals.temperature}°F`);
        actions.push('Warming measures required');
      }
    }
    
    // Oxygen Saturation
    if (vitals.oxygenSaturation) {
      if (vitals.oxygenSaturation < 90) {
        concerns.push(`Low oxygen saturation: ${vitals.oxygenSaturation}%`);
        actions.push('Oxygen therapy required immediately');
      }
    }
    
    return {
      isCritical: concerns.length > 0,
      concerns,
      actions,
    };
  }
}
