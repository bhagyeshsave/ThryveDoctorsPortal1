import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ============ BASE USER TABLE (for auth) ============
export const users = pgTable("users", {
  id: text("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({ id: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// ============ TYPE DEFINITIONS FOR MEDICAL APP ============
// These are TypeScript interfaces for in-memory storage (MemStorage)
// No database tables needed as per guidelines for prototyping

export type TabType = "patient-access" | "prescriptions" | "profile";

// Vital Signs
export interface VitalSigns {
  bloodPressure: string;
  heartRate: number;
  temperature: number;
  respiratoryRate: number;
  oxygenSaturation: number;
  weight?: number;
  height?: number;
  bmi: number;
  measurementDate: string;
}

// Medication
export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  prescribingDoctor: string;
  endDate?: string;
}

// Allergy
export interface Allergy {
  id: string;
  name: string;
  severity: "Mild" | "Moderate" | "Severe";
  reaction: string;
}

// Medical Condition
export interface Condition {
  id: string;
  name: string;
  diagnosedDate: string;
  status: "Active" | "Managed" | "Resolved";
  notes?: string;
}

// Lab Result
export interface LabResult {
  id: string;
  testName: string;
  result: string;
  normalRange: string;
  date: string;
  status: "Normal" | "High" | "Low";
}

// Immunization
export interface Immunization {
  id: string;
  name: string;
  date: string;
  dueDate?: string;
  provider?: string;
}

// Emergency Contact
export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

// Wearables Data Types
export interface DailyActivity {
  date: string;
  steps: number;
  caloriesBurned: number;
  activeMinutes: number;
}

export interface SleepPattern {
  date: string;
  duration: number;
  quality: "Poor" | "Fair" | "Good" | "Excellent";
  deepSleep: number;
  remSleep: number;
}

export interface HeartRateMonitoring {
  date: string;
  restingRate: number;
  averageRate: number;
  maxRate: number;
}

export interface WearablesData {
  dailyActivity: DailyActivity[];
  sleepPatterns: SleepPattern[];
  heartRateMonitoring: HeartRateMonitoring[];
}

// Patient
export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  dateOfBirth?: string;
  contactNumber?: string;
  photo?: string;
  lastVisit?: string;
  vitalSigns: VitalSigns;
  medications: Medication[];
  allergies: Allergy[];
  conditions: Condition[];
  labResults: LabResult[];
  immunizations: Immunization[];
  emergencyContact: EmergencyContact;
  wearablesData: WearablesData;
  aiHealthSummary: string;
}

// Prescription Medication (for prescriptions)
export interface PrescriptionMedication {
  medicineName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

// Prescription Patient Info (simplified for prescriptions)
export interface PrescriptionPatient {
  id: string;
  name: string;
  age: number;
  gender: string;
}

// Prescription Doctor Info
export interface PrescriptionDoctor {
  name: string;
  registrationNumber: string;
  hospital: string;
  signature: string;
}

// Prescription
export interface Prescription {
  id: string;
  date: string;
  patient: PrescriptionPatient;
  doctor: PrescriptionDoctor;
  diagnosis: string;
  symptoms?: string;
  medications: PrescriptionMedication[];
  labTests?: string;
  followUpDate?: string;
  additionalNotes?: string;
}

// Doctor Profile
export interface DoctorInfo {
  id: string;
  name: string;
  specialization: string;
  registrationNumber: string;
  hospital: string;
  contactNumber: string;
  email: string;
  qualifications: string[];
  yearsOfExperience: number;
  photo?: string;
  digitalSignature: string;
}

// Voice Input Result from AI
export interface VoiceInputResult {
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
  transcript: string;
}

// Zod schemas for API validation
export const prescriptionMedicationSchema = z.object({
  medicineName: z.string().min(1),
  dosage: z.string().min(1),
  frequency: z.string().min(1),
  duration: z.string().min(1),
  instructions: z.string().optional(),
});

export const createPrescriptionSchema = z.object({
  patientId: z.string().min(1),
  patientName: z.string().min(1),
  patientAge: z.number().positive(),
  patientGender: z.string().min(1),
  diagnosis: z.string().min(1),
  symptoms: z.string().optional(),
  medications: z.array(prescriptionMedicationSchema).min(1),
  labTests: z.string().optional(),
  followUpDate: z.string().optional(),
  additionalNotes: z.string().optional(),
});

export type CreatePrescriptionInput = z.infer<typeof createPrescriptionSchema>;

export const updateDoctorSchema = z.object({
  name: z.string().optional(),
  specialization: z.string().optional(),
  registrationNumber: z.string().optional(),
  hospital: z.string().optional(),
  contactNumber: z.string().optional(),
  email: z.string().email().optional(),
  qualifications: z.array(z.string()).optional(),
  yearsOfExperience: z.number().optional(),
  digitalSignature: z.string().optional(),
});

export type UpdateDoctorInput = z.infer<typeof updateDoctorSchema>;
