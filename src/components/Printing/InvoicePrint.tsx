import React from 'react';
import { Printer } from 'lucide-react';
import { motion } from 'motion/react';

interface InvoiceItem {
  service: string;
  department: string;
  quantity: number;
  rate: number;
  amount: number;
}

interface InvoicePrintProps {
  invoiceNumber: string;
  invoiceDate: string;
  patientName: string;
  patientId: string;
  items: InvoiceItem[];
  subtotal: number;
  tax?: number;
  discount?: number;
  total: number;
  paymentMethod?: string;
}

export default function InvoicePrint({
  invoiceNumber,
  invoiceDate,
  patientName,
  patientId,
  items,
  subtotal,
  tax = 0,
  discount = 0,
  total,
  paymentMethod,
}: InvoicePrintProps) {
  const handlePrint = () => {
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Invoice ${invoiceNumber}</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
              font-family: Arial, sans-serif;
              padding: 20mm;
              font-size: 12pt;
            }
            .header {
              text-align: center;
              margin-bottom: 20px;
              border-bottom: 2px solid #2563eb;
              padding-bottom: 10px;
            }
            .hospital-name {
              font-size: 24pt;
              font-weight: bold;
              color: #2563eb;
            }
            .invoice-title {
              font-size: 18pt;
              font-weight: bold;
              margin-top: 10px;
            }
            .info-section {
              display: flex;
              justify-content: space-between;
              margin: 20px 0;
            }
            .info-block {
              width: 48%;
            }
            .info-label {
              font-weight: bold;
              color: #666;
              font-size: 10pt;
            }
            .info-value {
              font-size: 12pt;
              margin-bottom: 8px;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
            }
            th {
              background: #f3f4f6;
              padding: 12px 8px;
              text-align: left;
              font-weight: bold;
              border-bottom: 2px solid #ddd;
            }
            td {
              padding: 10px 8px;
              border-bottom: 1px solid #eee;
            }
            .text-right {
              text-align: right;
            }
            .summary {
              margin-top: 20px;
              float: right;
              width: 300px;
            }
            .summary-row {
              display: flex;
              justify-content: space-between;
              padding: 8px 0;
              border-bottom: 1px solid #eee;
            }
            .summary-row.total {
              font-size: 14pt;
              font-weight: bold;
              border-top: 2px solid #2563eb;
              border-bottom: 2px solid #2563eb;
              padding: 12px 0;
            }
            .footer {
              margin-top: 40px;
              text-align: center;
              font-size: 10pt;
              color: #666;
              clear: both;
            }
            @media print {
              body { padding: 10mm; }
              .no-print { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="hospital-name">Hospital Name</div>
            <div style="font-size: 10pt; color: #666; margin-top: 5px;">
              123 Medical Center Drive, City, State 12345<br>
              Phone: (555) 123-4567 | Email: info@hospital.com
            </div>
            <div class="invoice-title">INVOICE</div>
          </div>

          <div class="info-section">
            <div class="info-block">
              <div class="info-label">Bill To:</div>
              <div class="info-value">${patientName}</div>
              <div class="info-value">Patient ID: ${patientId}</div>
            </div>
            <div class="info-block" style="text-align: right;">
              <div class="info-value"><span class="info-label">Invoice #:</span> ${invoiceNumber}</div>
              <div class="info-value"><span class="info-label">Date:</span> ${invoiceDate}</div>
              ${paymentMethod ? `<div class="info-value"><span class="info-label">Payment:</span> ${paymentMethod}</div>` : ''}
            </div>
          </div>

          <table>
            <thead>
              <tr>
                <th style="width: 40%;">Service Description</th>
                <th style="width: 20%;">Department</th>
                <th style="width: 10%;" class="text-right">Qty</th>
                <th style="width: 15%;" class="text-right">Rate</th>
                <th style="width: 15%;" class="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              ${items.map(item => `
                <tr>
                  <td>${item.service}</td>
                  <td>${item.department}</td>
                  <td class="text-right">${item.quantity}</td>
                  <td class="text-right">$${item.rate.toFixed(2)}</td>
                  <td class="text-right">$${item.amount.toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="summary">
            <div class="summary-row">
              <span>Subtotal:</span>
              <span>$${subtotal.toFixed(2)}</span>
            </div>
            ${tax > 0 ? `
            <div class="summary-row">
              <span>Tax:</span>
              <span>$${tax.toFixed(2)}</span>
            </div>
            ` : ''}
            ${discount > 0 ? `
            <div class="summary-row">
              <span>Discount:</span>
              <span>-$${discount.toFixed(2)}</span>
            </div>
            ` : ''}
            <div class="summary-row total">
              <span>Total Amount:</span>
              <span>$${total.toFixed(2)}</span>
            </div>
          </div>

          <div class="footer">
            <p>Thank you for choosing our hospital!</p>
            <p>For queries, please contact our billing department.</p>
          </div>
        </body>
      </html>
    `;

    const printWindow = window.open('', '', 'width=800,height=600');
    if (!printWindow) return;

    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 250);
  };

  return (
    <motion.button
      onClick={handlePrint}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
    >
      <Printer className="w-4 h-4" />
      Print Invoice
    </motion.button>
  );
}
