import type { Patient, Prescription, DoctorInfo } from "@shared/schema";

// Helper function to get patient by QR code (simulates scanning)
export const getPatientByQRCode = (qrCode: string): Patient | undefined => {
  // QR code format: THRYVE-PAT001, THRYVE-PAT002, etc.
  const patientId = qrCode.replace("THRYVE-", "");
  return mockPatients.find((p) => p.id === patientId);
};

// Search prescriptions by patient name, diagnosis, or prescription ID
export const searchPrescriptions = (query: string): Prescription[] => {
  const searchTerm = query.toLowerCase().trim();
  if (!searchTerm) return mockPrescriptions;

  return mockPrescriptions.filter(
    (rx) =>
      rx.patient.name.toLowerCase().includes(searchTerm) ||
      rx.diagnosis.toLowerCase().includes(searchTerm) ||
      rx.id.toLowerCase().includes(searchTerm)
  );
};

// Filter prescriptions by date range
export const filterPrescriptionsByDate = (
  filter: "all" | "today" | "week" | "month"
): Prescription[] => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  switch (filter) {
    case "today": {
      return mockPrescriptions.filter((rx) => {
        const rxDate = new Date(rx.date);
        return (
          rxDate.getFullYear() === today.getFullYear() &&
          rxDate.getMonth() === today.getMonth() &&
          rxDate.getDate() === today.getDate()
        );
      });
    }
    case "week": {
      const weekAgo = new Date(today);
      weekAgo.setDate(weekAgo.getDate() - 7);
      return mockPrescriptions.filter((rx) => {
        const rxDate = new Date(rx.date);
        return rxDate >= weekAgo && rxDate <= now;
      });
    }
    case "month": {
      const monthAgo = new Date(today);
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      return mockPrescriptions.filter((rx) => {
        const rxDate = new Date(rx.date);
        return rxDate >= monthAgo && rxDate <= now;
      });
    }
    default:
      return mockPrescriptions;
  }
};

// Doctor Profile
export const mockDoctor: DoctorInfo = {
  id: "DOC001",
  name: "Dr. Sarah Mitchell",
  specialization: "Internal Medicine",
  registrationNumber: "MED-2024-78945",
  hospital: "Thryve Medical Center",
  contactNumber: "+1 (555) 234-5678",
  email: "dr.sarah.mitchell@thryve.med",
  yearsOfExperience: 12,
  qualifications: ["MD", "MBBS", "FACP", "Board Certified Internal Medicine"],
  photo: "",
  digitalSignature: "Dr. Sarah Mitchell, MD",
};

