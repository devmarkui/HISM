/**
 * WORKFLOW SERVICE
 * Enforces hospital-grade business rules and state transitions
 * Implements order-driven workflows and clinical-financial separation
 */

import type {
  Patient,
  Visit,
  VisitStatus,
  Encounter,
  Order,
  OrderStatus,
  OrderType,
  Invoice,
  Payment,
  Admission,
  Surgery,
  LabourCase,
  Appointment,
  AppointmentStatus,
  StockBatch,
  AuditLog,
} from '../types/core-entities';

// ==================== WORKFLOW VALIDATION ====================

export class WorkflowService {
  
  /**
   * PATIENT REGISTRATION WORKFLOW
   * Patient arrival → Search → Registration → Unique Patient ID → Visit creation
   */
  static createPatientWorkflow(patientData: Partial<Patient>): {
    success: boolean;
    patient?: Patient;
    error?: string;
  } {
    // Validate required fields
    if (!patientData.firstName || !patientData.lastName) {
      return { success: false, error: 'Patient name is required' };
    }
    
    if (!patientData.phone) {
      return { success: false, error: 'Phone number is required' };
    }
    
    if (!patientData.gender) {
      return { success: false, error: 'Gender is required' };
    }
    
    // Generate unique Patient ID
    const patientId = this.generatePatientId();
    const uhid = this.generateUHID();
    
    const patient: Patient = {
      id: patientId,
      uhid: uhid,
      registrationDate: new Date().toISOString(),
      firstName: patientData.firstName,
      lastName: patientData.lastName,
      dateOfBirth: patientData.dateOfBirth || '',
      age: patientData.age || 0,
      gender: patientData.gender,
      bloodGroup: patientData.bloodGroup,
      phone: patientData.phone,
      email: patientData.email,
      address: patientData.address || { country: 'India' },
      emergencyContact: patientData.emergencyContact,
      allergies: patientData.allergies || [],
      chronicConditions: patientData.chronicConditions || [],
      status: 'Active',
      createdBy: 'SYSTEM', // Replace with actual user
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return { success: true, patient };
  }
  
  /**
   * VISIT CREATION WORKFLOW
   * Registration → Visit creation → Department allocation
   */
  static createVisitWorkflow(
    patientId: string,
    visitType: 'OPD' | 'IPD' | 'Emergency' | 'Day-Care' | 'Labour',
    department: string,
    chiefComplaint?: string
  ): { success: boolean; visit?: Visit; error?: string } {
    
    if (!patientId) {
      return { success: false, error: 'Patient ID is required' };
    }
    
    const visitId = this.generateVisitId();
    
    const visit: Visit = {
      id: visitId,
      patientId,
      type: visitType,
      status: 'Registered',
      visitDate: new Date().toISOString(),
      department,
      chiefComplaint,
      invoiceIds: [],
      createdBy: 'SYSTEM',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    // Generate token for OPD
    if (visitType === 'OPD') {
      visit.tokenNumber = this.generateTokenNumber(department);
    }
    
    return { success: true, visit };
  }
  
  /**
   * APPOINTMENT TO VISIT CONVERSION
   * When patient checks in for appointment
   */
  static checkInAppointment(
    appointment: Appointment,
    patientId: string
  ): { success: boolean; visit?: Visit; error?: string } {
    
    if (appointment.status !== 'Scheduled' && appointment.status !== 'Confirmed') {
      return { success: false, error: 'Appointment cannot be checked in' };
    }
    
    // Create visit from appointment
    return this.createVisitWorkflow(
      patientId,
      'OPD',
      appointment.departmentId,
      appointment.chiefComplaint
    );
  }
  
  /**
   * VISIT STATUS TRANSITION
   * Validates and transitions visit status
   */
  static transitionVisitStatus(
    currentStatus: VisitStatus,
    newStatus: VisitStatus
  ): { success: boolean; error?: string } {
    
    const allowedTransitions: Record<VisitStatus, VisitStatus[]> = {
      'Registered': ['In-Progress', 'Cancelled'],
      'In-Progress': ['Completed', 'Cancelled'],
      'Completed': ['Billed', 'Cancelled'],
      'Billed': ['Discharged'],
      'Discharged': [],
      'Cancelled': [],
    };
    
    const allowed = allowedTransitions[currentStatus];
    
    if (!allowed.includes(newStatus)) {
      return {
        success: false,
        error: `Cannot transition from ${currentStatus} to ${newStatus}`,
      };
    }
    
    return { success: true };
  }
  
  /**
   * ORDER CREATION WORKFLOW
   * Encounter → Clinical notes → Diagnosis → Orders
   */
  static createOrder(
    patientId: string,
    visitId: string,
    encounterId: string,
    orderType: OrderType,
    serviceId: string,
    serviceName: string,
    orderedBy: string,
    department: string,
    priority: 'Routine' | 'Urgent' | 'STAT' | 'ASAP' = 'Routine',
    clinicalNotes?: string
  ): { success: boolean; order?: Order; error?: string } {
    
    const orderId = this.generateOrderId();
    
    const order: Order = {
      id: orderId,
      patientId,
      visitId,
      encounterId,
      type: orderType,
      serviceId,
      serviceName,
      orderedBy,
      orderedAt: new Date().toISOString(),
      department,
      priority,
      clinicalNotes,
      status: 'Ordered',
      quantity: 1,
      billingStatus: 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return { success: true, order };
  }
  
  /**
   * ORDER STATUS TRANSITION
   * Validates order workflow transitions
   */
  static transitionOrderStatus(
    currentStatus: OrderStatus,
    newStatus: OrderStatus
  ): { success: boolean; error?: string } {
    
    const allowedTransitions: Record<OrderStatus, OrderStatus[]> = {
      'Draft': ['Ordered', 'Cancelled'],
      'Ordered': ['Acknowledged', 'Cancelled'],
      'Acknowledged': ['In-Progress', 'Rejected', 'Cancelled'],
      'In-Progress': ['Completed', 'Cancelled'],
      'Completed': ['Resulted', 'Verified'],
      'Resulted': ['Verified'],
      'Verified': [],
      'Cancelled': [],
      'Rejected': [],
    };
    
    const allowed = allowedTransitions[currentStatus];
    
    if (!allowed.includes(newStatus)) {
      return {
        success: false,
        error: `Cannot transition order from ${currentStatus} to ${newStatus}`,
      };
    }
    
    return { success: true };
  }
  
  /**
   * LABORATORY WORKFLOW
   * Order → Sample collection → Processing → Verification → Result publication
   */
  static processLabOrder(
    order: Order,
    action: 'collect' | 'process' | 'result' | 'verify'
  ): { success: boolean; newStatus?: OrderStatus; error?: string } {
    
    if (order.type !== 'Laboratory') {
      return { success: false, error: 'Not a laboratory order' };
    }
    
    switch (action) {
      case 'collect':
        if (order.status !== 'Ordered') {
          return { success: false, error: 'Order must be in Ordered state' };
        }
        return { success: true, newStatus: 'Acknowledged' };
        
      case 'process':
        if (order.status !== 'Acknowledged') {
          return { success: false, error: 'Sample must be collected first' };
        }
        return { success: true, newStatus: 'In-Progress' };
        
      case 'result':
        if (order.status !== 'In-Progress') {
          return { success: false, error: 'Test must be in progress' };
        }
        return { success: true, newStatus: 'Resulted' };
        
      case 'verify':
        if (order.status !== 'Resulted') {
          return { success: false, error: 'Results must be entered first' };
        }
        return { success: true, newStatus: 'Verified' };
        
      default:
        return { success: false, error: 'Invalid action' };
    }
  }
  
  /**
   * PHARMACY WORKFLOW WITH STOCK VALIDATION
   * Prescription → Stock validation → Batch & expiry check → Dispense → Stock deduction
   */
  static validatePharmacyDispense(
    order: Order,
    stockBatches: StockBatch[]
  ): { success: boolean; batch?: StockBatch; error?: string } {
    
    if (order.type !== 'Pharmacy') {
      return { success: false, error: 'Not a pharmacy order' };
    }
    
    // Find active batches with stock
    const availableBatches = stockBatches.filter(
      b => b.status === 'Active' && b.remainingQuantity >= order.quantity
    );
    
    if (availableBatches.length === 0) {
      return { success: false, error: 'Insufficient stock' };
    }
    
    // Check expiry - use batch expiring soonest (FEFO - First Expiry First Out)
    const validBatches = availableBatches.filter(b => {
      const expiryDate = new Date(b.expiryDate);
      const today = new Date();
      return expiryDate > today;
    });
    
    if (validBatches.length === 0) {
      return { success: false, error: 'No valid batches (all expired)' };
    }
    
    // Sort by expiry date
    validBatches.sort((a, b) => 
      new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
    );
    
    return { success: true, batch: validBatches[0] };
  }
  
  /**
   * BILLING WORKFLOW
   * Completed services → Invoice → Payment → Receipt
   */
  static createInvoiceFromOrders(
    patientId: string,
    visitId: string,
    completedOrders: Order[]
  ): { success: boolean; invoice?: Invoice; error?: string } {
    
    // Validate all orders are completed
    const incompleteOrders = completedOrders.filter(
      o => !['Completed', 'Resulted', 'Verified'].includes(o.status)
    );
    
    if (incompleteOrders.length > 0) {
      return {
        success: false,
        error: `${incompleteOrders.length} orders are not completed`,
      };
    }
    
    // Calculate totals
    let subtotal = 0;
    const items = completedOrders.map(order => {
      const itemTotal = (order.unitPrice || 0) * order.quantity;
      subtotal += itemTotal;
      
      return {
        id: this.generateId('ITEM'),
        serviceId: order.serviceId,
        serviceName: order.serviceName,
        orderId: order.id,
        quantity: order.quantity,
        unitPrice: order.unitPrice || 0,
        totalAmount: itemTotal,
      };
    });
    
    const invoiceId = this.generateInvoiceId();
    
    const invoice: Invoice = {
      id: invoiceId,
      invoiceNumber: this.generateInvoiceNumber(),
      patientId,
      visitId,
      invoiceDate: new Date().toISOString(),
      items,
      subtotal,
      discountAmount: 0,
      taxAmount: 0,
      totalAmount: subtotal,
      status: 'Pending',
      paidAmount: 0,
      balanceAmount: subtotal,
      paymentIds: [],
      createdBy: 'SYSTEM',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return { success: true, invoice };
  }
  
  /**
   * PAYMENT PROCESSING
   * Payment → Update invoice → Generate receipt
   */
  static processPayment(
    invoice: Invoice,
    amount: number,
    paymentMethod: 'Cash' | 'Card' | 'UPI' | 'Online' | 'Cheque' | 'Insurance',
    receivedBy: string
  ): { success: boolean; payment?: Payment; updatedInvoice?: Invoice; error?: string } {
    
    if (invoice.status === 'Paid') {
      return { success: false, error: 'Invoice already paid' };
    }
    
    if (amount > invoice.balanceAmount) {
      return { success: false, error: 'Payment exceeds balance amount' };
    }
    
    const paymentId = this.generatePaymentId();
    
    const payment: Payment = {
      id: paymentId,
      receiptNumber: this.generateReceiptNumber(),
      patientId: invoice.patientId,
      invoiceId: invoice.id,
      paymentDate: new Date().toISOString(),
      amount,
      paymentMethod,
      status: 'Completed',
      receivedBy,
      createdAt: new Date().toISOString(),
    };
    
    // Update invoice
    const newPaidAmount = invoice.paidAmount + amount;
    const newBalanceAmount = invoice.totalAmount - newPaidAmount;
    
    const updatedInvoice: Invoice = {
      ...invoice,
      paidAmount: newPaidAmount,
      balanceAmount: newBalanceAmount,
      status: newBalanceAmount === 0 ? 'Paid' : 'Partial',
      paymentIds: [...invoice.paymentIds, paymentId],
      updatedAt: new Date().toISOString(),
    };
    
    return { success: true, payment, updatedInvoice };
  }
  
  /**
   * IPD ADMISSION WORKFLOW
   * Admission → Bed allocation → Daily care → Orders → Discharge
   */
  static createAdmission(
    patientId: string,
    visitId: string,
    bedId: string,
    wardId: string,
    admittingDoctorId: string,
    departmentId: string,
    admissionReason: string,
    provisionalDiagnosis: string
  ): { success: boolean; admission?: Admission; error?: string } {
    
    const admissionId = this.generateAdmissionId();
    
    const admission: Admission = {
      id: admissionId,
      patientId,
      visitId,
      admissionDate: new Date().toISOString(),
      admittingDoctorId,
      departmentId,
      bedId,
      wardId,
      admissionReason,
      provisionalDiagnosis,
      status: 'Active',
      createdBy: 'SYSTEM',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return { success: true, admission };
  }
  
  /**
   * SURGERY WORKFLOW
   * OT request → Scheduling → Pre-op checklist → Surgery → Post-op notes
   */
  static scheduleSurgery(
    patientId: string,
    visitId: string,
    surgeryName: string,
    procedureType: 'Elective' | 'Emergency',
    primarySurgeon: string,
    preOpDiagnosis: string,
    scheduledDate?: string
  ): { success: boolean; surgery?: Surgery; error?: string } {
    
    const surgeryId = this.generateSurgeryId();
    
    const surgery: Surgery = {
      id: surgeryId,
      patientId,
      visitId,
      surgeryName,
      procedureType,
      requestedDate: new Date().toISOString(),
      scheduledDate,
      primarySurgeon,
      preOpDiagnosis,
      status: scheduledDate ? 'Scheduled' : 'Requested',
      createdBy: 'SYSTEM',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return { success: true, surgery };
  }
  
  /**
   * LABOUR & CHILDBIRTH WORKFLOW
   * Antenatal → Labour admission → Delivery → Newborn creation → Dual discharge
   */
  static createLabourCase(
    motherId: string,
    motherVisitId: string,
    gravida: number,
    para: number,
    lmp: string,
    edd: string,
    gestationalAge: number,
    attendingDoctor: string
  ): { success: boolean; labourCase?: LabourCase; error?: string } {
    
    const labourCaseId = this.generateLabourCaseId();
    
    const labourCase: LabourCase = {
      id: labourCaseId,
      motherId,
      motherVisitId,
      gravida,
      para,
      lmp,
      edd,
      gestationalAge,
      admissionDate: new Date().toISOString(),
      admissionReason: 'Labour admission',
      status: 'Admitted',
      attendingDoctor,
      createdBy: 'SYSTEM',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return { success: true, labourCase };
  }
  
  /**
   * NEWBORN REGISTRATION
   * Creates baby patient linked to mother
   */
  static createNewbornPatient(
    labourCase: LabourCase,
    motherPatient: Patient,
    gender: 'Male' | 'Female',
    birthWeight: number,
    apgarScore1Min: number,
    apgarScore5Min: number
  ): { success: boolean; babyPatient?: Patient; error?: string } {
    
    // Generate baby patient
    const babyId = this.generatePatientId();
    
    const babyPatient: Patient = {
      id: babyId,
      uhid: this.generateUHID(),
      registrationDate: new Date().toISOString(),
      firstName: `Baby of ${motherPatient.firstName}`,
      lastName: motherPatient.lastName,
      dateOfBirth: new Date().toISOString(),
      age: 0,
      gender,
      phone: motherPatient.phone,
      address: motherPatient.address,
      emergencyContact: motherPatient.emergencyContact,
      status: 'Active',
      createdBy: 'SYSTEM',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    return { success: true, babyPatient };
  }
  
  /**
   * AUDIT LOG CREATION
   * Creates audit trail for all critical actions
   */
  static createAuditLog(
    entityType: string,
    entityId: string,
    action: 'Create' | 'Update' | 'Delete' | 'View' | 'Sign' | 'Verify' | 'Cancel',
    userId: string,
    userName: string,
    previousValue?: any,
    newValue?: any
  ): AuditLog {
    
    return {
      id: this.generateId('AUDIT'),
      entityType,
      entityId,
      action,
      previousValue,
      newValue,
      userId,
      userName,
      timestamp: new Date().toISOString(),
    };
  }
  
  // ==================== ID GENERATORS ====================
  
  private static generatePatientId(): string {
    return `P${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`;
  }
  
  private static generateUHID(): string {
    return `UHID${String(Math.floor(Math.random() * 10000000)).padStart(8, '0')}`;
  }
  
  private static generateVisitId(): string {
    return `V${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`;
  }
  
  private static generateOrderId(): string {
    return `ORD${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`;
  }
  
  private static generateInvoiceId(): string {
    return `INV${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`;
  }
  
  private static generateInvoiceNumber(): string {
    const year = new Date().getFullYear();
    const month = String(new Date().getMonth() + 1).padStart(2, '0');
    const seq = String(Math.floor(Math.random() * 100000)).padStart(5, '0');
    return `INV/${year}/${month}/${seq}`;
  }
  
  private static generatePaymentId(): string {
    return `PAY${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`;
  }
  
  private static generateReceiptNumber(): string {
    const year = new Date().getFullYear();
    const seq = String(Math.floor(Math.random() * 100000)).padStart(5, '0')}`;
    return `RCP/${year}/${seq}`;
  }
  
  private static generateAdmissionId(): string {
    return `ADM${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`;
  }
  
  private static generateSurgeryId(): string {
    return `SURG${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`;
  }
  
  private static generateLabourCaseId(): string {
    return `LAB${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`;
  }
  
  private static generateTokenNumber(department: string): string {
    const deptCode = department.substring(0, 3).toUpperCase();
    const seq = String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
    return `${deptCode}-${seq}`;
  }
  
  private static generateId(prefix: string): string {
    return `${prefix}${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`;
  }
}

// ==================== BUSINESS RULE VALIDATORS ====================

export class BusinessRules {
  
  /**
   * Validate patient can have new visit
   */
  static canCreateVisit(patient: Patient): boolean {
    return patient.status === 'Active';
  }
  
  /**
   * Validate doctor can order specific service
   */
  static canOrderService(
    doctorId: string,
    serviceType: OrderType,
    departmentId: string
  ): boolean {
    // In real system, check doctor credentials and department authorization
    return true;
  }
  
  /**
   * Validate order can be billed
   */
  static canBillOrder(order: Order): boolean {
    return ['Completed', 'Resulted', 'Verified'].includes(order.status);
  }
  
  /**
   * Validate patient can be discharged
   */
  static canDischarge(visit: Visit, pendingOrders: Order[], invoice?: Invoice): {
    canDischarge: boolean;
    reasons: string[];
  } {
    const reasons: string[] = [];
    
    // Check for pending orders
    if (pendingOrders.length > 0) {
      reasons.push(`${pendingOrders.length} orders pending completion`);
    }
    
    // Check billing
    if (!invoice) {
      reasons.push('Invoice not generated');
    } else if (invoice.status !== 'Paid') {
      reasons.push(`Outstanding balance: ₹${invoice.balanceAmount}`);
    }
    
    return {
      canDischarge: reasons.length === 0,
      reasons,
    };
  }
  
  /**
   * Validate stock batch can be used
   */
  static canUseStockBatch(batch: StockBatch, quantity: number): {
    canUse: boolean;
    reason?: string;
  } {
    if (batch.status !== 'Active') {
      return { canUse: false, reason: 'Batch is not active' };
    }
    
    if (batch.remainingQuantity < quantity) {
      return { canUse: false, reason: 'Insufficient quantity' };
    }
    
    const expiryDate = new Date(batch.expiryDate);
    const today = new Date();
    
    if (expiryDate <= today) {
      return { canUse: false, reason: 'Batch expired' };
    }
    
    // Warn if expiring within 30 days
    const daysToExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysToExpiry <= 30) {
      return { canUse: true, reason: `Expires in ${daysToExpiry} days` };
    }
    
    return { canUse: true };
  }
}
