import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Toaster } from 'sonner@2.0.3';
import Login from './components/Auth/Login';
import MainLayout from './components/Layout/MainLayout';
import UnifiedDashboard from './components/Dashboard/UnifiedDashboard';

// Module Pages
import PatientManagement from './modules/PatientManagement/PatientManagement';
import PatientSearch from './modules/PatientManagement/PatientSearch';
import PatientRegistration from './modules/PatientManagement/PatientRegistration';
import PatientProfile from './modules/PatientManagement/PatientProfile';
import VisitHistory from './modules/PatientManagement/VisitHistory';

import AppointmentQueue from './modules/Appointments/AppointmentQueue';
import QueueManagement from './modules/Appointments/QueueManagement';
import AppointmentScheduling from './modules/Appointments/AppointmentScheduling';
import DoctorManagement from './modules/Appointments/DoctorManagement';
import DoctorSchedule from './modules/Appointments/DoctorSchedule';

import OPDConsultation from './modules/OPD/OPDConsultation';
import ConsultationView from './modules/OPD/ConsultationView';
import ServiceOrders from './modules/OPD/ServiceOrders';
import ClinicalTimeline from './modules/OPD/ClinicalTimeline';
import DepartmentQueue from './modules/OPD/DepartmentQueue';
import DepartmentStock from './modules/OPD/DepartmentStock';
import CalendarHub from './modules/OPD/CalendarHub';
import DoctorCalendarDaily from './modules/OPD/DoctorCalendarDaily';
import DoctorCalendarWeekly from './modules/OPD/DoctorCalendarWeekly';
import DepartmentCalendar from './modules/OPD/DepartmentCalendar';
import SessionManagement from './modules/OPD/SessionManagement';

import Laboratory from './modules/Laboratory/Laboratory';
import TestManagement from './modules/Laboratory/TestManagement';
import SampleCollection from './modules/Laboratory/SampleCollection';
import TestConfiguration from './modules/Laboratory/TestConfiguration';
import TestProcessing from './modules/Laboratory/TestProcessing';

import Pharmacy from './modules/Pharmacy/Pharmacy';
import PrescriptionQueue from './modules/Pharmacy/PrescriptionQueue';
import DrugMaster from './modules/Pharmacy/DrugMaster';
import StockManagement from './modules/Pharmacy/StockManagement';
import PurchaseOrders from './modules/Pharmacy/PurchaseOrders';
import DisposalManagement from './modules/Pharmacy/DisposalManagement';

import Billing from './modules/Billing/Billing';
import InvoiceManagement from './modules/Billing/InvoiceManagement';
import PendingPayments from './modules/Billing/PendingPayments';
import CashierOperations from './modules/Billing/CashierOperations';

import IPDWard from './modules/IPD/IPDWard';
import WardManagement from './modules/IPD/WardManagement';
import AdmissionForm from './modules/IPD/AdmissionForm';
import BedManagement from './modules/IPD/BedManagement';
import DischargeSummary from './modules/IPD/DischargeSummary';

import MedicalRecords from './modules/EMR/MedicalRecords';
import UnifiedClinicalView from './modules/EMR/UnifiedClinicalView';
import DocumentManagement from './modules/EMR/DocumentManagement';
import EMRSharing from './modules/EMR/EMRSharing';

import Administration from './modules/Admin/Administration';
import SystemConfig from './modules/Admin/SystemConfig';

import OperationalDashboard from './modules/Reports/OperationalDashboard';
import FinancialAnalytics from './modules/Reports/FinancialAnalytics';
import PatientStatistics from './modules/Reports/PatientStatistics';
import CustomReportGenerator from './modules/Reports/CustomReportGenerator';

import { hasModuleAccess } from './config/permissions';

