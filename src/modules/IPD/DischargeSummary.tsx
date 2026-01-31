import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Printer, User, Calendar, Activity, Pill, TestTube, DollarSign, Download } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import type { User as UserType } from '../../App';
import { canCreate } from '../../config/permissions';

interface DischargeSummaryProps {
  user: UserType;
}

interface DischargeData {
  patientName: string;
  patientId: string;
  age: number;
  gender: string;
  admissionDate: string;
  dischargeDate: string;
  totalDays: number;
  ward: string;
  bedNumber: string;
  admittingDoctor: string;
  consultingDoctors: string[];
  
  admissionDiagnosis: string;
  finalDiagnosis: string;
  chiefComplaints: string;
  historyOfPresentIllness: string;
  pastMedicalHistory: string;
  
  investigations: Array<{
    date: string;
    test: string;
    result: string;
  }>;
  
  treatmentGiven: Array<{
    medication: string;
    dosage: string;
    duration: string;
  }>;
  
  proceduresPerformed: Array<{
    date: string;
    procedure: string;
    performedBy: string;
  }>;
  
  conditionAtDischarge: string;
  dischargeAdvice: string[];
  dischargeMedications: Array<{
    medication: string;
    dosage: string;
    duration: string;
  }>;
  
  followUpDate: string;
  followUpDoctor: string;
  dietaryInstructions: string;
  activityRestrictions: string;
  
  billingDetails: {
    roomCharges: number;
    consultationFees: number;
    labCharges: number;
    medicationCharges: number;
    procedureCharges: number;
    total: number;
    paid: number;
    balance: number;
  };
}

const mockDischargeData: DischargeData = {
  patientName: 'John Doe',
  patientId: 'P001',
  age: 45,
  gender: 'Male',
  admissionDate: '2025-01-22',
  dischargeDate: '2025-01-29',
  totalDays: 7,
  ward: 'General Ward - A',
  bedNumber: 'A-204',
  admittingDoctor: 'Dr. Michael Chen',
  consultingDoctors: ['Dr. Sarah Wilson - Cardiology', 'Dr. Emily Watson - Internal Medicine'],
  
  admissionDiagnosis: 'Acute Coronary Syndrome',
  finalDiagnosis: 'Non-ST Elevation Myocardial Infarction (NSTEMI)',
  chiefComplaints: 'Severe chest pain radiating to left arm, shortness of breath',
  historyOfPresentIllness: 'Patient presented with sudden onset severe retrosternal chest pain for 2 hours duration, associated with sweating and nausea.',
  pastMedicalHistory: 'Hypertension (5 years), Type 2 Diabetes Mellitus (3 years), smoking (20 pack-years)',
  
  investigations: [
    { date: '2025-01-22', test: 'ECG', result: 'ST depression in leads V4-V6' },
    { date: '2025-01-22', test: 'Troponin-I', result: 'Elevated (2.5 ng/mL)' },
    { date: '2025-01-23', test: 'Echocardiography', result: 'Mild LV dysfunction, EF 45%' },
    { date: '2025-01-24', test: 'Coronary Angiography', result: '70% LAD stenosis' },
    { date: '2025-01-26', test: 'Lipid Profile', result: 'Total Cholesterol 245 mg/dL, LDL 165 mg/dL' },
  ],
  
  treatmentGiven: [
    { medication: 'Aspirin 325mg', dosage: 'Once daily', duration: '7 days' },
    { medication: 'Clopidogrel 75mg', dosage: 'Once daily', duration: '7 days' },
    { medication: 'Atorvastatin 80mg', dosage: 'Once daily at bedtime', duration: '7 days' },
    { medication: 'Metoprolol 50mg', dosage: 'Twice daily', duration: '7 days' },
    { medication: 'Enoxaparin 60mg', dosage: 'Subcutaneous twice daily', duration: '3 days' },
  ],
  
  proceduresPerformed: [
    { date: '2025-01-24', procedure: 'Coronary Angiography with PCI and stenting of LAD', performedBy: 'Dr. Michael Chen' },
  ],
  
  conditionAtDischarge: 'Stable, chest pain free, vitals stable',
  dischargeAdvice: [
    'Continue medications as prescribed',
    'Cardiac rehabilitation program enrollment',
    'Strict dietary modifications - low fat, low salt diet',
    'Regular blood sugar monitoring',
    'Blood pressure monitoring twice daily',
    'Avoid strenuous activities for 2 weeks',
    'Smoking cessation mandatory',
    'Weight reduction if overweight',
  ],
  
  dischargeMedications: [
    { medication: 'Aspirin 75mg', dosage: '1 tablet once daily', duration: 'Lifelong' },
    { medication: 'Clopidogrel 75mg', dosage: '1 tablet once daily', duration: '1 year' },
    { medication: 'Atorvastatin 40mg', dosage: '1 tablet at bedtime', duration: 'Lifelong' },
    { medication: 'Metoprolol 25mg', dosage: '1 tablet twice daily', duration: 'Lifelong' },
    { medication: 'Ramipril 2.5mg', dosage: '1 tablet once daily', duration: 'Lifelong' },
  ],
  
  followUpDate: '2025-02-05',
  followUpDoctor: 'Dr. Michael Chen - Cardiology OPD',
  dietaryInstructions: 'Low fat, low salt, diabetic diet. Avoid fried foods, reduce refined sugar intake, increase fiber.',
  activityRestrictions: 'Avoid heavy lifting and strenuous exercise for 2 weeks. Gradual return to normal activities.',
  
  billingDetails: {
    roomCharges: 3500,
    consultationFees: 1200,
    labCharges: 2800,
    medicationCharges: 1500,
    procedureCharges: 15000,
    total: 24000,
    paid: 20000,
    balance: 4000,
  },
};