// Sample Patients
export const mockPatients: Patient[] = [
  {
    id: "PAT001",
    name: "John Anderson",
    age: 45,
    gender: "Male",
    bloodGroup: "O+",
    dateOfBirth: "1979-03-15",
    contactNumber: "+1 (555) 123-4567",
    photo: "",
    lastVisit: "2025-11-25",
    vitalSigns: {
      bloodPressure: "120/80",
      heartRate: 72,
      temperature: 98.6,
      respiratoryRate: 16,
      oxygenSaturation: 98,
      weight: 185,
      height: 5.11,
      bmi: 24.5,
      measurementDate: "2025-11-25",
    },
    medications: [
      {
        id: "MED001",
        name: "Lisinopril",
        dosage: "10mg",
        frequency: "Once daily",
        prescribingDoctor: "Dr. Sarah Mitchell",
        startDate: "2023-06-15",
      },
      {
        id: "MED002",
        name: "Metformin",
        dosage: "500mg",
        frequency: "Twice daily",
        prescribingDoctor: "Dr. Sarah Mitchell",
        startDate: "2023-08-20",
      },
      {
        id: "MED003",
        name: "Atorvastatin",
        dosage: "20mg",
        frequency: "Once daily at bedtime",
        prescribingDoctor: "Dr. James Wilson",
        startDate: "2023-09-10",
      },
    ],
    allergies: [
      {
        id: "ALG001",
        name: "Penicillin",
        severity: "Severe",
        reaction: "Anaphylaxis, difficulty breathing",
      },
      {
        id: "ALG002",
        name: "Sulfa Drugs",
        severity: "Moderate",
        reaction: "Skin rash and hives",
      },
      {
        id: "ALG003",
        name: "Shellfish",
        severity: "Mild",
        reaction: "Stomach discomfort",
      },
    ],
    conditions: [
      {
        id: "CON001",
        name: "Type 2 Diabetes",
        diagnosedDate: "2020-05-12",
        status: "Managed",
      },
      {
        id: "CON002",
        name: "Hypertension",
        diagnosedDate: "2019-08-20",
        status: "Active",
      },
      {
        id: "CON003",
        name: "Hyperlipidemia",
        diagnosedDate: "2021-03-15",
        status: "Managed",
      },
    ],
    labResults: [
      // Recent (within 3 months)
      {
        id: "LAB001",
        testName: "HbA1c",
        result: "6.8%",
        normalRange: "4.0-5.6%",
        date: "2025-11-20",
        status: "High",
      },
      {
        id: "LAB002",
        testName: "Fasting Glucose",
        result: "118 mg/dL",
        normalRange: "70-100 mg/dL",
        date: "2025-11-20",
        status: "High",
      },
      {
        id: "LAB003",
        testName: "Total Cholesterol",
        result: "185 mg/dL",
        normalRange: "<200 mg/dL",
        date: "2025-11-20",
        status: "Normal",
      },
      {
        id: "LAB004",
        testName: "LDL Cholesterol",
        result: "95 mg/dL",
        normalRange: "<100 mg/dL",
        date: "2025-11-20",
        status: "Normal",
      },
      {
        id: "LAB005",
        testName: "Creatinine",
        result: "1.1 mg/dL",
        normalRange: "0.7-1.3 mg/dL",
        date: "2025-10-15",
        status: "Normal",
      },
      {
        id: "LAB006",
        testName: "TSH",
        result: "2.5 mIU/L",
        normalRange: "0.4-4.0 mIU/L",
        date: "2025-09-22",
        status: "Normal",
      },
      // 6 months ago
      {
        id: "LAB001a",
        testName: "HbA1c",
        result: "7.1%",
        normalRange: "4.0-5.6%",
        date: "2025-05-18",
        status: "High",
      },
      {
        id: "LAB002a",
        testName: "Fasting Glucose",
        result: "125 mg/dL",
        normalRange: "70-100 mg/dL",
        date: "2025-05-18",
        status: "High",
      },
      {
        id: "LAB003a",
        testName: "Total Cholesterol",
        result: "195 mg/dL",
        normalRange: "<200 mg/dL",
        date: "2025-05-18",
        status: "Normal",
      },
      {
        id: "LAB004a",
        testName: "LDL Cholesterol",
        result: "105 mg/dL",
        normalRange: "<100 mg/dL",
        date: "2025-05-18",
        status: "High",
      },
      {
        id: "LAB005a",
        testName: "Creatinine",
        result: "1.0 mg/dL",
        normalRange: "0.7-1.3 mg/dL",
        date: "2025-05-18",
        status: "Normal",
      },
      // 12 months ago
      {
        id: "LAB001b",
        testName: "HbA1c",
        result: "7.4%",
        normalRange: "4.0-5.6%",
        date: "2024-11-22",
        status: "High",
      },
      {
        id: "LAB002b",
        testName: "Fasting Glucose",
        result: "132 mg/dL",
        normalRange: "70-100 mg/dL",
        date: "2024-11-22",
        status: "High",
      },
      {
        id: "LAB003b",
        testName: "Total Cholesterol",
        result: "210 mg/dL",
        normalRange: "<200 mg/dL",
        date: "2024-11-22",
        status: "High",
      },
      {
        id: "LAB004b",
        testName: "LDL Cholesterol",
        result: "118 mg/dL",
        normalRange: "<100 mg/dL",
        date: "2024-11-22",
        status: "High",
      },
      {
        id: "LAB005b",
        testName: "Creatinine",
        result: "1.2 mg/dL",
        normalRange: "0.7-1.3 mg/dL",
        date: "2024-11-22",
        status: "Normal",
      },
      {
        id: "LAB006b",
        testName: "TSH",
        result: "2.8 mIU/L",
        normalRange: "0.4-4.0 mIU/L",
        date: "2024-11-22",
        status: "Normal",
      },
    ],
    immunizations: [
      {
        id: "IMM001",
        name: "Influenza (Flu Shot)",
        date: "2023-10-15",
        dueDate: "2024-10-15",
        provider: "Thryve Medical Center",
      },
      {
        id: "IMM002",
        name: "COVID-19 Booster",
        date: "2023-09-20",
        dueDate: "2024-09-20",
        provider: "City Health Clinic",
      },
      {
        id: "IMM003",
        name: "Tetanus (Tdap)",
        date: "2020-06-10",
        dueDate: "2030-06-10",
        provider: "Primary Care Associates",
      },
      {
        id: "IMM004",
        name: "Pneumococcal (PPSV23)",
        date: "2022-11-05",
        provider: "Thryve Medical Center",
      },
    ],
    emergencyContact: {
      name: "Mary Anderson",
      relationship: "Spouse",
      phone: "+1 (555) 123-4568",
    },
    wearablesData: {
      dailyActivity: [
        { date: "2025-11-28", steps: 8542, caloriesBurned: 2350, activeMinutes: 45 },
        { date: "2025-11-27", steps: 6234, caloriesBurned: 2100, activeMinutes: 32 },
        { date: "2025-11-26", steps: 10256, caloriesBurned: 2680, activeMinutes: 62 },
        { date: "2025-11-25", steps: 7845, caloriesBurned: 2240, activeMinutes: 38 },
        { date: "2025-11-24", steps: 5632, caloriesBurned: 1980, activeMinutes: 28 },
        { date: "2025-11-23", steps: 9123, caloriesBurned: 2520, activeMinutes: 55 },
        { date: "2025-11-22", steps: 4521, caloriesBurned: 1850, activeMinutes: 22 },
        { date: "2025-11-21", steps: 7234, caloriesBurned: 2180, activeMinutes: 40 },
        { date: "2025-11-20", steps: 8912, caloriesBurned: 2420, activeMinutes: 52 },
        { date: "2025-11-19", steps: 6543, caloriesBurned: 2050, activeMinutes: 35 },
        { date: "2025-11-18", steps: 9876, caloriesBurned: 2580, activeMinutes: 58 },
        { date: "2025-11-17", steps: 5234, caloriesBurned: 1920, activeMinutes: 28 },
        { date: "2025-11-16", steps: 7654, caloriesBurned: 2210, activeMinutes: 42 },
        { date: "2025-11-15", steps: 8321, caloriesBurned: 2340, activeMinutes: 48 },
      ],
      sleepPatterns: [
        { date: "2025-11-28", duration: 7.5, quality: "Good", deepSleep: 1.8, remSleep: 1.5 },
        { date: "2025-11-27", duration: 6.2, quality: "Fair", deepSleep: 1.2, remSleep: 1.1 },
        { date: "2025-11-26", duration: 8.0, quality: "Excellent", deepSleep: 2.1, remSleep: 1.8 },
        { date: "2025-11-25", duration: 5.8, quality: "Poor", deepSleep: 0.9, remSleep: 0.8 },
        { date: "2025-11-24", duration: 7.0, quality: "Good", deepSleep: 1.6, remSleep: 1.4 },
        { date: "2025-11-23", duration: 6.5, quality: "Fair", deepSleep: 1.3, remSleep: 1.2 },
        { date: "2025-11-22", duration: 7.8, quality: "Good", deepSleep: 1.9, remSleep: 1.6 },
        { date: "2025-11-21", duration: 7.2, quality: "Good", deepSleep: 1.7, remSleep: 1.4 },
        { date: "2025-11-20", duration: 6.8, quality: "Fair", deepSleep: 1.4, remSleep: 1.2 },
        { date: "2025-11-19", duration: 7.6, quality: "Good", deepSleep: 1.8, remSleep: 1.5 },
        { date: "2025-11-18", duration: 8.2, quality: "Excellent", deepSleep: 2.0, remSleep: 1.7 },
        { date: "2025-11-17", duration: 5.5, quality: "Poor", deepSleep: 1.0, remSleep: 0.9 },
        { date: "2025-11-16", duration: 7.4, quality: "Good", deepSleep: 1.7, remSleep: 1.4 },
        { date: "2025-11-15", duration: 6.9, quality: "Fair", deepSleep: 1.5, remSleep: 1.3 },
      ],
      heartRateMonitoring: [
        { date: "2025-11-28", restingRate: 68, averageRate: 75, maxRate: 145 },
        { date: "2025-11-27", restingRate: 72, averageRate: 78, maxRate: 132 },
        { date: "2025-11-26", restingRate: 65, averageRate: 72, maxRate: 158 },
        { date: "2025-11-25", restingRate: 70, averageRate: 76, maxRate: 128 },
        { date: "2025-11-24", restingRate: 74, averageRate: 80, maxRate: 118 },
        { date: "2025-11-23", restingRate: 67, averageRate: 74, maxRate: 152 },
        { date: "2025-11-22", restingRate: 71, averageRate: 77, maxRate: 125 },
        { date: "2025-11-21", restingRate: 69, averageRate: 75, maxRate: 138 },
        { date: "2025-11-20", restingRate: 66, averageRate: 73, maxRate: 142 },
        { date: "2025-11-19", restingRate: 73, averageRate: 79, maxRate: 130 },
        { date: "2025-11-18", restingRate: 68, averageRate: 74, maxRate: 148 },
        { date: "2025-11-17", restingRate: 75, averageRate: 81, maxRate: 120 },
        { date: "2025-11-16", restingRate: 70, averageRate: 76, maxRate: 135 },
        { date: "2025-11-15", restingRate: 69, averageRate: 75, maxRate: 140 },
      ],
    },
    aiHealthSummary: `**Overall Health Assessment**

John Anderson is a 45-year-old male managing multiple chronic conditions with generally good control. Here's a comprehensive analysis of his health profile:

**Metabolic Health**
- Type 2 Diabetes: HbA1c at 6.8% indicates good control, though slightly above target (6.5%). Current Metformin regimen appears effective.
- Fasting glucose of 118 mg/dL suggests room for improvement in blood sugar management.
- Recommendation: Consider dietary review and possible medication adjustment if HbA1c doesn't improve in next 3 months.

**Cardiovascular Status**
- Blood pressure 120/80 mmHg is well-controlled on Lisinopril.
- Lipid profile shows excellent response to Atorvastatin with LDL at 95 mg/dL.
- Heart rate variability from wearables shows healthy patterns.
- Recommendation: Continue current regimen; cardiovascular risk is well-managed.

**Activity & Lifestyle**
- Average daily steps: 7,450 - meeting moderate activity goals
- Active minutes averaging 40 min/day - good for cardiovascular health
- Sleep quality variable; averaging 6.9 hours with some poor nights
- Recommendation: Focus on sleep hygiene to improve consistency.

**Allergy Alerts**
- CRITICAL: Severe penicillin allergy documented - avoid all penicillin-class antibiotics
- Sulfa drug sensitivity requires alternative antibiotic selection
- Mild shellfish sensitivity - dietary awareness needed

**Upcoming Care Needs**
1. Follow-up HbA1c in 3 months
2. Annual diabetic eye exam due
3. Flu shot due October 2024
4. Continue quarterly BP and weight checks`,
  },
  {
    id: "PAT002",
    name: "Emily Rodriguez",
    age: 32,
    gender: "Female",
    bloodGroup: "A+",
    dateOfBirth: "1992-07-22",
    contactNumber: "+1 (555) 234-5678",
    photo: "",
    lastVisit: "2025-11-22",
    vitalSigns: {
      bloodPressure: "110/70",
      heartRate: 68,
      temperature: 98.2,
      respiratoryRate: 14,
      oxygenSaturation: 99,
      weight: 135,
      height: 5.6,
      bmi: 21.8,
      measurementDate: "2025-11-22",
    },
    medications: [
      {
        id: "MED004",
        name: "Levothyroxine",
        dosage: "50mcg",
        frequency: "Once daily on empty stomach",
        prescribingDoctor: "Dr. Sarah Mitchell",
        startDate: "2022-03-15",
      },
      {
        id: "MED005",
        name: "Vitamin D3",
        dosage: "2000 IU",
        frequency: "Once daily",
        prescribingDoctor: "Dr. Sarah Mitchell",
        startDate: "2023-01-10",
      },
    ],
    allergies: [
      {
        id: "ALG004",
        name: "Latex",
        severity: "Moderate",
        reaction: "Contact dermatitis",
      },
    ],
    conditions: [
      {
        id: "CON004",
        name: "Hypothyroidism",
        diagnosedDate: "2022-02-28",
        status: "Managed",
      },
      {
        id: "CON005",
        name: "Vitamin D Deficiency",
        diagnosedDate: "2022-12-15",
        status: "Managed",
      },
    ],
    labResults: [
      // Recent (within 3 months)
      {
        id: "LAB007",
        testName: "TSH",
        result: "2.8 mIU/L",
        normalRange: "0.4-4.0 mIU/L",
        date: "2025-11-18",
        status: "Normal",
      },
      {
        id: "LAB008",
        testName: "Free T4",
        result: "1.2 ng/dL",
        normalRange: "0.8-1.8 ng/dL",
        date: "2025-11-18",
        status: "Normal",
      },
      {
        id: "LAB009",
        testName: "Vitamin D, 25-OH",
        result: "38 ng/mL",
        normalRange: "30-100 ng/mL",
        date: "2025-11-18",
        status: "Normal",
      },
      {
        id: "LAB010",
        testName: "CBC - Complete",
        result: "All values normal",
        normalRange: "N/A",
        date: "2025-10-12",
        status: "Normal",
      },
      // 6 months ago
      {
        id: "LAB007a",
        testName: "TSH",
        result: "3.1 mIU/L",
        normalRange: "0.4-4.0 mIU/L",
        date: "2025-05-20",
        status: "Normal",
      },
      {
        id: "LAB008a",
        testName: "Free T4",
        result: "1.1 ng/dL",
        normalRange: "0.8-1.8 ng/dL",
        date: "2025-05-20",
        status: "Normal",
      },
      {
        id: "LAB009a",
        testName: "Vitamin D, 25-OH",
        result: "32 ng/mL",
        normalRange: "30-100 ng/mL",
        date: "2025-05-20",
        status: "Normal",
      },
      {
        id: "LAB010a",
        testName: "CBC - Complete",
        result: "All values normal",
        normalRange: "N/A",
        date: "2025-05-20",
        status: "Normal",
      },
      // 12 months ago
      {
        id: "LAB007b",
        testName: "TSH",
        result: "3.5 mIU/L",
        normalRange: "0.4-4.0 mIU/L",
        date: "2024-11-25",
        status: "Normal",
      },
      {
        id: "LAB008b",
        testName: "Free T4",
        result: "1.0 ng/dL",
        normalRange: "0.8-1.8 ng/dL",
        date: "2024-11-25",
        status: "Normal",
      },
      {
        id: "LAB009b",
        testName: "Vitamin D, 25-OH",
        result: "28 ng/mL",
        normalRange: "30-100 ng/mL",
        date: "2024-11-25",
        status: "Low",
      },
      {
        id: "LAB010b",
        testName: "CBC - Complete",
        result: "All values normal",
        normalRange: "N/A",
        date: "2024-11-25",
        status: "Normal",
      },
    ],
    immunizations: [
      {
        id: "IMM005",
        name: "Influenza (Flu Shot)",
        date: "2023-10-20",
        dueDate: "2024-10-20",
        provider: "Thryve Medical Center",
      },
      {
        id: "IMM006",
        name: "COVID-19 Booster",
        date: "2023-11-15",
        dueDate: "2024-11-15",
        provider: "Thryve Medical Center",
      },
      {
        id: "IMM007",
        name: "HPV (Complete Series)",
        date: "2018-06-15",
        provider: "University Health Services",
      },
    ],
    emergencyContact: {
      name: "Carlos Rodriguez",
      relationship: "Father",
      phone: "+1 (555) 234-5679",
    },
    wearablesData: {
      dailyActivity: [
        { date: "2025-11-28", steps: 12453, caloriesBurned: 2180, activeMinutes: 78 },
        { date: "2025-11-27", steps: 11234, caloriesBurned: 2050, activeMinutes: 65 },
        { date: "2025-11-26", steps: 9876, caloriesBurned: 1920, activeMinutes: 52 },
        { date: "2025-11-25", steps: 10542, caloriesBurned: 1980, activeMinutes: 58 },
        { date: "2025-11-24", steps: 13256, caloriesBurned: 2280, activeMinutes: 85 },
        { date: "2025-11-23", steps: 8965, caloriesBurned: 1850, activeMinutes: 48 },
        { date: "2025-11-22", steps: 11876, caloriesBurned: 2120, activeMinutes: 72 },
        { date: "2025-11-21", steps: 10234, caloriesBurned: 1980, activeMinutes: 58 },
        { date: "2025-11-20", steps: 12876, caloriesBurned: 2220, activeMinutes: 75 },
        { date: "2025-11-19", steps: 9456, caloriesBurned: 1880, activeMinutes: 50 },
        { date: "2025-11-18", steps: 14235, caloriesBurned: 2380, activeMinutes: 88 },
        { date: "2025-11-17", steps: 7823, caloriesBurned: 1750, activeMinutes: 42 },
        { date: "2025-11-16", steps: 11567, caloriesBurned: 2080, activeMinutes: 68 },
        { date: "2025-11-15", steps: 10892, caloriesBurned: 2020, activeMinutes: 62 },
      ],
      sleepPatterns: [
        { date: "2025-11-28", duration: 8.2, quality: "Excellent", deepSleep: 2.3, remSleep: 2.0 },
        { date: "2025-11-27", duration: 7.5, quality: "Good", deepSleep: 1.8, remSleep: 1.6 },
        { date: "2025-11-26", duration: 7.8, quality: "Good", deepSleep: 2.0, remSleep: 1.7 },
        { date: "2025-11-25", duration: 8.5, quality: "Excellent", deepSleep: 2.5, remSleep: 2.1 },
        { date: "2025-11-24", duration: 6.8, quality: "Fair", deepSleep: 1.4, remSleep: 1.2 },
        { date: "2025-11-23", duration: 7.2, quality: "Good", deepSleep: 1.7, remSleep: 1.5 },
        { date: "2025-11-22", duration: 8.0, quality: "Excellent", deepSleep: 2.2, remSleep: 1.9 },
        { date: "2025-11-21", duration: 7.6, quality: "Good", deepSleep: 1.9, remSleep: 1.6 },
        { date: "2025-11-20", duration: 8.1, quality: "Excellent", deepSleep: 2.2, remSleep: 1.8 },
        { date: "2025-11-19", duration: 7.0, quality: "Good", deepSleep: 1.6, remSleep: 1.4 },
        { date: "2025-11-18", duration: 8.4, quality: "Excellent", deepSleep: 2.4, remSleep: 2.0 },
        { date: "2025-11-17", duration: 6.5, quality: "Fair", deepSleep: 1.3, remSleep: 1.1 },
        { date: "2025-11-16", duration: 7.9, quality: "Good", deepSleep: 2.0, remSleep: 1.7 },
        { date: "2025-11-15", duration: 7.3, quality: "Good", deepSleep: 1.7, remSleep: 1.5 },
      ],
      heartRateMonitoring: [
        { date: "2025-11-28", restingRate: 62, averageRate: 68, maxRate: 165 },
        { date: "2025-11-27", restingRate: 60, averageRate: 66, maxRate: 158 },
        { date: "2025-11-26", restingRate: 64, averageRate: 70, maxRate: 148 },
        { date: "2025-11-25", restingRate: 58, averageRate: 65, maxRate: 172 },
        { date: "2025-11-24", restingRate: 63, averageRate: 69, maxRate: 155 },
        { date: "2025-11-23", restingRate: 65, averageRate: 71, maxRate: 142 },
        { date: "2025-11-22", restingRate: 61, averageRate: 67, maxRate: 162 },
        { date: "2025-11-21", restingRate: 63, averageRate: 68, maxRate: 158 },
        { date: "2025-11-20", restingRate: 59, averageRate: 66, maxRate: 168 },
        { date: "2025-11-19", restingRate: 66, averageRate: 72, maxRate: 145 },
        { date: "2025-11-18", restingRate: 60, averageRate: 67, maxRate: 175 },
        { date: "2025-11-17", restingRate: 67, averageRate: 73, maxRate: 138 },
        { date: "2025-11-16", restingRate: 62, averageRate: 69, maxRate: 160 },
        { date: "2025-11-15", restingRate: 61, averageRate: 68, maxRate: 155 },
      ],
    },
    aiHealthSummary: `**Overall Health Assessment**

Emily Rodriguez is a healthy 32-year-old female with well-controlled hypothyroidism. Her health profile demonstrates excellent self-care and proactive management.

**Thyroid Function**
- TSH and Free T4 levels are optimal on current Levothyroxine 50mcg
- No symptoms of hypo/hyperthyroidism reported
- Recommendation: Continue current regimen; annual monitoring sufficient

**Nutritional Status**
- Vitamin D levels have normalized (38 ng/mL) on supplementation
- All CBC values within normal limits
- Recommendation: Continue Vitamin D3 2000 IU daily, especially during winter months

**Physical Fitness**
- Exceptional activity levels: averaging 11,000+ steps daily
- Active minutes exceeding recommendations (65+ min/day)
- Resting heart rate 58-65 bpm indicates excellent cardiovascular fitness
- BMI 21.8 is in healthy range
- Recommendation: Maintain current excellent fitness routine

**Sleep Quality**
- Averaging 7.7 hours with predominantly good-excellent quality
- Deep sleep and REM proportions are healthy
- Recommendation: Continue good sleep hygiene practices

**Preventive Care**
- All immunizations current
- Latex allergy documented - ensure medical providers aware
- No significant health risks identified

**Upcoming Care Needs**
1. Annual TSH check due January 2025
2. Routine wellness exam annually
3. Flu shot due October 2024
4. Continue Vitamin D monitoring every 6 months`,
  },
  {
    id: "PAT003",
    name: "Robert Chen",
    age: 58,
    gender: "Male",
    bloodGroup: "B+",
    dateOfBirth: "1966-02-14",
    contactNumber: "+1 (555) 345-6789",
    photo: "",
    lastVisit: "2025-11-18",
    vitalSigns: {
      bloodPressure: "138/88",
      heartRate: 78,
      temperature: 98.4,
      respiratoryRate: 18,
      oxygenSaturation: 96,
      weight: 210,
      height: 5.10,
      bmi: 30.2,
      measurementDate: "2025-11-18",
    },
    medications: [
      {
        id: "MED006",
        name: "Amlodipine",
        dosage: "10mg",
        frequency: "Once daily",
        prescribingDoctor: "Dr. Sarah Mitchell",
        startDate: "2021-05-20",
      },
      {
        id: "MED007",
        name: "Losartan",
        dosage: "100mg",
        frequency: "Once daily",
        prescribingDoctor: "Dr. Sarah Mitchell",
        startDate: "2020-08-15",
      },
      {
        id: "MED008",
        name: "Rosuvastatin",
        dosage: "20mg",
        frequency: "Once daily at bedtime",
        prescribingDoctor: "Dr. Sarah Mitchell",
        startDate: "2022-11-10",
      },
      {
        id: "MED009",
        name: "Aspirin",
        dosage: "81mg",
        frequency: "Once daily",
        prescribingDoctor: "Dr. James Wilson",
        startDate: "2020-08-15",
      },
    ],
    allergies: [
      {
        id: "ALG005",
        name: "Ibuprofen",
        severity: "Moderate",
        reaction: "GI bleeding, stomach pain",
      },
      {
        id: "ALG006",
        name: "Codeine",
        severity: "Mild",
        reaction: "Nausea and dizziness",
      },
    ],
    conditions: [
      {
        id: "CON006",
        name: "Hypertension Stage 2",
        diagnosedDate: "2018-03-22",
        status: "Active",
      },
      {
        id: "CON007",
        name: "Obesity Class I",
        diagnosedDate: "2019-06-10",
        status: "Active",
      },
      {
        id: "CON008",
        name: "Hyperlipidemia",
        diagnosedDate: "2022-10-05",
        status: "Managed",
      },
      {
        id: "CON009",
        name: "Pre-diabetes",
        diagnosedDate: "2023-08-15",
        status: "Active",
      },
    ],
    labResults: [
      // Recent (within 3 months)
      {
        id: "LAB011",
        testName: "Lipid Panel - Total Cholesterol",
        result: "198 mg/dL",
        normalRange: "<200 mg/dL",
        date: "2025-11-15",
        status: "Normal",
      },
      {
        id: "LAB012",
        testName: "LDL Cholesterol",
        result: "115 mg/dL",
        normalRange: "<100 mg/dL",
        date: "2025-11-15",
        status: "High",
      },
      {
        id: "LAB013",
        testName: "HbA1c",
        result: "6.2%",
        normalRange: "4.0-5.6%",
        date: "2025-11-15",
        status: "High",
      },
      {
        id: "LAB014",
        testName: "Fasting Glucose",
        result: "112 mg/dL",
        normalRange: "70-100 mg/dL",
        date: "2025-11-15",
        status: "High",
      },
      {
        id: "LAB015",
        testName: "Creatinine",
        result: "1.2 mg/dL",
        normalRange: "0.7-1.3 mg/dL",
        date: "2025-10-08",
        status: "Normal",
      },
      {
        id: "LAB015c",
        testName: "Blood Pressure Log",
        result: "142/90 avg",
        normalRange: "<120/80",
        date: "2025-09-25",
        status: "High",
      },
      // 6 months ago
      {
        id: "LAB011a",
        testName: "Lipid Panel - Total Cholesterol",
        result: "215 mg/dL",
        normalRange: "<200 mg/dL",
        date: "2025-05-12",
        status: "High",
      },
      {
        id: "LAB012a",
        testName: "LDL Cholesterol",
        result: "128 mg/dL",
        normalRange: "<100 mg/dL",
        date: "2025-05-12",
        status: "High",
      },
      {
        id: "LAB013a",
        testName: "HbA1c",
        result: "6.4%",
        normalRange: "4.0-5.6%",
        date: "2025-05-12",
        status: "High",
      },
      {
        id: "LAB014a",
        testName: "Fasting Glucose",
        result: "118 mg/dL",
        normalRange: "70-100 mg/dL",
        date: "2025-05-12",
        status: "High",
      },
      {
        id: "LAB015a",
        testName: "Creatinine",
        result: "1.1 mg/dL",
        normalRange: "0.7-1.3 mg/dL",
        date: "2025-05-12",
        status: "Normal",
      },
      // 12 months ago
      {
        id: "LAB011b",
        testName: "Lipid Panel - Total Cholesterol",
        result: "228 mg/dL",
        normalRange: "<200 mg/dL",
        date: "2024-11-18",
        status: "High",
      },
      {
        id: "LAB012b",
        testName: "LDL Cholesterol",
        result: "142 mg/dL",
        normalRange: "<100 mg/dL",
        date: "2024-11-18",
        status: "High",
      },
      {
        id: "LAB013b",
        testName: "HbA1c",
        result: "6.0%",
        normalRange: "4.0-5.6%",
        date: "2024-11-18",
        status: "High",
      },
      {
        id: "LAB014b",
        testName: "Fasting Glucose",
        result: "108 mg/dL",
        normalRange: "70-100 mg/dL",
        date: "2024-11-18",
        status: "High",
      },
      {
        id: "LAB015b",
        testName: "Creatinine",
        result: "1.0 mg/dL",
        normalRange: "0.7-1.3 mg/dL",
        date: "2024-11-18",
        status: "Normal",
      },
    ],
    immunizations: [
      {
        id: "IMM008",
        name: "Influenza (High-Dose)",
        date: "2023-10-05",
        dueDate: "2024-10-05",
        provider: "Thryve Medical Center",
      },
      {
        id: "IMM009",
        name: "COVID-19 Booster",
        date: "2023-09-10",
        dueDate: "2024-09-10",
        provider: "City Health Clinic",
      },
      {
        id: "IMM010",
        name: "Shingrix (Dose 1)",
        date: "2023-11-20",
        dueDate: "2024-02-20",
        provider: "Thryve Medical Center",
      },
    ],
    emergencyContact: {
      name: "Lisa Chen",
      relationship: "Wife",
      phone: "+1 (555) 345-6790",
    },
    wearablesData: {
      dailyActivity: [
        { date: "2025-11-28", steps: 4521, caloriesBurned: 2580, activeMinutes: 22 },
        { date: "2025-11-27", steps: 5234, caloriesBurned: 2680, activeMinutes: 28 },
        { date: "2025-11-26", steps: 3876, caloriesBurned: 2450, activeMinutes: 18 },
        { date: "2025-11-25", steps: 4125, caloriesBurned: 2520, activeMinutes: 20 },
        { date: "2025-11-24", steps: 6542, caloriesBurned: 2850, activeMinutes: 35 },
        { date: "2025-11-23", steps: 3254, caloriesBurned: 2380, activeMinutes: 15 },
        { date: "2025-11-22", steps: 4876, caloriesBurned: 2620, activeMinutes: 25 },
        { date: "2025-11-21", steps: 4234, caloriesBurned: 2540, activeMinutes: 22 },
        { date: "2025-11-20", steps: 5012, caloriesBurned: 2650, activeMinutes: 26 },
        { date: "2025-11-19", steps: 3654, caloriesBurned: 2420, activeMinutes: 17 },
        { date: "2025-11-18", steps: 5876, caloriesBurned: 2780, activeMinutes: 32 },
        { date: "2025-11-17", steps: 4012, caloriesBurned: 2490, activeMinutes: 19 },
        { date: "2025-11-16", steps: 4567, caloriesBurned: 2560, activeMinutes: 24 },
        { date: "2025-11-15", steps: 3985, caloriesBurned: 2475, activeMinutes: 18 },
      ],
      sleepPatterns: [
        { date: "2025-11-28", duration: 5.8, quality: "Poor", deepSleep: 1.0, remSleep: 0.8 },
        { date: "2025-11-27", duration: 6.2, quality: "Fair", deepSleep: 1.3, remSleep: 1.0 },
        { date: "2025-11-26", duration: 5.5, quality: "Poor", deepSleep: 0.9, remSleep: 0.7 },
        { date: "2025-11-25", duration: 6.8, quality: "Fair", deepSleep: 1.5, remSleep: 1.2 },
        { date: "2025-11-24", duration: 7.2, quality: "Good", deepSleep: 1.8, remSleep: 1.5 },
        { date: "2025-11-23", duration: 5.2, quality: "Poor", deepSleep: 0.8, remSleep: 0.6 },
        { date: "2025-11-22", duration: 6.5, quality: "Fair", deepSleep: 1.4, remSleep: 1.1 },
        { date: "2025-11-21", duration: 5.9, quality: "Fair", deepSleep: 1.1, remSleep: 0.9 },
        { date: "2025-11-20", duration: 6.4, quality: "Fair", deepSleep: 1.3, remSleep: 1.0 },
        { date: "2025-11-19", duration: 5.6, quality: "Poor", deepSleep: 0.9, remSleep: 0.7 },
        { date: "2025-11-18", duration: 7.0, quality: "Good", deepSleep: 1.6, remSleep: 1.3 },
        { date: "2025-11-17", duration: 5.4, quality: "Poor", deepSleep: 0.8, remSleep: 0.6 },
        { date: "2025-11-16", duration: 6.6, quality: "Fair", deepSleep: 1.4, remSleep: 1.1 },
        { date: "2025-11-15", duration: 6.1, quality: "Fair", deepSleep: 1.2, remSleep: 0.9 },
      ],
      heartRateMonitoring: [
        { date: "2025-11-28", restingRate: 76, averageRate: 82, maxRate: 118 },
        { date: "2025-11-27", restingRate: 78, averageRate: 85, maxRate: 122 },
        { date: "2025-11-26", restingRate: 80, averageRate: 88, maxRate: 115 },
        { date: "2025-11-25", restingRate: 75, averageRate: 81, maxRate: 125 },
        { date: "2025-11-24", restingRate: 72, averageRate: 78, maxRate: 135 },
        { date: "2025-11-23", restingRate: 79, averageRate: 86, maxRate: 112 },
        { date: "2025-11-22", restingRate: 77, averageRate: 84, maxRate: 120 },
        { date: "2025-11-21", restingRate: 76, averageRate: 83, maxRate: 118 },
        { date: "2025-11-20", restingRate: 74, averageRate: 80, maxRate: 128 },
        { date: "2025-11-19", restingRate: 79, averageRate: 86, maxRate: 114 },
        { date: "2025-11-18", restingRate: 73, averageRate: 79, maxRate: 132 },
        { date: "2025-11-17", restingRate: 81, averageRate: 87, maxRate: 110 },
        { date: "2025-11-16", restingRate: 77, averageRate: 84, maxRate: 122 },
        { date: "2025-11-15", restingRate: 75, averageRate: 82, maxRate: 119 },
      ],
    },
    aiHealthSummary: `**Overall Health Assessment - REQUIRES ATTENTION**

Robert Chen is a 58-year-old male with multiple cardiovascular risk factors requiring aggressive management. His current health status warrants close monitoring and lifestyle intervention.

**Cardiovascular Risk**
- Blood pressure 138/88 indicates suboptimal control despite dual therapy
- Pre-diabetes with HbA1c 6.2% and fasting glucose 112
- LDL remains elevated at 115 despite statin therapy
- Obesity (BMI 30.2) contributing to metabolic syndrome
- Recommendation: Consider adding third antihypertensive; intensify lifestyle modification

**Medication Review**
- Current BP regimen (Amlodipine + Losartan) may need optimization
- Rosuvastatin 20mg effective but LDL still above goal
- Aspirin for primary prevention appropriate given risk factors
- ALERT: Avoid NSAIDs due to ibuprofen allergy and aspirin use
- Recommendation: Consider increasing Rosuvastatin to 40mg

**Physical Activity**
- CONCERNING: Only averaging 4,600 steps daily
- Active minutes far below recommendations (22 min/day)
- Elevated resting heart rate (75-80) indicates poor fitness
- Recommendation: Referral to cardiac rehab or structured exercise program

**Sleep Quality**
- CONCERNING: Averaging only 6.2 hours with frequent poor quality
- May indicate underlying sleep apnea (common with obesity)
- Recommendation: Sleep study evaluation recommended

**Weight Management**
- Current weight 210 lbs at 5'10" is in obese range
- Weight directly contributing to BP, glucose, and lipid issues
- Recommendation: Structured weight loss program; target 10% weight loss

**PRIORITY ACTION ITEMS**
1. Schedule sleep study for possible OSA evaluation
2. Consider increasing Rosuvastatin OR adding ezetimibe
3. Referral to nutritionist for Mediterranean diet counseling
4. Structured exercise program with cardiac supervision
5. HbA1c recheck in 3 months - if no improvement, consider metformin
6. Complete Shingrix series - Dose 2 due February 2024`,
  },
  {
    id: "PAT004",
    name: "Sarah Williams",
    age: 28,
    gender: "Female",
    bloodGroup: "AB+",
    dateOfBirth: "1996-09-30",
    contactNumber: "+1 (555) 456-7890",
    photo: "",
    lastVisit: "2025-11-20",
    vitalSigns: {
      bloodPressure: "108/68",
      heartRate: 64,
      temperature: 98.0,
      respiratoryRate: 14,
      oxygenSaturation: 99,
      weight: 125,
      height: 5.5,
      bmi: 20.8,
      measurementDate: "2025-11-20",
    },
    medications: [
      {
        id: "MED010",
        name: "Sertraline",
        dosage: "50mg",
        frequency: "Once daily in the morning",
        prescribingDoctor: "Dr. Sarah Mitchell",
        startDate: "2023-06-15",
      },
    ],
    allergies: [],
    conditions: [
      {
        id: "CON010",
        name: "Generalized Anxiety Disorder",
        diagnosedDate: "2023-05-20",
        status: "Managed",
      },
      {
        id: "CON011",
        name: "Seasonal Allergic Rhinitis",
        diagnosedDate: "2018-04-10",
        status: "Managed",
      },
    ],
    labResults: [
      // Recent (within 3 months)
      {
        id: "LAB016",
        testName: "CBC - Complete",
        result: "All values normal",
        normalRange: "N/A",
        date: "2025-11-12",
        status: "Normal",
      },
      {
        id: "LAB017",
        testName: "TSH",
        result: "2.1 mIU/L",
        normalRange: "0.4-4.0 mIU/L",
        date: "2025-11-12",
        status: "Normal",
      },
      {
        id: "LAB018",
        testName: "Vitamin B12",
        result: "520 pg/mL",
        normalRange: "200-900 pg/mL",
        date: "2025-11-12",
        status: "Normal",
      },
      {
        id: "LAB016c",
        testName: "Iron Panel",
        result: "85 mcg/dL",
        normalRange: "60-170 mcg/dL",
        date: "2025-09-28",
        status: "Normal",
      },
      // 6 months ago
      {
        id: "LAB016a",
        testName: "CBC - Complete",
        result: "All values normal",
        normalRange: "N/A",
        date: "2025-05-15",
        status: "Normal",
      },
      {
        id: "LAB017a",
        testName: "TSH",
        result: "2.3 mIU/L",
        normalRange: "0.4-4.0 mIU/L",
        date: "2025-05-15",
        status: "Normal",
      },
      {
        id: "LAB018a",
        testName: "Vitamin B12",
        result: "485 pg/mL",
        normalRange: "200-900 pg/mL",
        date: "2025-05-15",
        status: "Normal",
      },
      // 12 months ago
      {
        id: "LAB016b",
        testName: "CBC - Complete",
        result: "All values normal",
        normalRange: "N/A",
        date: "2024-11-20",
        status: "Normal",
      },
      {
        id: "LAB017b",
        testName: "TSH",
        result: "2.0 mIU/L",
        normalRange: "0.4-4.0 mIU/L",
        date: "2024-11-20",
        status: "Normal",
      },
      {
        id: "LAB018b",
        testName: "Vitamin B12",
        result: "510 pg/mL",
        normalRange: "200-900 pg/mL",
        date: "2024-11-20",
        status: "Normal",
      },
      {
        id: "LAB016d",
        testName: "Lipid Panel",
        result: "All values normal",
        normalRange: "N/A",
        date: "2024-11-20",
        status: "Normal",
      },
    ],
    immunizations: [
      {
        id: "IMM011",
        name: "Influenza (Flu Shot)",
        date: "2023-10-25",
        dueDate: "2024-10-25",
        provider: "Thryve Medical Center",
      },
      {
        id: "IMM012",
        name: "COVID-19 Booster",
        date: "2023-11-10",
        dueDate: "2024-11-10",
        provider: "Community Pharmacy",
      },
      {
        id: "IMM013",
        name: "HPV (Complete Series)",
        date: "2014-08-20",
        provider: "Pediatric Associates",
      },
    ],
    emergencyContact: {
      name: "Jennifer Williams",
      relationship: "Mother",
      phone: "+1 (555) 456-7891",
    },
    wearablesData: {
      dailyActivity: [
        { date: "2025-11-28", steps: 9876, caloriesBurned: 1980, activeMinutes: 55 },
        { date: "2025-11-27", steps: 11254, caloriesBurned: 2150, activeMinutes: 68 },
        { date: "2025-11-26", steps: 8542, caloriesBurned: 1850, activeMinutes: 45 },
        { date: "2025-11-25", steps: 10125, caloriesBurned: 2020, activeMinutes: 58 },
        { date: "2025-11-24", steps: 7654, caloriesBurned: 1750, activeMinutes: 38 },
        { date: "2025-11-23", steps: 12365, caloriesBurned: 2280, activeMinutes: 75 },
        { date: "2025-11-22", steps: 9542, caloriesBurned: 1920, activeMinutes: 52 },
        { date: "2025-11-21", steps: 10234, caloriesBurned: 2050, activeMinutes: 60 },
        { date: "2025-11-20", steps: 8765, caloriesBurned: 1880, activeMinutes: 48 },
        { date: "2025-11-19", steps: 11876, caloriesBurned: 2200, activeMinutes: 72 },
        { date: "2025-11-18", steps: 9012, caloriesBurned: 1900, activeMinutes: 50 },
        { date: "2025-11-17", steps: 10543, caloriesBurned: 2080, activeMinutes: 62 },
        { date: "2025-11-16", steps: 8234, caloriesBurned: 1820, activeMinutes: 45 },
        { date: "2025-11-15", steps: 9987, caloriesBurned: 1990, activeMinutes: 56 },
      ],
      sleepPatterns: [
        { date: "2025-11-28", duration: 7.8, quality: "Good", deepSleep: 2.0, remSleep: 1.8 },
        { date: "2025-11-27", duration: 8.2, quality: "Excellent", deepSleep: 2.3, remSleep: 2.0 },
        { date: "2025-11-26", duration: 6.5, quality: "Fair", deepSleep: 1.4, remSleep: 1.2 },
        { date: "2025-11-25", duration: 7.5, quality: "Good", deepSleep: 1.9, remSleep: 1.6 },
        { date: "2025-11-24", duration: 8.5, quality: "Excellent", deepSleep: 2.5, remSleep: 2.2 },
        { date: "2025-11-23", duration: 7.0, quality: "Good", deepSleep: 1.7, remSleep: 1.5 },
        { date: "2025-11-22", duration: 7.8, quality: "Good", deepSleep: 2.0, remSleep: 1.7 },
        { date: "2025-11-21", duration: 8.0, quality: "Excellent", deepSleep: 2.1, remSleep: 1.8 },
        { date: "2025-11-20", duration: 7.2, quality: "Good", deepSleep: 1.8, remSleep: 1.5 },
        { date: "2025-11-19", duration: 8.3, quality: "Excellent", deepSleep: 2.4, remSleep: 2.0 },
        { date: "2025-11-18", duration: 6.8, quality: "Fair", deepSleep: 1.5, remSleep: 1.3 },
        { date: "2025-11-17", duration: 7.6, quality: "Good", deepSleep: 1.9, remSleep: 1.6 },
        { date: "2025-11-16", duration: 7.4, quality: "Good", deepSleep: 1.8, remSleep: 1.5 },
        { date: "2025-11-15", duration: 8.1, quality: "Excellent", deepSleep: 2.2, remSleep: 1.9 },
      ],
      heartRateMonitoring: [
        { date: "2025-11-28", restingRate: 62, averageRate: 68, maxRate: 155 },
        { date: "2025-11-27", restingRate: 60, averageRate: 66, maxRate: 162 },
        { date: "2025-11-26", restingRate: 64, averageRate: 70, maxRate: 145 },
        { date: "2025-11-25", restingRate: 61, averageRate: 67, maxRate: 158 },
        { date: "2025-11-24", restingRate: 63, averageRate: 69, maxRate: 148 },
        { date: "2025-11-23", restingRate: 58, averageRate: 64, maxRate: 168 },
        { date: "2025-11-22", restingRate: 62, averageRate: 68, maxRate: 152 },
        { date: "2025-11-21", restingRate: 60, averageRate: 66, maxRate: 160 },
        { date: "2025-11-20", restingRate: 64, averageRate: 70, maxRate: 148 },
        { date: "2025-11-19", restingRate: 59, averageRate: 65, maxRate: 165 },
        { date: "2025-11-18", restingRate: 63, averageRate: 69, maxRate: 150 },
        { date: "2025-11-17", restingRate: 61, averageRate: 67, maxRate: 158 },
        { date: "2025-11-16", restingRate: 65, averageRate: 71, maxRate: 142 },
        { date: "2025-11-15", restingRate: 62, averageRate: 68, maxRate: 155 },
      ],
    },
    aiHealthSummary: `**Overall Health Assessment**

Sarah Williams is a healthy 28-year-old female with well-managed anxiety and excellent physical health indicators. Her overall health status is very positive.

**Mental Health**
- GAD well-controlled on Sertraline 50mg
- Good sleep patterns support mental health management
- Regular physical activity provides additional anxiety relief
- Recommendation: Continue current regimen; consider therapy review annually

**Physical Health**
- All vital signs optimal for age
- BMI 20.8 in healthy range
- No known drug allergies (unusual but documented)
- All laboratory values within normal limits
- Recommendation: Continue current healthy lifestyle

**Physical Activity**
- Excellent activity levels averaging 9,900 steps daily
- Resting heart rate 58-64 indicates good cardiovascular fitness
- Active minutes exceed recommendations
- Recommendation: Maintain current excellent fitness routine

**Sleep Quality**
- Averaging 7.6 hours with predominantly good-excellent quality
- Sleep patterns support anxiety management
- Recommendation: Continue good sleep hygiene practices

**Seasonal Allergies**
- Well-controlled with as-needed management
- Peak season awareness: Spring (March-May)
- Recommendation: Prepare antihistamines before allergy season

**Preventive Care**
- All immunizations current
- No concerning health risks identified
- Young and healthy profile

**Upcoming Care Needs**
1. Annual wellness exam due
2. Flu shot due October 2024
3. Consider 1-year anxiety medication review
4. Routine labs in December 2024`,
  },
  {
    id: "PAT005",
    name: "Margaret Thompson",
    age: 72,
    gender: "Female",
    bloodGroup: "O-",
    dateOfBirth: "1952-04-18",
    contactNumber: "+1 (555) 567-8901",
    photo: "",
    lastVisit: "2025-11-15",
    vitalSigns: {
      bloodPressure: "142/82",
      heartRate: 72,
      temperature: 97.8,
      respiratoryRate: 18,
      oxygenSaturation: 95,
      weight: 155,
      height: 5.4,
      bmi: 26.6,
      measurementDate: "2025-11-15",
    },
    medications: [
      {
        id: "MED011",
        name: "Warfarin",
        dosage: "5mg",
        frequency: "Once daily",
        prescribingDoctor: "Dr. Sarah Mitchell",
        startDate: "2020-02-15",
      },
      {
        id: "MED012",
        name: "Metoprolol",
        dosage: "50mg",
        frequency: "Twice daily",
        prescribingDoctor: "Dr. Sarah Mitchell",
        startDate: "2019-11-20",
      },
      {
        id: "MED013",
        name: "Furosemide",
        dosage: "40mg",
        frequency: "Once daily in the morning",
        prescribingDoctor: "Dr. Sarah Mitchell",
        startDate: "2020-03-10",
      },
      {
        id: "MED014",
        name: "Potassium Chloride",
        dosage: "20mEq",
        frequency: "Once daily",
        prescribingDoctor: "Dr. Sarah Mitchell",
        startDate: "2020-03-10",
      },
      {
        id: "MED015",
        name: "Digoxin",
        dosage: "0.125mg",
        frequency: "Once daily",
        prescribingDoctor: "Dr. James Wilson",
        startDate: "2020-02-15",
      },
    ],
    allergies: [
      {
        id: "ALG007",
        name: "ACE Inhibitors",
        severity: "Severe",
        reaction: "Angioedema - swelling of face and throat",
      },
      {
        id: "ALG008",
        name: "NSAIDs",
        severity: "Moderate",
        reaction: "Increased bleeding risk, GI upset",
      },
    ],
    conditions: [
      {
        id: "CON012",
        name: "Atrial Fibrillation",
        diagnosedDate: "2019-10-15",
        status: "Active",
      },
      {
        id: "CON013",
        name: "Congestive Heart Failure (Stage B)",
        diagnosedDate: "2020-01-20",
        status: "Managed",
      },
      {
        id: "CON014",
        name: "Chronic Kidney Disease Stage 2",
        diagnosedDate: "2021-06-10",
        status: "Active",
      },
      {
        id: "CON015",
        name: "Osteoarthritis - Bilateral Knees",
        diagnosedDate: "2015-08-22",
        status: "Active",
      },
      {
        id: "CON016",
        name: "Osteoporosis",
        diagnosedDate: "2018-05-15",
        status: "Managed",
      },
    ],
    labResults: [
      // Recent (within 3 months)
      {
        id: "LAB019",
        testName: "INR",
        result: "2.3",
        normalRange: "2.0-3.0 (therapeutic)",
        date: "2025-11-22",
        status: "Normal",
      },
      {
        id: "LAB020",
        testName: "BNP",
        result: "285 pg/mL",
        normalRange: "<100 pg/mL",
        date: "2025-11-10",
        status: "High",
      },
      {
        id: "LAB021",
        testName: "Creatinine",
        result: "1.4 mg/dL",
        normalRange: "0.6-1.2 mg/dL",
        date: "2025-11-10",
        status: "High",
      },
      {
        id: "LAB022",
        testName: "eGFR",
        result: "48 mL/min",
        normalRange: ">60 mL/min",
        date: "2025-11-10",
        status: "Low",
      },
      {
        id: "LAB023",
        testName: "Potassium",
        result: "4.2 mEq/L",
        normalRange: "3.5-5.0 mEq/L",
        date: "2025-11-10",
        status: "Normal",
      },
      {
        id: "LAB024",
        testName: "Digoxin Level",
        result: "1.1 ng/mL",
        normalRange: "0.5-2.0 ng/mL",
        date: "2025-11-10",
        status: "Normal",
      },
      {
        id: "LAB019c",
        testName: "INR",
        result: "2.5",
        normalRange: "2.0-3.0 (therapeutic)",
        date: "2025-10-15",
        status: "Normal",
      },
      {
        id: "LAB019d",
        testName: "INR",
        result: "2.1",
        normalRange: "2.0-3.0 (therapeutic)",
        date: "2025-09-20",
        status: "Normal",
      },
      // 6 months ago
      {
        id: "LAB019a",
        testName: "INR",
        result: "2.8",
        normalRange: "2.0-3.0 (therapeutic)",
        date: "2025-05-18",
        status: "Normal",
      },
      {
        id: "LAB020a",
        testName: "BNP",
        result: "320 pg/mL",
        normalRange: "<100 pg/mL",
        date: "2025-05-18",
        status: "High",
      },
      {
        id: "LAB021a",
        testName: "Creatinine",
        result: "1.5 mg/dL",
        normalRange: "0.6-1.2 mg/dL",
        date: "2025-05-18",
        status: "High",
      },
      {
        id: "LAB022a",
        testName: "eGFR",
        result: "45 mL/min",
        normalRange: ">60 mL/min",
        date: "2025-05-18",
        status: "Low",
      },
      {
        id: "LAB023a",
        testName: "Potassium",
        result: "4.5 mEq/L",
        normalRange: "3.5-5.0 mEq/L",
        date: "2025-05-18",
        status: "Normal",
      },
      {
        id: "LAB024a",
        testName: "Digoxin Level",
        result: "1.3 ng/mL",
        normalRange: "0.5-2.0 ng/mL",
        date: "2025-05-18",
        status: "Normal",
      },
      // 12 months ago
      {
        id: "LAB019b",
        testName: "INR",
        result: "2.4",
        normalRange: "2.0-3.0 (therapeutic)",
        date: "2024-11-25",
        status: "Normal",
      },
      {
        id: "LAB020b",
        testName: "BNP",
        result: "350 pg/mL",
        normalRange: "<100 pg/mL",
        date: "2024-11-25",
        status: "High",
      },
      {
        id: "LAB021b",
        testName: "Creatinine",
        result: "1.6 mg/dL",
        normalRange: "0.6-1.2 mg/dL",
        date: "2024-11-25",
        status: "High",
      },
      {
        id: "LAB022b",
        testName: "eGFR",
        result: "42 mL/min",
        normalRange: ">60 mL/min",
        date: "2024-11-25",
        status: "Low",
      },
      {
        id: "LAB023b",
        testName: "Potassium",
        result: "4.8 mEq/L",
        normalRange: "3.5-5.0 mEq/L",
        date: "2024-11-25",
        status: "Normal",
      },
      {
        id: "LAB024b",
        testName: "Digoxin Level",
        result: "1.5 ng/mL",
        normalRange: "0.5-2.0 ng/mL",
        date: "2024-11-25",
        status: "Normal",
      },
    ],
    immunizations: [
      {
        id: "IMM014",
        name: "Influenza (High-Dose)",
        date: "2023-10-01",
        dueDate: "2024-10-01",
        provider: "Thryve Medical Center",
      },
      {
        id: "IMM015",
        name: "COVID-19 Booster",
        date: "2023-09-15",
        dueDate: "2024-09-15",
        provider: "Thryve Medical Center",
      },
      {
        id: "IMM016",
        name: "Pneumococcal (PCV20)",
        date: "2023-01-20",
        provider: "Thryve Medical Center",
      },
      {
        id: "IMM017",
        name: "Shingrix (Complete Series)",
        date: "2022-08-15",
        provider: "Community Pharmacy",
      },
    ],
    emergencyContact: {
      name: "David Thompson",
      relationship: "Son",
      phone: "+1 (555) 567-8902",
    },
    wearablesData: {
      dailyActivity: [
        { date: "2025-11-28", steps: 3254, caloriesBurned: 1650, activeMinutes: 18 },
        { date: "2025-11-27", steps: 2876, caloriesBurned: 1580, activeMinutes: 15 },
        { date: "2025-11-26", steps: 3542, caloriesBurned: 1720, activeMinutes: 22 },
        { date: "2025-11-25", steps: 2654, caloriesBurned: 1520, activeMinutes: 14 },
        { date: "2025-11-24", steps: 4125, caloriesBurned: 1850, activeMinutes: 28 },
        { date: "2025-11-23", steps: 3012, caloriesBurned: 1620, activeMinutes: 16 },
        { date: "2025-11-22", steps: 3456, caloriesBurned: 1680, activeMinutes: 20 },
        { date: "2025-11-21", steps: 2987, caloriesBurned: 1600, activeMinutes: 16 },
        { date: "2025-11-20", steps: 3678, caloriesBurned: 1740, activeMinutes: 22 },
        { date: "2025-11-19", steps: 2543, caloriesBurned: 1500, activeMinutes: 13 },
        { date: "2025-11-18", steps: 3890, caloriesBurned: 1780, activeMinutes: 24 },
        { date: "2025-11-17", steps: 2765, caloriesBurned: 1560, activeMinutes: 15 },
        { date: "2025-11-16", steps: 3234, caloriesBurned: 1660, activeMinutes: 18 },
        { date: "2025-11-15", steps: 3012, caloriesBurned: 1620, activeMinutes: 17 },
      ],
      sleepPatterns: [
        { date: "2025-11-28", duration: 6.5, quality: "Fair", deepSleep: 1.2, remSleep: 1.0 },
        { date: "2025-11-27", duration: 7.0, quality: "Good", deepSleep: 1.5, remSleep: 1.2 },
        { date: "2025-11-26", duration: 5.8, quality: "Poor", deepSleep: 0.9, remSleep: 0.7 },
        { date: "2025-11-25", duration: 6.8, quality: "Fair", deepSleep: 1.3, remSleep: 1.1 },
        { date: "2025-11-24", duration: 7.2, quality: "Good", deepSleep: 1.6, remSleep: 1.3 },
        { date: "2025-11-23", duration: 6.2, quality: "Fair", deepSleep: 1.1, remSleep: 0.9 },
        { date: "2025-11-22", duration: 6.5, quality: "Fair", deepSleep: 1.2, remSleep: 1.0 },
        { date: "2025-11-21", duration: 6.0, quality: "Fair", deepSleep: 1.0, remSleep: 0.8 },
        { date: "2025-11-20", duration: 6.8, quality: "Fair", deepSleep: 1.3, remSleep: 1.1 },
        { date: "2025-11-19", duration: 5.5, quality: "Poor", deepSleep: 0.8, remSleep: 0.6 },
        { date: "2025-11-18", duration: 7.0, quality: "Good", deepSleep: 1.5, remSleep: 1.2 },
        { date: "2025-11-17", duration: 6.3, quality: "Fair", deepSleep: 1.1, remSleep: 0.9 },
        { date: "2025-11-16", duration: 6.6, quality: "Fair", deepSleep: 1.2, remSleep: 1.0 },
        { date: "2025-11-15", duration: 6.4, quality: "Fair", deepSleep: 1.1, remSleep: 0.9 },
      ],
      heartRateMonitoring: [
        { date: "2025-11-28", restingRate: 70, averageRate: 76, maxRate: 102 },
        { date: "2025-11-27", restingRate: 72, averageRate: 78, maxRate: 98 },
        { date: "2025-11-26", restingRate: 68, averageRate: 74, maxRate: 105 },
        { date: "2025-11-25", restingRate: 74, averageRate: 80, maxRate: 95 },
        { date: "2025-11-24", restingRate: 66, averageRate: 72, maxRate: 112 },
        { date: "2025-11-23", restingRate: 71, averageRate: 77, maxRate: 100 },
        { date: "2025-11-22", restingRate: 69, averageRate: 75, maxRate: 104 },
        { date: "2025-11-21", restingRate: 70, averageRate: 76, maxRate: 100 },
        { date: "2025-11-20", restingRate: 67, averageRate: 73, maxRate: 108 },
        { date: "2025-11-19", restingRate: 73, averageRate: 79, maxRate: 96 },
        { date: "2025-11-18", restingRate: 68, averageRate: 74, maxRate: 106 },
        { date: "2025-11-17", restingRate: 72, averageRate: 78, maxRate: 98 },
        { date: "2025-11-16", restingRate: 70, averageRate: 76, maxRate: 102 },
        { date: "2025-11-15", restingRate: 69, averageRate: 75, maxRate: 104 },
      ],
    },
    aiHealthSummary: `**Overall Health Assessment - COMPLEX CARE REQUIRED**

Margaret Thompson is a 72-year-old female with multiple cardiac conditions requiring coordinated specialty care. Her complex medication regimen requires careful monitoring.

**Cardiac Status**
- Atrial fibrillation with controlled rate (HR 66-74)
- CHF Stage B with elevated BNP (285) indicating fluid retention concern
- Blood pressure slightly elevated at 142/82 despite Metoprolol
- Digoxin level therapeutic at 1.1 ng/mL
- Recommendation: Consider adding/adjusting antihypertensive; cardiology follow-up for BNP trend

**Anticoagulation**
- Warfarin well-controlled with INR 2.3 (goal 2-3)
- Weekly INR monitoring continues
- CRITICAL: No NSAIDs due to bleeding risk and allergy
- CRITICAL: Avoid ACE inhibitors due to angioedema history
- Recommendation: Continue close INR monitoring; consider DOAC discussion with cardiology

**Kidney Function**
- CKD Stage 2-3 (eGFR 48, Cr 1.4)
- Progressive decline requires medication dose adjustments
- Potassium well-controlled on supplementation
- Recommendation: Nephrology consultation if eGFR drops below 45

**Musculoskeletal**
- Osteoarthritis limiting mobility
- Osteoporosis on management
- Low activity levels (3,300 steps/day) partly due to arthritis
- ALERT: Cannot use NSAIDs for pain management
- Recommendation: Physical therapy referral; acetaminophen for pain

**Medication Safety**
- Complex 5-drug cardiac regimen
- Multiple drug-disease interactions to monitor
- Fall risk elevated due to polypharmacy and osteoporosis
- Recommendation: Pharmacy medication review; fall risk assessment

**Sleep Concerns**
- Averaging 6.6 hours with variable quality
- May relate to nocturia from Furosemide
- Recommendation: Consider Furosemide timing adjustment

**PRIORITY ACTION ITEMS**
1. Cardiology follow-up for BNP elevation and rate control
2. Nephrology referral for CKD management
3. Weekly INR monitoring continues
4. Physical therapy for mobility and fall prevention
5. Advance care planning discussion
6. Medication reconciliation every visit
7. Digoxin and renal function monitoring q3 months`,
  },
];

