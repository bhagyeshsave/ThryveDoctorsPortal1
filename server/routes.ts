import type { Express, Request, Response } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(server: Server, app: Express): Promise<void> {
  // === PATIENT ROUTES ===
  
  // Get patient by ID
  app.get("/api/patients/:id", async (req: Request, res: Response) => {
    try {
      const patient = await storage.getPatientById(req.params.id);
      if (!patient) {
        return res.status(404).json({ error: "Patient not found" });
      }
      return res.json(patient);
    } catch (error) {
      console.error("Error fetching patient:", error);
      return res.status(500).json({ error: "Failed to fetch patient" });
    }
  });

  // Get patient by QR code
  app.get("/api/patients/qr/:qrCode", async (req: Request, res: Response) => {
    try {
      const patient = await storage.getPatientByQrCode(req.params.qrCode);
      if (!patient) {
        return res.status(404).json({ error: "Patient not found for this QR code" });
      }
      return res.json(patient);
    } catch (error) {
      console.error("Error fetching patient by QR:", error);
      return res.status(500).json({ error: "Failed to fetch patient" });
    }
  });

  // Search patients
  app.get("/api/patients", async (req: Request, res: Response) => {
    try {
      const { q } = req.query;
      const patients = await storage.searchPatients(q?.toString() || "");
      return res.json(patients);
    } catch (error) {
      console.error("Error searching patients:", error);
      return res.status(500).json({ error: "Failed to search patients" });
    }
  });

  // Get demo patients (limited info for selection)
  app.get("/api/patients/demo/list", async (req: Request, res: Response) => {
    try {
      const patients = await storage.getDemoPatients();
      return res.json(patients);
    } catch (error) {
      console.error("Error fetching demo patients:", error);
      return res.status(500).json({ error: "Failed to fetch demo patients" });
    }
  });

  // === PRESCRIPTION ROUTES ===
  
  // Get all prescriptions for current doctor
  app.get("/api/prescriptions", async (req: Request, res: Response) => {
    try {
      const { search, filter } = req.query;
      const prescriptions = await storage.getPrescriptions(
        search?.toString(),
        filter?.toString() as 'all' | 'today' | 'week' | 'month' | undefined
      );
      return res.json(prescriptions);
    } catch (error) {
      console.error("Error fetching prescriptions:", error);
      return res.status(500).json({ error: "Failed to fetch prescriptions" });
    }
  });

  // Get prescription by ID
  app.get("/api/prescriptions/:id", async (req: Request, res: Response) => {
    try {
      const prescription = await storage.getPrescriptionById(req.params.id);
      if (!prescription) {
        return res.status(404).json({ error: "Prescription not found" });
      }
      return res.json(prescription);
    } catch (error) {
      console.error("Error fetching prescription:", error);
      return res.status(500).json({ error: "Failed to fetch prescription" });
    }
  });

  // Create new prescription
  app.post("/api/prescriptions", async (req: Request, res: Response) => {
    try {
      const prescriptionSchema = z.object({
        patientId: z.string(),
        patientName: z.string(),
        patientAge: z.number(),
        patientGender: z.string(),
        diagnosis: z.string(),
        symptoms: z.string().optional(),
        medications: z.array(z.object({
          medicineName: z.string(),
          dosage: z.string(),
          frequency: z.string(),
          duration: z.string(),
          instructions: z.string().optional(),
        })),
        labTests: z.string().optional(),
        followUpDate: z.string().optional(),
        additionalNotes: z.string().optional(),
      });

      const validatedData = prescriptionSchema.parse(req.body);
      const prescription = await storage.createPrescription(validatedData);
      return res.status(201).json(prescription);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid prescription data", details: error.errors });
      }
      console.error("Error creating prescription:", error);
      return res.status(500).json({ error: "Failed to create prescription" });
    }
  });

  // === DOCTOR ROUTES ===
  
  // Get current doctor profile
  app.get("/api/doctor", async (_req: Request, res: Response) => {
    try {
      const doctor = await storage.getDoctor();
      return res.json(doctor);
    } catch (error) {
      console.error("Error fetching doctor:", error);
      return res.status(500).json({ error: "Failed to fetch doctor profile" });
    }
  });

  // Update doctor profile
  app.patch("/api/doctor", async (req: Request, res: Response) => {
    try {
      const updateSchema = z.object({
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

      const validatedData = updateSchema.parse(req.body);
      const doctor = await storage.updateDoctor(validatedData);
      return res.json(doctor);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid doctor data", details: error.errors });
      }
      console.error("Error updating doctor:", error);
      return res.status(500).json({ error: "Failed to update doctor profile" });
    }
  });

  // === VOICE INPUT / AI ROUTES ===
  
  // Process voice transcription with AI
  app.post("/api/ai/process-voice", async (req: Request, res: Response) => {
    try {
      const { transcript } = req.body;
      
      if (!transcript || typeof transcript !== 'string') {
        return res.status(400).json({ error: "Transcript is required" });
      }

      const result = await storage.processVoiceTranscript(transcript);
      return res.json(result);
    } catch (error) {
      console.error("Error processing voice:", error);
      return res.status(500).json({ error: "Failed to process voice input" });
    }
  });

  // Generate AI health summary for patient
  app.get("/api/ai/health-summary/:patientId", async (req: Request, res: Response) => {
    try {
      const patient = await storage.getPatientById(req.params.patientId);
      if (!patient) {
        return res.status(404).json({ error: "Patient not found" });
      }

      const summary = await storage.generateHealthSummary(patient);
      return res.json({ summary });
    } catch (error) {
      console.error("Error generating health summary:", error);
      return res.status(500).json({ error: "Failed to generate health summary" });
    }
  });
}
