import { GoogleGenAI } from "@google/genai";
import type { 
  User, 
  InsertUser, 
  Patient, 
  DoctorInfo, 
  Prescription, 
  PrescriptionMedication 
} from "@shared/schema";
import { randomUUID } from "crypto";

// Initialize Gemini AI client using Replit AI Integrations
// This provides Gemini-compatible API access without requiring your own API key
const genAI = new GoogleGenAI({
  apiKey: process.env.AI_INTEGRATIONS_GEMINI_API_KEY || "",
  httpOptions: {
    apiVersion: "",
    baseUrl: process.env.AI_INTEGRATIONS_GEMINI_BASE_URL || "",
  },
});

// Comprehensive mock data
const mockPatients: Patient[] = [
  {
    id: "P001",
    name: "John Smith",
    age: 45,
    gender: "Male",
    bloodGroup: "A+",
    dateOfBirth: "1979-03-15",
    contactNumber: "+1 (555) 123-4567",
    emergencyContact: {
      name: "Mary Smith",
      relationship: "Spouse",
      phone: "+1 (555) 123-4568",
    },
    vitalSigns: {
      bloodPressure: "128/82",
      heartRate: 72,
      temperature: 98.4,
      oxygenSaturation: 98,
      respiratoryRate: 16,
      weight: 185,
      height: 5.11,
      bmi: 25.8,
    },
    medications: [
      {
        id: "M001",
        name: "Lisinopril",
        dosage: "10mg",
        frequency: "Once daily",
        startDate: "2023-06-15",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
      {
        id: "M002",
        name: "Metformin",
        dosage: "500mg",
        frequency: "Twice daily",
        startDate: "2022-11-20",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
      {
        id: "M003",
        name: "Atorvastatin",
        dosage: "20mg",
        frequency: "Once daily at bedtime",
        startDate: "2023-01-10",
        prescribingDoctor: "Dr. Michael Chen",
      },
    ],
    allergies: [
      {
        id: "A001",
        name: "Penicillin",
        severity: "Severe",
        reaction: "Anaphylaxis, difficulty breathing",
      },
      {
        id: "A002",
        name: "Shellfish",
        severity: "Moderate",
        reaction: "Hives, skin rash",
      },
    ],
    conditions: [
      {
        id: "C001",
        name: "Type 2 Diabetes",
        diagnosedDate: "2020-05-18",
        status: "Managed",
      },
      {
        id: "C002",
        name: "Hypertension",
        diagnosedDate: "2021-08-22",
        status: "Active",
      },
      {
        id: "C003",
        name: "Hyperlipidemia",
        diagnosedDate: "2022-02-14",
        status: "Managed",
      },
    ],
    labResults: [
      {
        id: "L001",
        testName: "HbA1c",
        result: "6.8%",
        normalRange: "4.0-5.6%",
        date: "2024-11-01",
        status: "High",
      },
      {
        id: "L002",
        testName: "Fasting Glucose",
        result: "126 mg/dL",
        normalRange: "70-100 mg/dL",
        date: "2024-11-01",
        status: "High",
      },
      {
        id: "L003",
        testName: "Total Cholesterol",
        result: "195 mg/dL",
        normalRange: "<200 mg/dL",
        date: "2024-10-15",
        status: "Normal",
      },
      {
        id: "L004",
        testName: "LDL Cholesterol",
        result: "110 mg/dL",
        normalRange: "<100 mg/dL",
        date: "2024-10-15",
        status: "High",
      },
      {
        id: "L005",
        testName: "Creatinine",
        result: "1.0 mg/dL",
        normalRange: "0.7-1.3 mg/dL",
        date: "2024-10-15",
        status: "Normal",
      },
      {
        id: "L006",
        testName: "eGFR",
        result: "85 mL/min",
        normalRange: ">60 mL/min",
        date: "2024-10-15",
        status: "Normal",
      },
    ],
    immunizations: [
      {
        id: "I001",
        name: "Influenza Vaccine",
        date: "2024-10-05",
        dueDate: "2025-10-01",
      },
      {
        id: "I002",
        name: "COVID-19 Booster",
        date: "2024-09-15",
        dueDate: "2025-09-01",
      },
      {
        id: "I003",
        name: "Pneumococcal (PPSV23)",
        date: "2023-03-10",
        dueDate: "2028-03-10",
      },
      {
        id: "I004",
        name: "Tdap",
        date: "2022-06-20",
        dueDate: "2032-06-20",
      },
    ],
    wearablesData: {
      dailyActivity: [
        { date: "2024-11-28", steps: 8542, caloriesBurned: 2450, activeMinutes: 45 },
        { date: "2024-11-27", steps: 7823, caloriesBurned: 2380, activeMinutes: 38 },
        { date: "2024-11-26", steps: 10234, caloriesBurned: 2650, activeMinutes: 62 },
        { date: "2024-11-25", steps: 6543, caloriesBurned: 2210, activeMinutes: 28 },
        { date: "2024-11-24", steps: 9876, caloriesBurned: 2580, activeMinutes: 55 },
        { date: "2024-11-23", steps: 5432, caloriesBurned: 2100, activeMinutes: 22 },
        { date: "2024-11-22", steps: 8765, caloriesBurned: 2420, activeMinutes: 48 },
      ],
      sleepPatterns: [
        { date: "2024-11-28", duration: 7.2, quality: "Good", deepSleep: 2.1, remSleep: 1.8 },
        { date: "2024-11-27", duration: 6.5, quality: "Fair", deepSleep: 1.6, remSleep: 1.4 },
        { date: "2024-11-26", duration: 7.8, quality: "Excellent", deepSleep: 2.4, remSleep: 2.0 },
        { date: "2024-11-25", duration: 5.9, quality: "Poor", deepSleep: 1.2, remSleep: 1.1 },
        { date: "2024-11-24", duration: 7.5, quality: "Good", deepSleep: 2.2, remSleep: 1.9 },
        { date: "2024-11-23", duration: 8.1, quality: "Excellent", deepSleep: 2.5, remSleep: 2.1 },
        { date: "2024-11-22", duration: 6.8, quality: "Good", deepSleep: 1.9, remSleep: 1.6 },
      ],
      heartRateMonitoring: [
        { date: "2024-11-28", restingRate: 68, averageRate: 75, maxRate: 142 },
        { date: "2024-11-27", restingRate: 70, averageRate: 78, maxRate: 135 },
        { date: "2024-11-26", restingRate: 66, averageRate: 72, maxRate: 155 },
        { date: "2024-11-25", restingRate: 72, averageRate: 80, maxRate: 128 },
        { date: "2024-11-24", restingRate: 67, averageRate: 74, maxRate: 148 },
        { date: "2024-11-23", restingRate: 69, averageRate: 76, maxRate: 125 },
        { date: "2024-11-22", restingRate: 68, averageRate: 75, maxRate: 140 },
      ],
    },
    aiHealthSummary: `**Overall Health Status: Stable with Areas for Improvement**

This 45-year-old male patient is managing multiple chronic conditions with reasonable control. Here's a comprehensive analysis:

**Cardiovascular Health**
- Blood pressure at 128/82 mmHg indicates Stage 1 hypertension
- Resting heart rate of 68-72 bpm is within normal range
- LDL cholesterol slightly elevated at 110 mg/dL
- Recommendation: Continue current antihypertensive regimen, consider lifestyle modifications

**Metabolic Status**
- HbA1c of 6.8% shows diabetes is near target but could improve
- Fasting glucose elevated at 126 mg/dL
- BMI of 25.8 indicates overweight category
- Recommendation: Review dietary habits, increase physical activity

**Activity & Lifestyle**
- Average 8,000+ steps daily - meeting moderate activity goals
- Sleep averaging 7 hours with good quality most nights
- Active minutes could increase from current 40-50 min average
- Recommendation: Aim for 150+ minutes of moderate activity weekly

**Medication Compliance**
- Current regimen appears appropriate for conditions
- No concerning drug interactions noted
- All medications from trusted providers

**Action Items**
1. Schedule follow-up for diabetes management in 3 months
2. Consider increasing Atorvastatin if LDL doesn't improve
3. Dietary consultation recommended for weight management
4. Continue monitoring blood pressure at home`,
  },
  {
    id: "P002",
    name: "Emily Johnson",
    age: 32,
    gender: "Female",
    bloodGroup: "O-",
    dateOfBirth: "1992-08-22",
    contactNumber: "+1 (555) 234-5678",
    emergencyContact: {
      name: "Robert Johnson",
      relationship: "Father",
      phone: "+1 (555) 234-5679",
    },
    vitalSigns: {
      bloodPressure: "118/76",
      heartRate: 68,
      temperature: 98.2,
      oxygenSaturation: 99,
      respiratoryRate: 14,
      weight: 142,
      height: 5.6,
      bmi: 22.9,
    },
    medications: [
      {
        id: "M004",
        name: "Levothyroxine",
        dosage: "75mcg",
        frequency: "Once daily on empty stomach",
        startDate: "2021-03-12",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
      {
        id: "M005",
        name: "Vitamin D3",
        dosage: "2000 IU",
        frequency: "Once daily",
        startDate: "2023-01-15",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
    ],
    allergies: [
      {
        id: "A003",
        name: "Sulfa drugs",
        severity: "Moderate",
        reaction: "Skin rash, itching",
      },
    ],
    conditions: [
      {
        id: "C004",
        name: "Hypothyroidism",
        diagnosedDate: "2021-02-28",
        status: "Managed",
      },
      {
        id: "C005",
        name: "Vitamin D Deficiency",
        diagnosedDate: "2022-12-10",
        status: "Managed",
      },
    ],
    labResults: [
      {
        id: "L007",
        testName: "TSH",
        result: "2.5 mIU/L",
        normalRange: "0.4-4.0 mIU/L",
        date: "2024-10-20",
        status: "Normal",
      },
      {
        id: "L008",
        testName: "Free T4",
        result: "1.2 ng/dL",
        normalRange: "0.8-1.8 ng/dL",
        date: "2024-10-20",
        status: "Normal",
      },
      {
        id: "L009",
        testName: "Vitamin D, 25-Hydroxy",
        result: "42 ng/mL",
        normalRange: "30-100 ng/mL",
        date: "2024-10-20",
        status: "Normal",
      },
      {
        id: "L010",
        testName: "CBC - Hemoglobin",
        result: "13.2 g/dL",
        normalRange: "12.0-16.0 g/dL",
        date: "2024-09-15",
        status: "Normal",
      },
    ],
    immunizations: [
      {
        id: "I005",
        name: "Influenza Vaccine",
        date: "2024-10-01",
        dueDate: "2025-10-01",
      },
      {
        id: "I006",
        name: "COVID-19 Booster",
        date: "2024-08-20",
        dueDate: "2025-08-01",
      },
      {
        id: "I007",
        name: "HPV Vaccine (Complete)",
        date: "2015-06-15",
      },
    ],
    wearablesData: {
      dailyActivity: [
        { date: "2024-11-28", steps: 12453, caloriesBurned: 2180, activeMinutes: 75 },
        { date: "2024-11-27", steps: 11234, caloriesBurned: 2050, activeMinutes: 68 },
        { date: "2024-11-26", steps: 9876, caloriesBurned: 1920, activeMinutes: 55 },
        { date: "2024-11-25", steps: 13567, caloriesBurned: 2280, activeMinutes: 82 },
        { date: "2024-11-24", steps: 8765, caloriesBurned: 1850, activeMinutes: 48 },
        { date: "2024-11-23", steps: 14321, caloriesBurned: 2350, activeMinutes: 88 },
        { date: "2024-11-22", steps: 10987, caloriesBurned: 2000, activeMinutes: 62 },
      ],
      sleepPatterns: [
        { date: "2024-11-28", duration: 8.2, quality: "Excellent", deepSleep: 2.6, remSleep: 2.2 },
        { date: "2024-11-27", duration: 7.8, quality: "Good", deepSleep: 2.3, remSleep: 2.0 },
        { date: "2024-11-26", duration: 8.5, quality: "Excellent", deepSleep: 2.8, remSleep: 2.3 },
        { date: "2024-11-25", duration: 7.2, quality: "Good", deepSleep: 2.0, remSleep: 1.8 },
        { date: "2024-11-24", duration: 8.0, quality: "Excellent", deepSleep: 2.5, remSleep: 2.1 },
        { date: "2024-11-23", duration: 6.8, quality: "Fair", deepSleep: 1.8, remSleep: 1.5 },
        { date: "2024-11-22", duration: 7.9, quality: "Good", deepSleep: 2.4, remSleep: 2.0 },
      ],
      heartRateMonitoring: [
        { date: "2024-11-28", restingRate: 62, averageRate: 68, maxRate: 165 },
        { date: "2024-11-27", restingRate: 60, averageRate: 66, maxRate: 158 },
        { date: "2024-11-26", restingRate: 63, averageRate: 70, maxRate: 148 },
        { date: "2024-11-25", restingRate: 58, averageRate: 64, maxRate: 172 },
        { date: "2024-11-24", restingRate: 64, averageRate: 72, maxRate: 145 },
        { date: "2024-11-23", restingRate: 59, averageRate: 65, maxRate: 168 },
        { date: "2024-11-22", restingRate: 61, averageRate: 67, maxRate: 155 },
      ],
    },
    aiHealthSummary: `**Overall Health Status: Excellent**

This 32-year-old female patient demonstrates excellent health management with well-controlled thyroid function and active lifestyle.

**Thyroid Function**
- TSH and Free T4 levels are optimal
- Levothyroxine dosage appears appropriate
- No symptoms of hypo/hyperthyroidism reported
- Recommendation: Continue current management, annual thyroid panel

**Nutritional Status**
- Vitamin D levels now normalized at 42 ng/mL
- No signs of anemia or nutritional deficiencies
- Recommendation: Continue supplementation through winter months

**Physical Activity**
- Exceptional activity levels with 10,000+ steps most days
- High active minutes indicate structured exercise routine
- Resting heart rate of 58-64 bpm suggests good cardiovascular fitness
- Recommendation: Maintain current activity level

**Sleep Quality**
- Averaging 7.8 hours nightly with good to excellent quality
- Deep sleep and REM cycles appear healthy
- No concerning patterns noted

**Preventive Care**
- Immunizations up to date
- Regular lab monitoring in place
- Age-appropriate screenings current

**Action Items**
1. Annual thyroid function test in October 2025
2. Continue Vitamin D supplementation
3. Consider calcium intake assessment
4. Schedule routine wellness exam`,
  },
  {
    id: "P003",
    name: "Michael Chen",
    age: 58,
    gender: "Male",
    bloodGroup: "B+",
    dateOfBirth: "1966-12-03",
    contactNumber: "+1 (555) 345-6789",
    emergencyContact: {
      name: "Linda Chen",
      relationship: "Wife",
      phone: "+1 (555) 345-6790",
    },
    vitalSigns: {
      bloodPressure: "142/92",
      heartRate: 78,
      temperature: 98.6,
      oxygenSaturation: 96,
      respiratoryRate: 18,
      weight: 210,
      height: 5.9,
      bmi: 31.0,
    },
    medications: [
      {
        id: "M006",
        name: "Amlodipine",
        dosage: "10mg",
        frequency: "Once daily",
        startDate: "2020-04-15",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
      {
        id: "M007",
        name: "Losartan",
        dosage: "100mg",
        frequency: "Once daily",
        startDate: "2019-08-20",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
      {
        id: "M008",
        name: "Aspirin",
        dosage: "81mg",
        frequency: "Once daily",
        startDate: "2018-01-10",
        prescribingDoctor: "Dr. Michael Chen",
      },
      {
        id: "M009",
        name: "Omeprazole",
        dosage: "20mg",
        frequency: "Once daily before breakfast",
        startDate: "2022-06-05",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
    ],
    allergies: [
      {
        id: "A004",
        name: "Ibuprofen",
        severity: "Mild",
        reaction: "Stomach upset, mild nausea",
      },
      {
        id: "A005",
        name: "Latex",
        severity: "Moderate",
        reaction: "Contact dermatitis, itching",
      },
    ],
    conditions: [
      {
        id: "C006",
        name: "Hypertension - Stage 2",
        diagnosedDate: "2018-03-22",
        status: "Active",
      },
      {
        id: "C007",
        name: "Obesity",
        diagnosedDate: "2015-11-10",
        status: "Active",
      },
      {
        id: "C008",
        name: "GERD",
        diagnosedDate: "2022-05-18",
        status: "Managed",
      },
      {
        id: "C009",
        name: "Sleep Apnea",
        diagnosedDate: "2019-09-25",
        status: "Managed",
      },
    ],
    labResults: [
      {
        id: "L011",
        testName: "Total Cholesterol",
        result: "245 mg/dL",
        normalRange: "<200 mg/dL",
        date: "2024-11-10",
        status: "High",
      },
      {
        id: "L012",
        testName: "LDL Cholesterol",
        result: "158 mg/dL",
        normalRange: "<100 mg/dL",
        date: "2024-11-10",
        status: "High",
      },
      {
        id: "L013",
        testName: "HDL Cholesterol",
        result: "38 mg/dL",
        normalRange: ">40 mg/dL",
        date: "2024-11-10",
        status: "Low",
      },
      {
        id: "L014",
        testName: "Triglycerides",
        result: "245 mg/dL",
        normalRange: "<150 mg/dL",
        date: "2024-11-10",
        status: "High",
      },
      {
        id: "L015",
        testName: "Fasting Glucose",
        result: "108 mg/dL",
        normalRange: "70-100 mg/dL",
        date: "2024-11-10",
        status: "High",
      },
    ],
    immunizations: [
      {
        id: "I008",
        name: "Influenza Vaccine",
        date: "2024-09-28",
        dueDate: "2025-09-01",
      },
      {
        id: "I009",
        name: "Shingles Vaccine (Shingrix) - Dose 1",
        date: "2024-06-15",
        dueDate: "2024-12-15",
      },
      {
        id: "I010",
        name: "Pneumococcal (PPSV23)",
        date: "2024-01-20",
      },
    ],
    wearablesData: {
      dailyActivity: [
        { date: "2024-11-28", steps: 4532, caloriesBurned: 2650, activeMinutes: 18 },
        { date: "2024-11-27", steps: 5123, caloriesBurned: 2720, activeMinutes: 22 },
        { date: "2024-11-26", steps: 3876, caloriesBurned: 2580, activeMinutes: 15 },
        { date: "2024-11-25", steps: 4287, caloriesBurned: 2640, activeMinutes: 17 },
        { date: "2024-11-24", steps: 6543, caloriesBurned: 2850, activeMinutes: 28 },
        { date: "2024-11-23", steps: 5876, caloriesBurned: 2780, activeMinutes: 25 },
        { date: "2024-11-22", steps: 4123, caloriesBurned: 2620, activeMinutes: 16 },
      ],
      sleepPatterns: [
        { date: "2024-11-28", duration: 5.8, quality: "Poor", deepSleep: 1.1, remSleep: 0.9 },
        { date: "2024-11-27", duration: 6.2, quality: "Fair", deepSleep: 1.4, remSleep: 1.1 },
        { date: "2024-11-26", duration: 5.5, quality: "Poor", deepSleep: 1.0, remSleep: 0.8 },
        { date: "2024-11-25", duration: 6.5, quality: "Fair", deepSleep: 1.5, remSleep: 1.2 },
        { date: "2024-11-24", duration: 7.0, quality: "Good", deepSleep: 1.8, remSleep: 1.4 },
        { date: "2024-11-23", duration: 5.2, quality: "Poor", deepSleep: 0.9, remSleep: 0.7 },
        { date: "2024-11-22", duration: 6.0, quality: "Fair", deepSleep: 1.3, remSleep: 1.0 },
      ],
      heartRateMonitoring: [
        { date: "2024-11-28", restingRate: 76, averageRate: 82, maxRate: 118 },
        { date: "2024-11-27", restingRate: 78, averageRate: 85, maxRate: 122 },
        { date: "2024-11-26", restingRate: 80, averageRate: 88, maxRate: 115 },
        { date: "2024-11-25", restingRate: 77, averageRate: 84, maxRate: 120 },
        { date: "2024-11-24", restingRate: 74, averageRate: 80, maxRate: 125 },
        { date: "2024-11-23", restingRate: 75, averageRate: 82, maxRate: 118 },
        { date: "2024-11-22", restingRate: 79, averageRate: 86, maxRate: 116 },
      ],
    },
    aiHealthSummary: `**Overall Health Status: Requires Attention**

This 58-year-old male patient has multiple cardiovascular risk factors requiring aggressive management and lifestyle intervention.

**Cardiovascular Risk Assessment**
- Blood pressure 142/92 mmHg indicates uncontrolled Stage 2 hypertension
- Dyslipidemia with elevated LDL (158), low HDL (38), high triglycerides (245)
- Prediabetic range glucose at 108 mg/dL
- BMI 31.0 indicates obesity class I
- Recommendation: URGENT - Consider adding statin therapy, intensify BP management

**Sleep Health**
- Sleep apnea diagnosis with evidence of poor sleep quality
- Averaging only 6 hours with fragmented deep sleep
- Low oxygen saturation at 96% may relate to sleep apnea
- Recommendation: Verify CPAP compliance, consider sleep study follow-up

**Physical Activity**
- Severely inadequate activity at ~5,000 steps daily
- Very low active minutes (15-25 min average)
- Elevated resting heart rate 74-80 bpm indicates poor fitness
- Recommendation: Supervised cardiac rehab or structured exercise program

**Weight Management**
- Obesity directly contributing to hypertension and metabolic issues
- Target weight loss: 30-40 lbs minimum
- Recommendation: Referral to nutritionist, consider weight loss program

**Immediate Action Required**
1. START high-intensity statin (Rosuvastatin 20mg or similar)
2. Evaluate current BP medication efficacy - may need third agent
3. HbA1c test to assess diabetes risk
4. Sleep study to evaluate CPAP effectiveness
5. Cardiology referral for comprehensive risk assessment
6. Weight management program enrollment`,
  },
  {
    id: "P004",
    name: "Sarah Williams",
    age: 28,
    gender: "Female",
    bloodGroup: "AB+",
    dateOfBirth: "1996-05-10",
    contactNumber: "+1 (555) 456-7890",
    emergencyContact: {
      name: "David Williams",
      relationship: "Brother",
      phone: "+1 (555) 456-7891",
    },
    vitalSigns: {
      bloodPressure: "110/70",
      heartRate: 64,
      temperature: 98.4,
      oxygenSaturation: 99,
      respiratoryRate: 14,
      weight: 135,
      height: 5.7,
      bmi: 21.1,
    },
    medications: [
      {
        id: "M010",
        name: "Sertraline",
        dosage: "50mg",
        frequency: "Once daily",
        startDate: "2023-08-15",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
      {
        id: "M011",
        name: "Birth Control (Combination)",
        dosage: "Standard",
        frequency: "Once daily",
        startDate: "2020-02-01",
        prescribingDoctor: "Dr. Lisa Park",
      },
    ],
    allergies: [],
    conditions: [
      {
        id: "C010",
        name: "Generalized Anxiety Disorder",
        diagnosedDate: "2023-07-20",
        status: "Managed",
      },
      {
        id: "C011",
        name: "Seasonal Allergies",
        diagnosedDate: "2018-04-15",
        status: "Managed",
      },
    ],
    labResults: [
      {
        id: "L016",
        testName: "CBC - Complete",
        result: "All normal",
        normalRange: "N/A",
        date: "2024-08-15",
        status: "Normal",
      },
      {
        id: "L017",
        testName: "Iron",
        result: "78 mcg/dL",
        normalRange: "60-170 mcg/dL",
        date: "2024-08-15",
        status: "Normal",
      },
      {
        id: "L018",
        testName: "Vitamin B12",
        result: "485 pg/mL",
        normalRange: "200-900 pg/mL",
        date: "2024-08-15",
        status: "Normal",
      },
    ],
    immunizations: [
      {
        id: "I011",
        name: "Influenza Vaccine",
        date: "2024-10-10",
        dueDate: "2025-10-01",
      },
      {
        id: "I012",
        name: "COVID-19 Booster",
        date: "2024-07-22",
        dueDate: "2025-07-01",
      },
      {
        id: "I013",
        name: "HPV Vaccine (Complete)",
        date: "2012-08-15",
      },
    ],
    wearablesData: {
      dailyActivity: [
        { date: "2024-11-28", steps: 9876, caloriesBurned: 1980, activeMinutes: 58 },
        { date: "2024-11-27", steps: 11234, caloriesBurned: 2100, activeMinutes: 72 },
        { date: "2024-11-26", steps: 8654, caloriesBurned: 1850, activeMinutes: 48 },
        { date: "2024-11-25", steps: 7543, caloriesBurned: 1750, activeMinutes: 42 },
        { date: "2024-11-24", steps: 12456, caloriesBurned: 2200, activeMinutes: 85 },
        { date: "2024-11-23", steps: 10987, caloriesBurned: 2050, activeMinutes: 68 },
        { date: "2024-11-22", steps: 9321, caloriesBurned: 1920, activeMinutes: 55 },
      ],
      sleepPatterns: [
        { date: "2024-11-28", duration: 7.5, quality: "Good", deepSleep: 2.2, remSleep: 1.9 },
        { date: "2024-11-27", duration: 7.8, quality: "Good", deepSleep: 2.4, remSleep: 2.0 },
        { date: "2024-11-26", duration: 6.8, quality: "Fair", deepSleep: 1.8, remSleep: 1.5 },
        { date: "2024-11-25", duration: 8.2, quality: "Excellent", deepSleep: 2.6, remSleep: 2.2 },
        { date: "2024-11-24", duration: 7.0, quality: "Good", deepSleep: 2.0, remSleep: 1.7 },
        { date: "2024-11-23", duration: 9.0, quality: "Excellent", deepSleep: 2.8, remSleep: 2.4 },
        { date: "2024-11-22", duration: 7.2, quality: "Good", deepSleep: 2.1, remSleep: 1.8 },
      ],
      heartRateMonitoring: [
        { date: "2024-11-28", restingRate: 62, averageRate: 68, maxRate: 155 },
        { date: "2024-11-27", restingRate: 60, averageRate: 66, maxRate: 162 },
        { date: "2024-11-26", restingRate: 64, averageRate: 70, maxRate: 148 },
        { date: "2024-11-25", restingRate: 63, averageRate: 69, maxRate: 145 },
        { date: "2024-11-24", restingRate: 58, averageRate: 64, maxRate: 172 },
        { date: "2024-11-23", restingRate: 61, averageRate: 67, maxRate: 158 },
        { date: "2024-11-22", restingRate: 62, averageRate: 68, maxRate: 152 },
      ],
    },
    aiHealthSummary: `**Overall Health Status: Very Good**

This 28-year-old female patient demonstrates excellent overall health with well-managed anxiety and active lifestyle.

**Mental Health**
- GAD well-controlled on current Sertraline dose
- Good sleep patterns support mental health
- Active lifestyle contributing to anxiety management
- Recommendation: Continue current treatment, annual mental health check

**Physical Health**
- All vital signs optimal for age
- BMI 21.1 in healthy range
- No known drug allergies
- Lab values all within normal limits
- Recommendation: Continue current healthy habits

**Physical Activity**
- Excellent activity level averaging 10,000+ steps
- Good cardiovascular fitness indicated by low resting heart rate
- Variety of active minutes suggests structured exercise
- Recommendation: Maintain current regimen

**Sleep Quality**
- Averaging 7.5 hours with good quality
- Healthy REM and deep sleep proportions
- Supports anxiety management
- Recommendation: Continue good sleep hygiene

**Preventive Care**
- Immunizations current
- Age-appropriate screenings complete
- No concerning family history noted

**Action Items**
1. Annual wellness exam scheduled
2. Consider anxiety medication review at 1-year mark
3. Continue contraceptive management with GYN`,
  },
  {
    id: "P005",
    name: "Robert Martinez",
    age: 72,
    gender: "Male",
    bloodGroup: "O+",
    dateOfBirth: "1952-09-28",
    contactNumber: "+1 (555) 567-8901",
    emergencyContact: {
      name: "Maria Martinez",
      relationship: "Wife",
      phone: "+1 (555) 567-8902",
    },
    vitalSigns: {
      bloodPressure: "135/85",
      heartRate: 70,
      temperature: 97.8,
      oxygenSaturation: 95,
      respiratoryRate: 16,
      weight: 175,
      height: 5.8,
      bmi: 26.6,
    },
    medications: [
      {
        id: "M012",
        name: "Warfarin",
        dosage: "5mg",
        frequency: "Once daily",
        startDate: "2019-11-05",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
      {
        id: "M013",
        name: "Metoprolol",
        dosage: "50mg",
        frequency: "Twice daily",
        startDate: "2018-06-20",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
      {
        id: "M014",
        name: "Digoxin",
        dosage: "0.125mg",
        frequency: "Once daily",
        startDate: "2019-11-05",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
      {
        id: "M015",
        name: "Furosemide",
        dosage: "40mg",
        frequency: "Once daily",
        startDate: "2020-02-15",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
      {
        id: "M016",
        name: "Potassium Chloride",
        dosage: "20mEq",
        frequency: "Once daily",
        startDate: "2020-02-15",
        prescribingDoctor: "Dr. Sarah Anderson",
      },
    ],
    allergies: [
      {
        id: "A006",
        name: "ACE Inhibitors",
        severity: "Severe",
        reaction: "Angioedema, swelling of face/throat",
      },
      {
        id: "A007",
        name: "Codeine",
        severity: "Moderate",
        reaction: "Severe constipation, confusion",
      },
    ],
    conditions: [
      {
        id: "C012",
        name: "Atrial Fibrillation",
        diagnosedDate: "2019-10-15",
        status: "Active",
      },
      {
        id: "C013",
        name: "Congestive Heart Failure (Stage B)",
        diagnosedDate: "2018-05-20",
        status: "Managed",
      },
      {
        id: "C014",
        name: "Chronic Kidney Disease (Stage 2)",
        diagnosedDate: "2021-03-10",
        status: "Active",
      },
      {
        id: "C015",
        name: "Osteoarthritis - Bilateral Knees",
        diagnosedDate: "2015-08-12",
        status: "Active",
      },
    ],
    labResults: [
      {
        id: "L019",
        testName: "INR",
        result: "2.4",
        normalRange: "2.0-3.0 (therapeutic)",
        date: "2024-11-20",
        status: "Normal",
      },
      {
        id: "L020",
        testName: "BNP",
        result: "245 pg/mL",
        normalRange: "<100 pg/mL",
        date: "2024-11-15",
        status: "High",
      },
      {
        id: "L021",
        testName: "Creatinine",
        result: "1.5 mg/dL",
        normalRange: "0.7-1.3 mg/dL",
        date: "2024-11-15",
        status: "High",
      },
      {
        id: "L022",
        testName: "eGFR",
        result: "52 mL/min",
        normalRange: ">60 mL/min",
        date: "2024-11-15",
        status: "Low",
      },
      {
        id: "L023",
        testName: "Potassium",
        result: "4.2 mEq/L",
        normalRange: "3.5-5.0 mEq/L",
        date: "2024-11-15",
        status: "Normal",
      },
      {
        id: "L024",
        testName: "Digoxin Level",
        result: "1.0 ng/mL",
        normalRange: "0.5-2.0 ng/mL",
        date: "2024-11-15",
        status: "Normal",
      },
    ],
    immunizations: [
      {
        id: "I014",
        name: "Influenza (High-Dose)",
        date: "2024-10-01",
        dueDate: "2025-10-01",
      },
      {
        id: "I015",
        name: "Pneumococcal (PCV20)",
        date: "2023-09-15",
      },
      {
        id: "I016",
        name: "Shingles (Shingrix) - Complete",
        date: "2022-03-20",
      },
      {
        id: "I017",
        name: "COVID-19 Booster",
        date: "2024-09-28",
        dueDate: "2025-09-01",
      },
    ],
    wearablesData: {
      dailyActivity: [
        { date: "2024-11-28", steps: 3245, caloriesBurned: 1850, activeMinutes: 22 },
        { date: "2024-11-27", steps: 2876, caloriesBurned: 1780, activeMinutes: 18 },
        { date: "2024-11-26", steps: 3567, caloriesBurned: 1920, activeMinutes: 25 },
        { date: "2024-11-25", steps: 2543, caloriesBurned: 1720, activeMinutes: 15 },
        { date: "2024-11-24", steps: 4123, caloriesBurned: 2020, activeMinutes: 32 },
        { date: "2024-11-23", steps: 3876, caloriesBurned: 1980, activeMinutes: 28 },
        { date: "2024-11-22", steps: 2987, caloriesBurned: 1800, activeMinutes: 20 },
      ],
      sleepPatterns: [
        { date: "2024-11-28", duration: 6.5, quality: "Fair", deepSleep: 1.4, remSleep: 1.2 },
        { date: "2024-11-27", duration: 7.0, quality: "Good", deepSleep: 1.6, remSleep: 1.4 },
        { date: "2024-11-26", duration: 5.8, quality: "Poor", deepSleep: 1.1, remSleep: 0.9 },
        { date: "2024-11-25", duration: 6.8, quality: "Fair", deepSleep: 1.5, remSleep: 1.3 },
        { date: "2024-11-24", duration: 7.2, quality: "Good", deepSleep: 1.7, remSleep: 1.5 },
        { date: "2024-11-23", duration: 6.2, quality: "Fair", deepSleep: 1.3, remSleep: 1.1 },
        { date: "2024-11-22", duration: 6.5, quality: "Fair", deepSleep: 1.4, remSleep: 1.2 },
      ],
      heartRateMonitoring: [
        { date: "2024-11-28", restingRate: 68, averageRate: 74, maxRate: 105 },
        { date: "2024-11-27", restingRate: 70, averageRate: 76, maxRate: 98 },
        { date: "2024-11-26", restingRate: 66, averageRate: 72, maxRate: 108 },
        { date: "2024-11-25", restingRate: 72, averageRate: 78, maxRate: 95 },
        { date: "2024-11-24", restingRate: 65, averageRate: 70, maxRate: 112 },
        { date: "2024-11-23", restingRate: 67, averageRate: 73, maxRate: 102 },
        { date: "2024-11-22", restingRate: 69, averageRate: 75, maxRate: 100 },
      ],
    },
    aiHealthSummary: `**Overall Health Status: Complex - Requires Careful Monitoring**

This 72-year-old male patient has multiple serious conditions requiring coordinated care and regular monitoring.

**Cardiac Status**
- Atrial fibrillation with rate control via Metoprolol/Digoxin
- CHF Stage B - elevated BNP at 245 indicates subclinical progression
- Heart rate well controlled at 65-72 bpm resting
- Blood pressure at goal on current regimen
- Recommendation: Consider cardiology follow-up for BNP trend

**Anticoagulation**
- INR therapeutic at 2.4 - good Warfarin management
- Regular monitoring essential given CKD
- CRITICAL: Avoid NSAIDs due to bleeding risk + renal concerns
- Recommendation: Continue weekly to biweekly INR checks

**Kidney Function**
- CKD Stage 2-3 with eGFR 52 and Cr 1.5
- Digoxin and Warfarin doses adjusted appropriately
- Potassium well-managed despite diuretic use
- Recommendation: Nephrology consultation if eGFR drops below 45

**Physical Function**
- Limited mobility due to osteoarthritis and cardiac status
- Low step count expected given conditions
- Activity appropriate for cardiac limitations
- Recommendation: Cardiac rehab or PT evaluation

**Medication Safety**
- Complex regimen requires careful monitoring
- Drug-drug interactions managed appropriately
- Severe allergies documented - ACE inhibitors contraindicated
- Recommendation: Regular medication reconciliation

**Urgent Priorities**
1. Cardiology follow-up for BNP elevation trend
2. Monitor renal function closely - repeat in 4-6 weeks
3. Continue frequent INR monitoring
4. Fall risk assessment due to Warfarin + limited mobility
5. Consider palliative care goals discussion given complexity`,
  },
];

// Mock doctor data
const mockDoctor: DoctorInfo = {
  id: "D001",
  name: "Dr. Sarah Anderson",
  specialization: "Internal Medicine",
  registrationNumber: "MED-2015-78432",
  hospital: "City General Hospital",
  contactNumber: "+1 (555) 987-6543",
  email: "sarah.anderson@citygeneral.com",
  qualifications: ["MD", "FACP", "Board Certified Internal Medicine"],
  yearsOfExperience: 12,
  digitalSignature: "Dr. Sarah Anderson, MD, FACP",
};

// Mock prescriptions
const mockPrescriptions: Prescription[] = [
  {
    id: "RX-2024-001",
    date: "2024-11-28",
    patient: {
      id: "P001",
      name: "John Smith",
      age: 45,
      gender: "Male",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "Type 2 Diabetes with Hypertension",
    symptoms: "Fatigue, increased thirst, elevated blood pressure readings at home",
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
        instructions: "Monitor for dry cough",
      },
    ],
    labTests: "HbA1c, Fasting glucose, Basic metabolic panel",
    followUpDate: "2025-02-28",
    additionalNotes: "Continue lifestyle modifications including low-sodium diet and regular exercise. Return sooner if symptoms worsen.",
  },
  {
    id: "RX-2024-002",
    date: "2024-11-25",
    patient: {
      id: "P002",
      name: "Emily Johnson",
      age: 32,
      gender: "Female",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "Upper Respiratory Tract Infection",
    symptoms: "Sore throat, nasal congestion, mild cough for 3 days",
    medications: [
      {
        medicineName: "Amoxicillin",
        dosage: "500mg",
        frequency: "Three times daily",
        duration: "7 days",
        instructions: "Complete full course even if symptoms improve",
      },
      {
        medicineName: "Acetaminophen",
        dosage: "650mg",
        frequency: "Every 6 hours as needed",
        duration: "As needed",
        instructions: "For fever and pain relief",
      },
    ],
    labTests: "None required",
    followUpDate: "2024-12-02",
    additionalNotes: "Rest, increase fluid intake. Return if fever persists beyond 3 days or symptoms worsen.",
  },
  {
    id: "RX-2024-003",
    date: "2024-11-22",
    patient: {
      id: "P003",
      name: "Michael Chen",
      age: 58,
      gender: "Male",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "Hyperlipidemia and Hypertension management",
    symptoms: "Routine follow-up, no new symptoms",
    medications: [
      {
        medicineName: "Rosuvastatin",
        dosage: "20mg",
        frequency: "Once daily at bedtime",
        duration: "90 days",
        instructions: "NEW medication - report any muscle pain or weakness",
      },
      {
        medicineName: "Amlodipine",
        dosage: "10mg",
        frequency: "Once daily",
        duration: "90 days",
        instructions: "Continue current dose",
      },
      {
        medicineName: "Losartan",
        dosage: "100mg",
        frequency: "Once daily",
        duration: "90 days",
        instructions: "Continue current dose",
      },
    ],
    labTests: "Lipid panel, LFTs in 8 weeks to monitor statin",
    followUpDate: "2025-01-22",
    additionalNotes: "Started statin therapy due to elevated LDL. Weight loss goal: 10 lbs over next 3 months. Consider cardiac stress test if exercise capacity decreases.",
  },
  {
    id: "RX-2024-004",
    date: "2024-11-20",
    patient: {
      id: "P004",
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
    diagnosis: "Generalized Anxiety Disorder - follow-up",
    symptoms: "Improved anxiety, occasional breakthrough symptoms with work stress",
    medications: [
      {
        medicineName: "Sertraline",
        dosage: "50mg",
        frequency: "Once daily in the morning",
        duration: "90 days",
        instructions: "Continue current dose - effective",
      },
    ],
    labTests: "None required",
    followUpDate: "2025-02-20",
    additionalNotes: "Continue therapy sessions. Discussed stress management techniques. Patient reports good sleep and improved daily functioning.",
  },
  {
    id: "RX-2024-005",
    date: "2024-11-18",
    patient: {
      id: "P005",
      name: "Robert Martinez",
      age: 72,
      gender: "Male",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "Atrial Fibrillation, CHF, CKD - routine management",
    symptoms: "Mild dyspnea on exertion, occasional palpitations, joint pain",
    medications: [
      {
        medicineName: "Warfarin",
        dosage: "5mg",
        frequency: "Once daily",
        duration: "30 days",
        instructions: "Continue current dose, INR goal 2.0-3.0",
      },
      {
        medicineName: "Metoprolol Succinate",
        dosage: "50mg",
        frequency: "Twice daily",
        duration: "90 days",
        instructions: "Heart rate control",
      },
      {
        medicineName: "Digoxin",
        dosage: "0.125mg",
        frequency: "Once daily",
        duration: "90 days",
        instructions: "Check level with next labs",
      },
      {
        medicineName: "Furosemide",
        dosage: "40mg",
        frequency: "Once daily in the morning",
        duration: "90 days",
        instructions: "For fluid management",
      },
    ],
    labTests: "INR weekly, BMP and Digoxin level in 2 weeks",
    followUpDate: "2024-12-18",
    additionalNotes: "Elevated BNP noted - monitor for CHF progression. Discussed advance directives. Continue low-sodium diet. Use Tylenol for joint pain - avoid NSAIDs.",
  },
  {
    id: "RX-2024-006",
    date: "2024-11-15",
    patient: {
      id: "P001",
      name: "John Smith",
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
    symptoms: "Productive cough x 5 days, no fever, mild chest discomfort with coughing",
    medications: [
      {
        medicineName: "Dextromethorphan",
        dosage: "20mg",
        frequency: "Every 4-6 hours as needed",
        duration: "7 days",
        instructions: "For cough suppression, especially at night",
      },
      {
        medicineName: "Guaifenesin",
        dosage: "400mg",
        frequency: "Every 4 hours",
        duration: "7 days",
        instructions: "Drink plenty of water with this medication",
      },
    ],
    labTests: "Chest X-ray if symptoms persist beyond 2 weeks",
    followUpDate: "2024-11-29",
    additionalNotes: "Viral bronchitis - antibiotics not indicated at this time. Use humidifier, stay hydrated. Return if fever develops or shortness of breath worsens.",
  },
  {
    id: "RX-2024-007",
    date: "2024-11-10",
    patient: {
      id: "P002",
      name: "Emily Johnson",
      age: 32,
      gender: "Female",
    },
    doctor: {
      name: mockDoctor.name,
      registrationNumber: mockDoctor.registrationNumber,
      hospital: mockDoctor.hospital,
      signature: mockDoctor.digitalSignature,
    },
    diagnosis: "Hypothyroidism - routine management",
    symptoms: "No new symptoms, stable on current medication",
    medications: [
      {
        medicineName: "Levothyroxine",
        dosage: "75mcg",
        frequency: "Once daily on empty stomach",
        duration: "90 days",
        instructions: "Take 30-60 minutes before breakfast",
      },
    ],
    labTests: "TSH, Free T4 in 6 weeks",
    followUpDate: "2025-02-10",
    additionalNotes: "Thyroid function stable. Continue calcium and iron supplements at least 4 hours apart from Levothyroxine.",
  },
  {
    id: "RX-2024-008",
    date: "2024-11-05",
    patient: {
      id: "P003",
      name: "Michael Chen",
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
    symptoms: "Increased heartburn, regurgitation after meals, worse when lying down",
    medications: [
      {
        medicineName: "Omeprazole",
        dosage: "40mg",
        frequency: "Twice daily",
        duration: "14 days, then reduce to 20mg once daily",
        instructions: "Take 30 minutes before breakfast and dinner",
      },
    ],
    labTests: "Consider H. pylori testing if symptoms persist",
    followUpDate: "2024-12-05",
    additionalNotes: "Dietary modifications: avoid late-night eating, reduce caffeine, elevate head of bed. Weight loss will help. If no improvement, consider GI referral for endoscopy.",
  },
];

// QR code mapping
const qrCodeMapping: Record<string, string> = {
  "QR-P001-THRYVE": "P001",
  "QR-P002-THRYVE": "P002",
  "QR-P003-THRYVE": "P003",
  "QR-P004-THRYVE": "P004",
  "QR-P005-THRYVE": "P005",
};

export interface IStorage {
  // User methods (legacy)
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Patient methods
  getPatientById(id: string): Promise<Patient | undefined>;
  getPatientByQrCode(qrCode: string): Promise<Patient | undefined>;
  searchPatients(query: string): Promise<Patient[]>;
  getDemoPatients(): Promise<Array<{ id: string; name: string; age: number; gender: string }>>;
  
  // Prescription methods
  getPrescriptions(search?: string, filter?: 'all' | 'today' | 'week' | 'month'): Promise<Prescription[]>;
  getPrescriptionById(id: string): Promise<Prescription | undefined>;
  createPrescription(data: any): Promise<Prescription>;
  
  // Doctor methods
  getDoctor(): Promise<DoctorInfo>;
  updateDoctor(data: Partial<DoctorInfo>): Promise<DoctorInfo>;
  
  // AI methods
  processVoiceTranscript(transcript: string): Promise<any>;
  generateHealthSummary(patient: Patient): Promise<string>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private patients: Map<string, Patient>;
  private prescriptions: Map<string, Prescription>;
  private doctor: DoctorInfo;

  constructor() {
    this.users = new Map();
    this.patients = new Map();
    this.prescriptions = new Map();
    this.doctor = { ...mockDoctor };
    
    // Initialize patients
    mockPatients.forEach(p => this.patients.set(p.id, p));
    
    // Initialize prescriptions
    mockPrescriptions.forEach(p => this.prescriptions.set(p.id, p));
  }

  // User methods (legacy)
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Patient methods
  async getPatientById(id: string): Promise<Patient | undefined> {
    return this.patients.get(id);
  }

  async getPatientByQrCode(qrCode: string): Promise<Patient | undefined> {
    const patientId = qrCodeMapping[qrCode];
    if (!patientId) return undefined;
    return this.patients.get(patientId);
  }

  async searchPatients(query: string): Promise<Patient[]> {
    if (!query) {
      return Array.from(this.patients.values());
    }
    const lowerQuery = query.toLowerCase();
    return Array.from(this.patients.values()).filter(p =>
      p.name.toLowerCase().includes(lowerQuery) ||
      p.id.toLowerCase().includes(lowerQuery)
    );
  }

  async getDemoPatients(): Promise<Array<{ id: string; name: string; age: number; gender: string }>> {
    return Array.from(this.patients.values()).map(p => ({
      id: p.id,
      name: p.name,
      age: p.age,
      gender: p.gender,
    }));
  }

  // Prescription methods
  async getPrescriptions(search?: string, filter?: 'all' | 'today' | 'week' | 'month'): Promise<Prescription[]> {
    let prescriptions = Array.from(this.prescriptions.values());
    
    // Apply date filter
    if (filter && filter !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      
      switch (filter) {
        case 'today':
          filterDate.setHours(0, 0, 0, 0);
          break;
        case 'week':
          filterDate.setDate(now.getDate() - 7);
          break;
        case 'month':
          filterDate.setMonth(now.getMonth() - 1);
          break;
      }
      
      prescriptions = prescriptions.filter(p => new Date(p.date) >= filterDate);
    }
    
    // Apply search filter
    if (search) {
      const lowerSearch = search.toLowerCase();
      prescriptions = prescriptions.filter(p =>
        p.patient.name.toLowerCase().includes(lowerSearch) ||
        p.diagnosis.toLowerCase().includes(lowerSearch) ||
        p.id.toLowerCase().includes(lowerSearch)
      );
    }
    
    // Sort by date, newest first
    prescriptions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return prescriptions;
  }

  async getPrescriptionById(id: string): Promise<Prescription | undefined> {
    return this.prescriptions.get(id);
  }

  async createPrescription(data: any): Promise<Prescription> {
    const id = `RX-${new Date().getFullYear()}-${String(this.prescriptions.size + 1).padStart(3, '0')}`;
    
    const prescription: Prescription = {
      id,
      date: new Date().toISOString().split('T')[0],
      patient: {
        id: data.patientId,
        name: data.patientName,
        age: data.patientAge,
        gender: data.patientGender,
      },
      doctor: {
        name: this.doctor.name,
        registrationNumber: this.doctor.registrationNumber,
        hospital: this.doctor.hospital,
        signature: this.doctor.digitalSignature,
      },
      diagnosis: data.diagnosis,
      symptoms: data.symptoms || "",
      medications: data.medications,
      labTests: data.labTests || "",
      followUpDate: data.followUpDate || "",
      additionalNotes: data.additionalNotes || "",
    };
    
    this.prescriptions.set(id, prescription);
    return prescription;
  }

  // Doctor methods
  async getDoctor(): Promise<DoctorInfo> {
    return { ...this.doctor };
  }

  async updateDoctor(data: Partial<DoctorInfo>): Promise<DoctorInfo> {
    this.doctor = { ...this.doctor, ...data };
    return { ...this.doctor };
  }

  // AI methods
  async processVoiceTranscript(transcript: string): Promise<any> {
    try {
      const response = await genAI.models.generateContent({
        model: "gemini-2.0-flash-001",
        contents: [{
          role: "user",
          parts: [{
            text: `You are a medical AI assistant helping a doctor create a prescription from voice input.

Parse the following voice transcript and extract medical prescription information:

Transcript: "${transcript}"

Return a JSON object with the following structure:
{
  "diagnosis": "extracted diagnosis or chief complaint",
  "symptoms": "extracted symptoms",
  "medications": [
    {
      "medicineName": "medicine name",
      "dosage": "dosage amount (e.g., 500mg)",
      "frequency": "how often (e.g., twice daily)",
      "duration": "how long (e.g., 7 days)",
      "instructions": "special instructions if any"
    }
  ],
  "labTests": "any recommended tests",
  "followUpDate": "YYYY-MM-DD format if mentioned, empty otherwise",
  "additionalNotes": "any additional notes or instructions"
}

Parse the information carefully and provide appropriate medical terminology. If information is not explicitly mentioned, make reasonable assumptions based on the diagnosis. Return only valid JSON, no markdown.`
          }]
        }],
      });

      const text = response.text || "";
      // Clean up the response - remove markdown code blocks if present
      const cleanedText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      
      try {
        const parsed = JSON.parse(cleanedText);
        return {
          ...parsed,
          transcript,
        };
      } catch (parseError) {
        // Fallback if JSON parsing fails
        return {
          diagnosis: "",
          symptoms: "",
          medications: [],
          labTests: "",
          followUpDate: "",
          additionalNotes: transcript,
          transcript,
        };
      }
    } catch (error) {
      console.error("Error processing voice transcript:", error);
      throw error;
    }
  }

  async generateHealthSummary(patient: Patient): Promise<string> {
    try {
      const patientData = JSON.stringify({
        name: patient.name,
        age: patient.age,
        gender: patient.gender,
        vitalSigns: patient.vitalSigns,
        medications: patient.medications,
        conditions: patient.conditions,
        allergies: patient.allergies,
        labResults: patient.labResults.slice(0, 5),
        wearablesData: {
          recentActivity: patient.wearablesData.dailyActivity.slice(0, 3),
          recentSleep: patient.wearablesData.sleepPatterns.slice(0, 3),
          recentHeartRate: patient.wearablesData.heartRateMonitoring.slice(0, 3),
        },
      });

      const response = await genAI.models.generateContent({
        model: "gemini-2.0-flash-001",
        contents: [{
          role: "user",
          parts: [{
            text: `You are a medical AI assistant. Generate a comprehensive health summary for the following patient data:

${patientData}

Create a well-structured health summary with the following sections:
1. Overall Health Status (brief assessment)
2. Key Health Metrics Analysis
3. Medication Review
4. Activity and Lifestyle Assessment
5. Recommendations and Action Items

Use markdown formatting with **bold** for headers and bullet points. Be specific and reference actual values from the data. Keep the summary professional and actionable for a physician.`
          }]
        }],
      });

      return response.text || patient.aiHealthSummary;
    } catch (error) {
      console.error("Error generating health summary:", error);
      return patient.aiHealthSummary;
    }
  }
}

export const storage = new MemStorage();
