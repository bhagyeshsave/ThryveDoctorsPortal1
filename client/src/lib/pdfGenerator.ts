import type { DoctorInfo, PrescriptionMedication } from "@shared/schema";

interface PrescriptionData {
  patientName: string;
  patientAge: string;
  patientGender: string;
  patientId: string;
  diagnosis: string;
  symptoms: string;
  medications: Array<{
    medicineName: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }>;
  labTests: string;
  followUpDate: string;
  additionalNotes: string;
  doctor: DoctorInfo;
}

export function generatePrescriptionHTML(data: PrescriptionData): string {
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const medicationsHTML = data.medications
    .filter(m => m.medicineName)
    .map((med, index) => `
      <tr>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${index + 1}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">
          <strong>${med.medicineName}</strong>
          ${med.instructions ? `<br><small style="color: #6b7280;">${med.instructions}</small>` : ''}
        </td>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${med.dosage}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${med.frequency}</td>
        <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${med.duration}</td>
      </tr>
    `).join('');

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Prescription - ${data.patientName}</title>
      <style>
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #1f2937;
          background: white;
          padding: 40px;
        }
        .prescription-container {
          max-width: 800px;
          margin: 0 auto;
          border: 2px solid #6366f1;
          border-radius: 8px;
          padding: 30px;
        }
        .header {
          text-align: center;
          border-bottom: 2px solid #e5e7eb;
          padding-bottom: 20px;
          margin-bottom: 20px;
        }
        .hospital-name {
          font-size: 24px;
          font-weight: bold;
          color: #6366f1;
          margin-bottom: 5px;
        }
        .hospital-contact {
          color: #6b7280;
          font-size: 14px;
        }
        .doctor-section {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
          padding-bottom: 15px;
          border-bottom: 1px solid #e5e7eb;
        }
        .doctor-info h3 {
          color: #1f2937;
          font-size: 16px;
          margin-bottom: 4px;
        }
        .doctor-info p {
          color: #6b7280;
          font-size: 13px;
          margin: 2px 0;
        }
        .date-section {
          text-align: right;
        }
        .date-section strong {
          display: block;
          color: #1f2937;
        }
        .date-section span {
          color: #6b7280;
          font-size: 14px;
        }
        .patient-section {
          background: #f9fafb;
          border-radius: 8px;
          padding: 15px;
          margin-bottom: 20px;
        }
        .patient-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }
        .patient-field {
          font-size: 14px;
        }
        .patient-field strong {
          color: #374151;
        }
        .diagnosis-section {
          margin-bottom: 20px;
        }
        .diagnosis-section h4 {
          color: #374151;
          margin-bottom: 8px;
          font-size: 15px;
        }
        .diagnosis-section p {
          color: #1f2937;
        }
        .symptoms-section {
          margin-bottom: 20px;
          padding: 10px;
          background: #fef3c7;
          border-radius: 6px;
        }
        .symptoms-section h4 {
          color: #92400e;
          margin-bottom: 5px;
          font-size: 14px;
        }
        .symptoms-section p {
          color: #78350f;
          font-size: 14px;
        }
        .rx-section {
          margin-bottom: 20px;
        }
        .rx-symbol {
          font-size: 48px;
          color: #6366f1;
          font-family: serif;
          margin-bottom: 10px;
          display: block;
        }
        .medications-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        .medications-table th {
          background: #6366f1;
          color: white;
          padding: 12px 10px;
          text-align: left;
          font-size: 13px;
          font-weight: 600;
        }
        .medications-table td {
          font-size: 14px;
        }
        .lab-tests-section,
        .follow-up-section,
        .notes-section {
          margin-bottom: 15px;
        }
        .lab-tests-section h4,
        .follow-up-section h4,
        .notes-section h4 {
          color: #374151;
          font-size: 14px;
          margin-bottom: 5px;
        }
        .lab-tests-section p,
        .follow-up-section p,
        .notes-section p {
          color: #6b7280;
          font-size: 14px;
        }
        .signature-section {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 2px solid #e5e7eb;
          text-align: right;
        }
        .digital-signature {
          font-family: 'Brush Script MT', cursive, serif;
          font-size: 28px;
          color: #6366f1;
          margin-bottom: 5px;
        }
        .signature-name {
          font-size: 14px;
          color: #6b7280;
        }
        .footer {
          margin-top: 30px;
          padding-top: 15px;
          border-top: 1px solid #e5e7eb;
          text-align: center;
          color: #9ca3af;
          font-size: 11px;
        }
        @media print {
          body {
            padding: 20px;
          }
          .prescription-container {
            border: none;
            padding: 0;
          }
          @page {
            margin: 1cm;
          }
        }
      </style>
    </head>
    <body>
      <div class="prescription-container">
        <div class="header">
          <div class="hospital-name">${data.doctor.hospital}</div>
          <div class="hospital-contact">${data.doctor.contactNumber}</div>
        </div>

        <div class="doctor-section">
          <div class="doctor-info">
            <h3>${data.doctor.name}</h3>
            <p>${data.doctor.specialization}</p>
            <p>Reg: ${data.doctor.registrationNumber}</p>
          </div>
          <div class="date-section">
            <strong>Date</strong>
            <span>${today}</span>
          </div>
        </div>

        <div class="patient-section">
          <div class="patient-grid">
            <div class="patient-field"><strong>Patient:</strong> ${data.patientName}</div>
            <div class="patient-field"><strong>ID:</strong> ${data.patientId}</div>
            <div class="patient-field"><strong>Age:</strong> ${data.patientAge} years</div>
            <div class="patient-field"><strong>Gender:</strong> ${data.patientGender}</div>
          </div>
        </div>

        <div class="diagnosis-section">
          <h4>Diagnosis:</h4>
          <p>${data.diagnosis}</p>
        </div>

        ${data.symptoms ? `
        <div class="symptoms-section">
          <h4>Presenting Symptoms:</h4>
          <p>${data.symptoms}</p>
        </div>
        ` : ''}

        <div class="rx-section">
          <span class="rx-symbol">℞</span>
          <table class="medications-table">
            <thead>
              <tr>
                <th style="width: 40px;">#</th>
                <th>Medicine</th>
                <th style="width: 100px;">Dosage</th>
                <th style="width: 120px;">Frequency</th>
                <th style="width: 100px;">Duration</th>
              </tr>
            </thead>
            <tbody>
              ${medicationsHTML}
            </tbody>
          </table>
        </div>

        ${data.labTests ? `
        <div class="lab-tests-section">
          <h4>Recommended Lab Tests:</h4>
          <p>${data.labTests}</p>
        </div>
        ` : ''}

        ${data.followUpDate ? `
        <div class="follow-up-section">
          <h4>Follow-up Date:</h4>
          <p>${new Date(data.followUpDate).toLocaleDateString("en-US", { 
            year: "numeric", 
            month: "long", 
            day: "numeric" 
          })}</p>
        </div>
        ` : ''}

        ${data.additionalNotes ? `
        <div class="notes-section">
          <h4>Additional Notes:</h4>
          <p>${data.additionalNotes}</p>
        </div>
        ` : ''}

        <div class="signature-section">
          <div class="digital-signature">${data.doctor.digitalSignature}</div>
          <div class="signature-name">${data.doctor.name}</div>
        </div>

        <div class="footer">
          This prescription was generated electronically via Thryve Doctor Portal.<br>
          Generated on: ${today} | Document ID: RX-${Date.now().toString(36).toUpperCase()}
        </div>
      </div>
    </body>
    </html>
  `;
}

export function printPrescription(data: PrescriptionData): void {
  const html = generatePrescriptionHTML(data);
  const printWindow = window.open('', '_blank');
  
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();
    
    // Wait for content to load before printing
    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
    };
  }
}

export function downloadPrescriptionPDF(data: PrescriptionData): void {
  const html = generatePrescriptionHTML(data);
  const printWindow = window.open('', '_blank');
  
  if (printWindow) {
    printWindow.document.write(html);
    printWindow.document.close();
    
    // Add download instructions
    const downloadScript = `
      <script>
        window.onload = function() {
          // Show print dialog which allows saving as PDF
          setTimeout(function() {
            window.print();
          }, 500);
        };
      </script>
    `;
    
    // Insert script before closing body
    const bodyCloseIndex = html.lastIndexOf('</body>');
    if (bodyCloseIndex !== -1) {
      const htmlWithScript = html.slice(0, bodyCloseIndex) + downloadScript + html.slice(bodyCloseIndex);
      printWindow.document.open();
      printWindow.document.write(htmlWithScript);
      printWindow.document.close();
    }
  }
}