// Sample Prescriptions
export const mockPrescriptions: Prescription[] = [
  {
    id: "RX-2024-001",
    date: "2024-01-15",
    patient: {
      id: "PAT001",
      name: "John Anderson",
      age: 45,
      gender: "Male",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "Type 2 Diabetes Mellitus with suboptimal glycemic control",
    symptoms: "Elevated fasting glucose, mild fatigue, increased thirst",
    medications: [
      {
        medicineName: "Metformin",
        dosage: "500mg",
        frequency: "Twice daily with meals",
        duration: "90 days",
        instructions: "Take with food to reduce GI side effects",
      },
      {
        medicineName: "Lisinopril",
        dosage: "10mg",
        frequency: "Once daily in the morning",
        duration: "90 days",
        instructions: "Monitor for dry cough; report any swelling",
      },
    ],
    labTests: "HbA1c, Fasting Glucose, Basic Metabolic Panel in 3 months",
    followUpDate: "2024-04-15",
    additionalNotes: "Continue lifestyle modifications. Target HbA1c <7%. Increase water intake. Consider glucometer for home monitoring.",
  },
  {
    id: "RX-2024-002",
    date: "2024-01-12",
    patient: {
      id: "PAT002",
      name: "Emily Rodriguez",
      age: 32,
      gender: "Female",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "Hypothyroidism - stable on current therapy",
    symptoms: "None - routine follow-up",
    medications: [
      {
        medicineName: "Levothyroxine",
        dosage: "50mcg",
        frequency: "Once daily on empty stomach",
        duration: "90 days",
        instructions: "Take 30-60 minutes before breakfast; avoid calcium/iron within 4 hours",
      },
    ],
    labTests: "TSH, Free T4 in 6 months",
    followUpDate: "2024-07-12",
    additionalNotes: "Thyroid function well-controlled. Continue current regimen. No dose adjustment needed.",
  },
  {
    id: "RX-2024-003",
    date: "2024-01-08",
    patient: {
      id: "PAT003",
      name: "Robert Chen",
      age: 58,
      gender: "Male",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "Hypertension Stage 2, Hyperlipidemia, Pre-diabetes",
    symptoms: "Elevated blood pressure readings at home, mild headaches",
    medications: [
      {
        medicineName: "Amlodipine",
        dosage: "10mg",
        frequency: "Once daily",
        duration: "90 days",
        instructions: "May cause ankle swelling; report if significant",
      },
      {
        medicineName: "Losartan",
        dosage: "100mg",
        frequency: "Once daily",
        duration: "90 days",
        instructions: "Monitor potassium levels periodically",
      },
      {
        medicineName: "Rosuvastatin",
        dosage: "20mg",
        frequency: "Once daily at bedtime",
        duration: "90 days",
        instructions: "Report any muscle pain or weakness",
      },
    ],
    labTests: "Lipid panel, HbA1c, BMP in 3 months",
    followUpDate: "2024-04-08",
    additionalNotes: "Target BP <130/80. Weight loss goal: 10 lbs in 3 months. Mediterranean diet recommended. Schedule sleep study.",
  },
  {
    id: "RX-2024-004",
    date: "2024-01-10",
    patient: {
      id: "PAT004",
      name: "Sarah Williams",
      age: 28,
      gender: "Female",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "Generalized Anxiety Disorder - stable",
    symptoms: "Improved anxiety symptoms, occasional situational stress",
    medications: [
      {
        medicineName: "Sertraline",
        dosage: "50mg",
        frequency: "Once daily in the morning",
        duration: "90 days",
        instructions: "Take at same time daily; avoid abrupt discontinuation",
      },
    ],
    labTests: "None required at this time",
    followUpDate: "2024-04-10",
    additionalNotes: "Continue therapy sessions. Good response to current dose. Maintain sleep hygiene and exercise routine.",
  },
  {
    id: "RX-2024-005",
    date: "2024-01-05",
    patient: {
      id: "PAT005",
      name: "Margaret Thompson",
      age: 72,
      gender: "Female",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "Atrial Fibrillation, CHF Stage B, CKD Stage 2",
    symptoms: "Mild shortness of breath on exertion, occasional palpitations",
    medications: [
      {
        medicineName: "Warfarin",
        dosage: "5mg",
        frequency: "Once daily",
        duration: "30 days",
        instructions: "Take at same time daily; INR goal 2.0-3.0",
      },
      {
        medicineName: "Metoprolol",
        dosage: "50mg",
        frequency: "Twice daily",
        duration: "90 days",
        instructions: "Do not stop abruptly; check heart rate before each dose",
      },
      {
        medicineName: "Furosemide",
        dosage: "40mg",
        frequency: "Once daily in the morning",
        duration: "90 days",
        instructions: "Take early to avoid nighttime urination",
      },
      {
        medicineName: "Potassium Chloride",
        dosage: "20mEq",
        frequency: "Once daily",
        duration: "90 days",
        instructions: "Take with food or after meals",
      },
    ],
    labTests: "INR weekly, BMP and BNP in 4 weeks",
    followUpDate: "2024-02-05",
    additionalNotes: "Monitor weight daily; report gain >2 lbs/day. Low sodium diet essential. Avoid NSAIDs. Fall precautions advised.",
  },
  {
    id: "RX-2024-006",
    date: "2024-01-02",
    patient: {
      id: "PAT001",
      name: "John Anderson",
      age: 45,
      gender: "Male",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "Acute Bronchitis",
    symptoms: "Productive cough for 5 days, mild chest discomfort, no fever",
    medications: [
      {
        medicineName: "Dextromethorphan",
        dosage: "20mg",
        frequency: "Every 4-6 hours as needed",
        duration: "7 days",
        instructions: "For cough suppression; do not exceed 120mg/day",
      },
      {
        medicineName: "Guaifenesin",
        dosage: "400mg",
        frequency: "Every 4 hours",
        duration: "7 days",
        instructions: "Drink plenty of water to help loosen mucus",
      },
    ],
    labTests: "Chest X-ray if symptoms persist beyond 2 weeks",
    followUpDate: "2024-01-16",
    additionalNotes: "Viral bronchitis - antibiotics not indicated. Use humidifier. Return if fever develops or breathing worsens.",
  },
  {
    id: "RX-2023-042",
    date: "2023-12-20",
    patient: {
      id: "PAT002",
      name: "Emily Rodriguez",
      age: 32,
      gender: "Female",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "Vitamin D Deficiency",
    symptoms: "Fatigue, muscle weakness",
    medications: [
      {
        medicineName: "Vitamin D3",
        dosage: "2000 IU",
        frequency: "Once daily",
        duration: "90 days",
        instructions: "Take with a meal containing fat for better absorption",
      },
    ],
    labTests: "Vitamin D, 25-OH level in 3 months",
    followUpDate: "2024-03-20",
    additionalNotes: "Increase sun exposure when possible. Consider calcium-rich foods. Recheck level in spring.",
  },
  {
    id: "RX-2023-038",
    date: "2023-12-15",
    patient: {
      id: "PAT003",
      name: "Robert Chen",
      age: 58,
      gender: "Male",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "GERD exacerbation",
    symptoms: "Heartburn, regurgitation after meals, worse when lying down",
    medications: [
      {
        medicineName: "Omeprazole",
        dosage: "40mg",
        frequency: "Twice daily for 2 weeks, then 20mg once daily",
        duration: "6 weeks",
        instructions: "Take 30 minutes before meals",
      },
    ],
    labTests: "Consider H. pylori testing if no improvement",
    followUpDate: "2024-01-26",
    additionalNotes: "Avoid eating 3 hours before bedtime. Elevate head of bed. Reduce caffeine and alcohol. Weight loss will help.",
  },
];