export default function DischargeSummary({ user }: DischargeSummaryProps) {
  const [data] = useState<DischargeData>(mockDischargeData);
  const canGenerate = canCreate(user.role, 'ipd-ward');

  const handlePrintSummary = () => {
    const summaryContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Discharge Summary - ${data.patientId}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: Arial, sans-serif; padding: 20mm; font-size: 11pt; line-height: 1.4; }
            .header {
              text-align: center;
              margin-bottom: 20px;
              border-bottom: 3px solid #2563eb;
              padding-bottom: 15px;
            }
            .title { font-size: 20pt; font-weight: bold; color: #2563eb; margin-bottom: 5px; }
            .subtitle { font-size: 10pt; color: #666; }
            .section { margin: 15px 0; page-break-inside: avoid; }
            .section-title {
              font-size: 12pt;
              font-weight: bold;
              color: #1f2937;
              margin-bottom: 8px;
              padding-bottom: 4px;
              border-bottom: 2px solid #e5e7eb;
            }
            .patient-info {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 10px;
              padding: 12px;
              background: #f3f4f6;
              border-radius: 6px;
              margin-bottom: 15px;
            }
            .info-row { display: flex; gap: 8px; }
            .info-label { font-weight: bold; min-width: 140px; }
            table { width: 100%; border-collapse: collapse; margin: 10px 0; }
            th { background: #f3f4f6; padding: 8px; text-align: left; font-weight: bold; border: 1px solid #ddd; }
            td { padding: 8px; border: 1px solid #ddd; }
            ul { margin-left: 20px; }
            li { margin: 4px 0; }
            .billing-table { margin-top: 10px; }
            .billing-total { font-weight: bold; background: #fef3c7; }
            .footer { margin-top: 30px; padding-top: 15px; border-top: 1px solid #ddd; }
            .signature-section {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 40px;
              margin-top: 30px;
            }
            .signature-line { border-top: 2px solid #000; margin-top: 40px; padding-top: 8px; font-size: 10pt; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="title">DISCHARGE SUMMARY</div>
            <div class="subtitle">Hospital Name - Inpatient Department</div>
          </div>

          <div class="patient-info">
            <div class="info-row"><span class="info-label">Patient Name:</span><span>${data.patientName}</span></div>
            <div class="info-row"><span class="info-label">Patient ID:</span><span>${data.patientId}</span></div>
            <div class="info-row"><span class="info-label">Age / Gender:</span><span>${data.age} years / ${data.gender}</span></div>
            <div class="info-row"><span class="info-label">Ward / Bed:</span><span>${data.ward} / ${data.bedNumber}</span></div>
            <div class="info-row"><span class="info-label">Admission Date:</span><span>${data.admissionDate}</span></div>
            <div class="info-row"><span class="info-label">Discharge Date:</span><span>${data.dischargeDate}</span></div>
            <div class="info-row"><span class="info-label">Total Days:</span><span>${data.totalDays} days</span></div>
            <div class="info-row"><span class="info-label">Admitting Doctor:</span><span>${data.admittingDoctor}</span></div>
          </div>

          <div class="section">
            <div class="section-title">Consulting Doctors</div>
            <ul>
              ${data.consultingDoctors.map(doc => `<li>${doc}</li>`).join('')}
            </ul>
          </div>

          <div class="section">
            <div class="section-title">Diagnosis</div>
            <p><strong>Admission Diagnosis:</strong> ${data.admissionDiagnosis}</p>
            <p><strong>Final Diagnosis:</strong> ${data.finalDiagnosis}</p>
          </div>

          <div class="section">
            <div class="section-title">Clinical History</div>
            <p><strong>Chief Complaints:</strong> ${data.chiefComplaints}</p>
            <p style="margin-top:8px;"><strong>History of Present Illness:</strong> ${data.historyOfPresentIllness}</p>
            <p style="margin-top:8px;"><strong>Past Medical History:</strong> ${data.pastMedicalHistory}</p>
          </div>

          <div class="section">
            <div class="section-title">Investigations</div>
            <table>
              <thead>
                <tr><th>Date</th><th>Investigation</th><th>Result</th></tr>
              </thead>
              <tbody>
                ${data.investigations.map(inv => `
                  <tr><td>${inv.date}</td><td>${inv.test}</td><td>${inv.result}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div class="section">
            <div class="section-title">Treatment Given During Hospital Stay</div>
            <table>
              <thead>
                <tr><th>Medication</th><th>Dosage</th><th>Duration</th></tr>
              </thead>
              <tbody>
                ${data.treatmentGiven.map(med => `
                  <tr><td>${med.medication}</td><td>${med.dosage}</td><td>${med.duration}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          ${data.proceduresPerformed.length > 0 ? `
            <div class="section">
              <div class="section-title">Procedures Performed</div>
              <table>
                <thead>
                  <tr><th>Date</th><th>Procedure</th><th>Performed By</th></tr>
                </thead>
                <tbody>
                  ${data.proceduresPerformed.map(proc => `
                    <tr><td>${proc.date}</td><td>${proc.procedure}</td><td>${proc.performedBy}</td></tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : ''}

          <div class="section">
            <div class="section-title">Condition at Discharge</div>
            <p>${data.conditionAtDischarge}</p>
          </div>

          <div class="section">
            <div class="section-title">Discharge Medications</div>
            <table>
              <thead>
                <tr><th>Medication</th><th>Dosage</th><th>Duration</th></tr>
              </thead>
              <tbody>
                ${data.dischargeMedications.map(med => `
                  <tr><td>${med.medication}</td><td>${med.dosage}</td><td>${med.duration}</td></tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div class="section">
            <div class="section-title">Discharge Advice</div>
            <ul>
              ${data.dischargeAdvice.map(advice => `<li>${advice}</li>`).join('')}
            </ul>
          </div>

          <div class="section">
            <div class="section-title">Follow-Up Instructions</div>
            <p><strong>Follow-up Date:</strong> ${data.followUpDate}</p>
            <p><strong>Follow-up with:</strong> ${data.followUpDoctor}</p>
            <p style="margin-top:8px;"><strong>Dietary Instructions:</strong> ${data.dietaryInstructions}</p>
            <p style="margin-top:8px;"><strong>Activity Restrictions:</strong> ${data.activityRestrictions}</p>
          </div>

          <div class="section">
            <div class="section-title">Billing Summary</div>
            <table class="billing-table">
              <tr><td>Room Charges</td><td style="text-align:right;">$${data.billingDetails.roomCharges.toFixed(2)}</td></tr>
              <tr><td>Consultation Fees</td><td style="text-align:right;">$${data.billingDetails.consultationFees.toFixed(2)}</td></tr>
              <tr><td>Laboratory Charges</td><td style="text-align:right;">$${data.billingDetails.labCharges.toFixed(2)}</td></tr>
              <tr><td>Medication Charges</td><td style="text-align:right;">$${data.billingDetails.medicationCharges.toFixed(2)}</td></tr>
              <tr><td>Procedure Charges</td><td style="text-align:right;">$${data.billingDetails.procedureCharges.toFixed(2)}</td></tr>
              <tr class="billing-total"><td>Total</td><td style="text-align:right;">$${data.billingDetails.total.toFixed(2)}</td></tr>
              <tr><td>Paid</td><td style="text-align:right;">$${data.billingDetails.paid.toFixed(2)}</td></tr>
              <tr class="billing-total"><td>Balance Due</td><td style="text-align:right;">$${data.billingDetails.balance.toFixed(2)}</td></tr>
            </table>
          </div>

          <div class="footer">
            <div class="signature-section">
              <div>
                <div class="signature-line">
                  <strong>Discharged By:</strong><br/>
                  ${data.admittingDoctor}<br/>
                  Date: ${data.dischargeDate}
                </div>
              </div>
              <div>
                <div class="signature-line">
                  <strong>Patient / Attendant Signature</strong><br/>
                  <br/>
                  Date: ${data.dischargeDate}
                </div>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    const printWindow = window.open('', '', 'width=800,height=600');
    if (!printWindow) {
      toast.error('Please allow popups to print discharge summary');
      return;
    }

    printWindow.document.write(summaryContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
      toast.success('Discharge summary sent to printer');
    }, 250);
  };

  const handleGenerateInvoice = () => {
    toast.success('Final invoice generated and sent to billing');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-2">Discharge Summary</h1>
            <p className="text-gray-600">Generate comprehensive discharge summary and final invoice</p>
          </div>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrintSummary}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Printer className="w-4 h-4" />
              Print Summary
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGenerateInvoice}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              Generate Invoice
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Patient Info Card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Patient</p>
              <p className="font-semibold text-gray-900">{data.patientName}</p>
              <p className="text-xs text-gray-500">{data.patientId}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Admission</p>
              <p className="font-semibold text-gray-900">{data.admissionDate}</p>
              <p className="text-xs text-gray-500">{data.totalDays} days</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Activity className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Ward / Bed</p>
              <p className="font-semibold text-gray-900">{data.ward}</p>
              <p className="text-xs text-gray-500">{data.bedNumber}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Bill</p>
              <p className="font-semibold text-gray-900">${data.billingDetails.total}</p>
              <p className="text-xs text-red-600">Due: ${data.billingDetails.balance}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Summary Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Diagnosis */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Diagnosis</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-600">Admission Diagnosis</p>
                <p className="text-gray-900">{data.admissionDiagnosis}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Final Diagnosis</p>
                <p className="text-gray-900 font-semibold">{data.finalDiagnosis}</p>
              </div>
            </div>
          </motion.div>

          {/* Clinical History */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.05 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Clinical History</h2>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-medium text-gray-600">Chief Complaints</p>
                <p className="text-gray-900">{data.chiefComplaints}</p>
              </div>
              <div>
                <p className="font-medium text-gray-600">History of Present Illness</p>
                <p className="text-gray-900">{data.historyOfPresentIllness}</p>
              </div>
              <div>
                <p className="font-medium text-gray-600">Past Medical History</p>
                <p className="text-gray-900">{data.pastMedicalHistory}</p>
              </div>
            </div>
          </motion.div>

          {/* Investigations */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <TestTube className="w-5 h-5 text-purple-600" />
              Investigations
            </h2>
            <div className="space-y-2">
              {data.investigations.map((inv, idx) => (
                <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium text-gray-900">{inv.test}</span>
                    <span className="text-xs text-gray-500">{inv.date}</span>
                  </div>
                  <p className="text-sm text-gray-600">{inv.result}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Treatment & Medications */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Pill className="w-5 h-5 text-green-600" />
              Discharge Medications
            </h2>
            <div className="space-y-2">
              {data.dischargeMedications.map((med, idx) => (
                <div key={idx} className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-gray-900">{med.medication}</p>
                      <p className="text-sm text-gray-600">{med.dosage}</p>
                    </div>
                    <span className="px-2 py-1 text-xs font-medium bg-green-200 text-green-800 rounded">
                      {med.duration}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Discharge Advice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Discharge Advice</h2>
            <ul className="space-y-2">
              {data.dischargeAdvice.map((advice, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>{advice}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Follow-up */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Follow-up</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-semibold text-blue-600">{data.followUpDate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Doctor</p>
                <p className="font-medium text-gray-900">{data.followUpDoctor}</p>
              </div>
            </div>
          </motion.div>

          {/* Dietary Instructions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Dietary Instructions</h2>
            <p className="text-sm text-gray-700">{data.dietaryInstructions}</p>
          </motion.div>

          {/* Activity Restrictions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Activity Restrictions</h2>
            <p className="text-sm text-gray-700">{data.activityRestrictions}</p>
          </motion.div>

          {/* Billing Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Billing Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Room Charges</span>
                <span className="font-medium">${data.billingDetails.roomCharges}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Consultations</span>
                <span className="font-medium">${data.billingDetails.consultationFees}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Laboratory</span>
                <span className="font-medium">${data.billingDetails.labCharges}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Medications</span>
                <span className="font-medium">${data.billingDetails.medicationCharges}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Procedures</span>
                <span className="font-medium">${data.billingDetails.procedureCharges}</span>
              </div>
              <div className="flex justify-between pt-2 border-t-2 border-gray-300">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-bold text-blue-600">${data.billingDetails.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Paid</span>
                <span className="font-medium text-green-600">${data.billingDetails.paid}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-300">
                <span className="font-semibold text-gray-900">Balance Due</span>
                <span className="font-bold text-red-600">${data.billingDetails.balance}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