export type UserRole = 'receptionist' | 'doctor' | 'nurse' | 'lab' | 'pharmacist' | 'admin';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('himsUser');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('himsUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('himsUser');
  };

  if (!currentUser) {
    return (
      <>
        <Login onLogin={handleLogin} />
        <Toaster position="top-right" />
      </>
    );
  }

  return (
    <Router>
      <MainLayout user={currentUser} onLogout={handleLogout}>
        <Routes>
          {/* Unified Dashboard */}
          <Route path="/" element={<UnifiedDashboard user={currentUser} />} />
          
          {/* Patient Management Module */}
          {hasModuleAccess(currentUser.role, 'patient-management') && (
            <>
              <Route path="/patients" element={<PatientManagement user={currentUser} />} />
              <Route path="/patients/search" element={<PatientSearch user={currentUser} />} />
              <Route path="/patients/register" element={<PatientRegistration user={currentUser} />} />
              <Route path="/patients/:patientId" element={<PatientProfile user={currentUser} />} />
              <Route path="/patients/:patientId/history" element={<VisitHistory user={currentUser} />} />
            </>
          )}
          
          {/* Appointments & Queue Module */}
          {hasModuleAccess(currentUser.role, 'appointments') && (
            <>
              <Route path="/appointments" element={<AppointmentQueue user={currentUser} />} />
              <Route path="/appointments/queue" element={<QueueManagement user={currentUser} />} />
              <Route path="/appointments/schedule" element={<AppointmentScheduling user={currentUser} />} />
              <Route path="/appointments/doctors" element={<DoctorManagement user={currentUser} />} />
              <Route path="/appointments/doctor-schedule" element={<DoctorSchedule user={currentUser} />} />
            </>
          )}
          
          {/* OPD Consultation Module */}
          {hasModuleAccess(currentUser.role, 'opd-consultation') && (
            <>
              <Route path="/opd" element={<OPDConsultation user={currentUser} />} />
              <Route path="/opd/consultation/:patientId" element={<ConsultationView user={currentUser} />} />
              <Route path="/opd/service-orders" element={<ServiceOrders user={currentUser} />} />
              <Route path="/opd/clinical-timeline/:patientId" element={<ClinicalTimeline user={currentUser} />} />
              <Route path="/opd/queue" element={<DepartmentQueue user={currentUser} />} />
              <Route path="/opd/stock" element={<DepartmentStock user={currentUser} />} />
              <Route path="/opd/calendar-hub" element={<CalendarHub user={currentUser} />} />
              <Route path="/opd/doctor-calendar-daily" element={<DoctorCalendarDaily user={currentUser} />} />
              <Route path="/opd/doctor-calendar-weekly" element={<DoctorCalendarWeekly user={currentUser} />} />
              <Route path="/opd/department-calendar" element={<DepartmentCalendar user={currentUser} />} />
              <Route path="/opd/session-management" element={<SessionManagement user={currentUser} />} />
            </>
          )}
          
          {/* Laboratory Module */}
          {hasModuleAccess(currentUser.role, 'laboratory') && (
            <>
              <Route path="/laboratory" element={<Laboratory user={currentUser} />} />
              <Route path="/laboratory/tests" element={<TestConfiguration user={currentUser} />} />
              <Route path="/laboratory/collection" element={<SampleCollection user={currentUser} />} />
              <Route path="/laboratory/processing" element={<TestProcessing user={currentUser} />} />
            </>
          )}
          
          {/* Pharmacy Module */}
          {hasModuleAccess(currentUser.role, 'pharmacy') && (
            <>
              <Route path="/pharmacy" element={<Pharmacy user={currentUser} />} />
              <Route path="/pharmacy/queue" element={<PrescriptionQueue user={currentUser} />} />
              <Route path="/pharmacy/drugs" element={<DrugMaster user={currentUser} />} />
              <Route path="/pharmacy/stock" element={<StockManagement user={currentUser} />} />
              <Route path="/pharmacy/purchase-orders" element={<PurchaseOrders user={currentUser} />} />
              <Route path="/pharmacy/disposal" element={<DisposalManagement user={currentUser} />} />
            </>
          )}
          
          {/* Billing & Finance Module */}
          {hasModuleAccess(currentUser.role, 'billing') && (
            <>
              <Route path="/billing" element={<Billing user={currentUser} />} />
              <Route path="/billing/invoices" element={<InvoiceManagement user={currentUser} />} />
              <Route path="/billing/pending" element={<PendingPayments user={currentUser} />} />
              <Route path="/billing/cashier" element={<CashierOperations user={currentUser} />} />
            </>
          )}
          
          {/* IPD / Ward Module */}
          {hasModuleAccess(currentUser.role, 'ipd-ward') && (
            <>
              <Route path="/ipd" element={<IPDWard user={currentUser} />} />
              <Route path="/ipd/wards" element={<WardManagement user={currentUser} />} />
              <Route path="/ipd/admission" element={<AdmissionForm user={currentUser} />} />
              <Route path="/ipd/beds" element={<BedManagement user={currentUser} />} />
              <Route path="/ipd/discharge/:patientId" element={<DischargeSummary user={currentUser} />} />
            </>
          )}
          
          {/* EMR Module */}
          {hasModuleAccess(currentUser.role, 'emr') && (
            <>
              <Route path="/emr" element={<MedicalRecords user={currentUser} />} />
              <Route path="/emr/patient/:patientId" element={<MedicalRecords user={currentUser} />} />
              <Route path="/emr/unified" element={<UnifiedClinicalView user={currentUser} />} />
              <Route path="/emr/documents" element={<DocumentManagement user={currentUser} />} />
              <Route path="/emr/share" element={<EMRSharing user={currentUser} />} />
            </>
          )}
          
          {/* Admin Module */}
          {hasModuleAccess(currentUser.role, 'admin') && (
            <>
              <Route path="/admin" element={<Administration user={currentUser} />} />
              <Route path="/admin/config" element={<SystemConfig user={currentUser} />} />
            </>
          )}
          
          {/* Reports & Analytics Module */}
          {hasModuleAccess(currentUser.role, 'admin') && (
            <>
              <Route path="/reports" element={<OperationalDashboard user={currentUser} />} />
              <Route path="/reports/operational" element={<OperationalDashboard user={currentUser} />} />
              <Route path="/reports/financial" element={<FinancialAnalytics user={currentUser} />} />
              <Route path="/reports/patients" element={<PatientStatistics user={currentUser} />} />
              <Route path="/reports/custom" element={<CustomReportGenerator user={currentUser} />} />
            </>
          )}
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
      <Toaster position="top-right" />
    </Router>
  );
}

export default App;