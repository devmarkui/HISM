import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Download, Printer, QrCode } from 'lucide-react';

interface PatientIDCardProps {
  patientId: string;
  name: string;
  dateOfBirth: string;
  gender: string;
  bloodGroup?: string;
  phone: string;
  registrationDate: string;
}

export default function PatientIDCard({
  patientId,
  name,
  dateOfBirth,
  gender,
  bloodGroup,
  phone,
  registrationDate,
}: PatientIDCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = cardRef.current;
    if (!printContent) return;

    const printWindow = window.open('', '', 'width=400,height=600');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Patient ID Card - ${patientId}</title>
          <style>
            body {
              margin: 0;
              padding: 20px;
              font-family: Arial, sans-serif;
            }
            .id-card {
              width: 350px;
              border: 2px solid #2563eb;
              border-radius: 12px;
              overflow: hidden;
            }
            .header {
              background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
              color: white;
              padding: 16px;
              text-align: center;
            }
            .body {
              padding: 20px;
              background: white;
            }
            .row {
              display: flex;
              justify-content: space-between;
              margin-bottom: 12px;
              padding-bottom: 8px;
              border-bottom: 1px solid #e5e7eb;
            }
            .label {
              font-size: 12px;
              color: #6b7280;
            }
            .value {
              font-size: 14px;
              font-weight: 600;
              color: #111827;
            }
            .qr-section {
              text-align: center;
              padding: 16px;
              background: #f9fafb;
              margin-top: 16px;
              border-radius: 8px;
            }
            @media print {
              body { margin: 0; padding: 0; }
            }
          </style>
        </head>
        <body>
          <div class="id-card">
            <div class="header">
              <h2 style="margin: 0; font-size: 20px;">Hospital Name</h2>
              <p style="margin: 4px 0 0 0; font-size: 12px; opacity: 0.9;">Patient Identification Card</p>
            </div>
            <div class="body">
              <div style="text-align: center; margin-bottom: 16px;">
                <div style="font-size: 24px; font-weight: bold; color: #2563eb;">${patientId}</div>
                <div style="font-size: 18px; font-weight: 600; color: #111827; margin-top: 4px;">${name}</div>
              </div>
              <div class="row">
                <span class="label">Date of Birth:</span>
                <span class="value">${dateOfBirth}</span>
              </div>
              <div class="row">
                <span class="label">Gender:</span>
                <span class="value">${gender}</span>
              </div>
              ${bloodGroup ? `
              <div class="row">
                <span class="label">Blood Group:</span>
                <span class="value">${bloodGroup}</span>
              </div>
              ` : ''}
              <div class="row">
                <span class="label">Phone:</span>
                <span class="value">${phone}</span>
              </div>
              <div class="row" style="border-bottom: none;">
                <span class="label">Reg. Date:</span>
                <span class="value">${registrationDate}</span>
              </div>
              <div class="qr-section">
                <div style="font-size: 12px; color: #6b7280; margin-bottom: 8px;">Scan for Quick Access</div>
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <rect width="120" height="120" fill="white"/>
                  <text x="60" y="60" text-anchor="middle" font-size="10" fill="#666">QR Code</text>
                  <text x="60" y="75" text-anchor="middle" font-size="8" fill="#999">${patientId}</text>
                </svg>
                <div style="font-size: 10px; color: #9ca3af; margin-top: 8px;">Patient ID: ${patientId}</div>
              </div>
            </div>
          </div>
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };

  return (
    <div>
      {/* Action Buttons */}
      <div className="flex gap-2 mb-4">
        <motion.button
          onClick={handlePrint}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Printer className="w-4 h-4" />
          Print ID Card
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          Download
        </motion.button>
      </div>

      {/* ID Card Preview */}
      <div ref={cardRef} className="max-w-sm">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border-2 border-blue-600">
          {/* Card Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 text-center">
            <h2 className="text-xl font-bold">Hospital Name</h2>
            <p className="text-sm opacity-90">Patient Identification Card</p>
          </div>

          {/* Card Body */}
          <div className="p-6">
            {/* Patient ID and Name */}
            <div className="text-center mb-4">
              <div className="text-3xl font-bold text-blue-600 mb-1">{patientId}</div>
              <div className="text-xl font-semibold text-gray-900">{name}</div>
            </div>

            {/* Patient Details */}
            <div className="space-y-3 mb-4">
              <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                <span className="text-sm text-gray-600">Date of Birth:</span>
                <span className="font-semibold text-gray-900">{dateOfBirth}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                <span className="text-sm text-gray-600">Gender:</span>
                <span className="font-semibold text-gray-900">{gender}</span>
              </div>
              {bloodGroup && (
                <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                  <span className="text-sm text-gray-600">Blood Group:</span>
                  <span className="font-semibold text-red-600">{bloodGroup}</span>
                </div>
              )}
              <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                <span className="text-sm text-gray-600">Phone:</span>
                <span className="font-semibold text-gray-900">{phone}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Reg. Date:</span>
                <span className="font-semibold text-gray-900">{registrationDate}</span>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-xs text-gray-600 mb-2">Scan for Quick Access</p>
              <div className="bg-white p-3 inline-block rounded">
                <QrCode className="w-24 h-24 text-gray-400" />
              </div>
              <p className="text-xs text-gray-500 mt-2">Patient ID: {patientId}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
