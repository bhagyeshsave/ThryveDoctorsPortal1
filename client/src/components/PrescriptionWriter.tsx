import { useState, useEffect } from "react";
import { 
  Mic, 
  Plus, 
  Trash2, 
  Sparkles, 
  X, 
  Calendar,
  FileText,
  Check,
  ArrowLeft,
  User,
  Building2,
  Phone,
  ChevronDown,
  ChevronUp,
  Printer,
  Download,
  Pen
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { VoiceInput } from "./VoiceInput";
import { SignatureCapture } from "./SignatureCapture";
import { mockDoctor } from "@/lib/mockData";
import type { Patient, PrescriptionMedication } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { printPrescription, downloadPrescriptionPDF } from "@/lib/pdfGenerator";

interface PrescriptionWriterProps {
  patient?: Patient | null;
  onBack: () => void;
  onSuccess: () => void;
}

interface MedicationForm {
  id: string;
  medicineName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  isAiGenerated?: boolean;
}

export function PrescriptionWriter({ patient, onBack, onSuccess }: PrescriptionWriterProps) {
  const { toast } = useToast();
  const [isVoiceInputOpen, setIsVoiceInputOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [showSignatureCapture, setShowSignatureCapture] = useState(false);
  const [digitalSignature, setDigitalSignature] = useState<{
    signatureImage: string;
    signatureHash: string;
    timestamp: string;
    signerName: string;
  } | null>(null);
  
  // Form state
  const [patientName, setPatientName] = useState(patient?.name || "");
  const [patientAge, setPatientAge] = useState(patient?.age.toString() || "");
  const [patientGender, setPatientGender] = useState(patient?.gender || "");
  const [patientId, setPatientId] = useState(patient?.id || "");
  const [diagnosis, setDiagnosis] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [medications, setMedications] = useState<MedicationForm[]>([
    { id: "1", medicineName: "", dosage: "", frequency: "", duration: "", instructions: "" }
  ]);
  const [labTests, setLabTests] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  
  // AI-generated flags
  const [aiFlags, setAiFlags] = useState({
    diagnosis: false,
    symptoms: false,
    medications: false,
    labTests: false,
    followUpDate: false,
    additionalNotes: false,
  });

  useEffect(() => {
    if (patient) {
      setPatientName(patient.name);
      setPatientAge(patient.age.toString());
      setPatientGender(patient.gender);
      setPatientId(patient.id);
    }
  }, [patient]);

  const addMedication = () => {
    setMedications([
      ...medications,
      { id: Date.now().toString(), medicineName: "", dosage: "", frequency: "", duration: "", instructions: "" }
    ]);
  };

  const removeMedication = (id: string) => {
    if (medications.length > 1) {
      setMedications(medications.filter(m => m.id !== id));
    }
  };

  const updateMedication = (id: string, field: keyof MedicationForm, value: string) => {
    setMedications(medications.map(m => 
      m.id === id ? { ...m, [field]: value } : m
    ));
  };

  const handleVoiceResult = (result: {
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
  }) => {
    // Update form with AI-generated values
    if (result.diagnosis) {
      setDiagnosis(result.diagnosis);
      setAiFlags(prev => ({ ...prev, diagnosis: true }));
    }
    if (result.symptoms) {
      setSymptoms(result.symptoms);
      setAiFlags(prev => ({ ...prev, symptoms: true }));
    }
    if (result.medications.length > 0) {
      setMedications(result.medications.map((m, i) => ({
        id: `ai-${i}`,
        ...m,
        isAiGenerated: true,
      })));
      setAiFlags(prev => ({ ...prev, medications: true }));
    }
    if (result.labTests) {
      setLabTests(result.labTests);
      setAiFlags(prev => ({ ...prev, labTests: true }));
    }
    if (result.followUpDate) {
      setFollowUpDate(result.followUpDate);
      setAiFlags(prev => ({ ...prev, followUpDate: true }));
    }
    if (result.additionalNotes) {
      setAdditionalNotes(result.additionalNotes);
      setAiFlags(prev => ({ ...prev, additionalNotes: true }));
    }
    if (result.transcript) {
      setTranscript(result.transcript);
      setShowTranscript(true);
    }

    toast({
      title: "Voice input processed",
      description: "AI has populated the prescription fields. Review and edit as needed.",
    });
  };

  const dismissAiFlag = (field: keyof typeof aiFlags) => {
    setAiFlags(prev => ({ ...prev, [field]: false }));
  };

  const isFormValid = () => {
    return (
      patientName.trim() &&
      patientAge.trim() &&
      patientGender.trim() &&
      patientId.trim() &&
      diagnosis.trim() &&
      medications.some(m => m.medicineName.trim() && m.dosage.trim() && m.frequency.trim() && m.duration.trim())
    );
  };

  const handleGeneratePrescription = () => {
    if (!isFormValid()) {
      toast({
        title: "Incomplete form",
        description: "Please fill in all required fields including at least one medication.",
        variant: "destructive",
      });
      return;
    }
    setShowPreview(true);
  };

  const handleConfirmUpload = () => {
    setShowPreview(false);
    setShowSuccess(true);
    
    setTimeout(() => {
      setShowSuccess(false);
      onSuccess();
    }, 2000);
  };

  const getPrescriptionData = () => ({
    patientName,
    patientAge,
    patientGender,
    patientId,
    diagnosis,
    symptoms,
    medications: medications.filter(m => m.medicineName),
    labTests,
    followUpDate,
    additionalNotes,
    doctor: mockDoctor,
  });

  const handlePrint = () => {
    printPrescription(getPrescriptionData());
    toast({
      title: "Print dialog opened",
      description: "Use your browser's print dialog to print or save as PDF.",
    });
  };

  const handleDownloadPDF = () => {
    downloadPrescriptionPDF(getPrescriptionData());
    toast({
      title: "PDF export started",
      description: "Choose 'Save as PDF' in the print dialog to download.",
    });
  };

  const handleSignatureComplete = (signatureData: {
    signatureImage: string;
    signatureHash: string;
    timestamp: string;
    signerName: string;
  }) => {
    setDigitalSignature(signatureData);
    toast({
      title: "Signature captured",
      description: "Your digital signature has been securely recorded.",
    });
  };

  const AiFieldWrapper = ({ 
    children, 
    isAi, 
    field 
  }: { 
    children: React.ReactNode; 
    isAi: boolean; 
    field: keyof typeof aiFlags;
  }) => (
    <div className={`relative ${isAi ? "ring-2 ring-medical-ai/50 rounded-lg" : ""}`}>
      {isAi && (
        <div className="absolute -top-3 right-2 z-10">
          <Badge 
            className="text-xs bg-medical-ai text-white cursor-pointer"
            onClick={() => dismissAiFlag(field)}
          >
            <Sparkles className="w-3 h-3 mr-1" />
            AI Generated
            <X className="w-3 h-3 ml-1" />
          </Badge>
        </div>
      )}
      {children}
    </div>
  );

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" size="icon" onClick={onBack} data-testid="button-back-from-writer">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Write Prescription</h1>
          <p className="text-muted-foreground mt-1">Create a new prescription for your patient</p>
        </div>
        <Button 
          onClick={() => setIsVoiceInputOpen(true)}
          className="bg-gradient-to-r from-medical-ai to-primary text-white"
          data-testid="button-voice-input"
        >
          <Mic className="w-4 h-4 mr-2" />
          Voice Input
        </Button>
      </div>

      {/* Transcript Section */}
      {transcript && (
        <Collapsible open={showTranscript} onOpenChange={setShowTranscript} className="mb-6">
          <Card className="border-medical-ai/30">
            <CollapsibleTrigger className="w-full">
              <CardHeader className="py-3">
                <CardTitle className="flex items-center gap-2 text-base cursor-pointer">
                  <Sparkles className="w-4 h-4 text-medical-ai" />
                  Voice Transcript
                  {showTranscript ? (
                    <ChevronUp className="w-4 h-4 ml-auto text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-4 h-4 ml-auto text-muted-foreground" />
                  )}
                </CardTitle>
              </CardHeader>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground">{transcript}</p>
              </CardContent>
            </CollapsibleContent>
          </Card>
        </Collapsible>
      )}

      <div className="space-y-6">
        {/* Doctor Information */}
        <Card>
          <CardHeader className="py-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="w-5 h-5 text-primary" />
              Doctor Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-4 p-4 rounded-lg bg-muted/50">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground font-semibold">
                {mockDoctor.name.split(" ").slice(1).map(n => n[0]).join("")}
              </div>
              <div className="flex-1">
                <h5 className="font-semibold">{mockDoctor.name}</h5>
                <p className="text-sm text-muted-foreground">{mockDoctor.specialization}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Building2 className="w-4 h-4" />
                    {mockDoctor.hospital}
                  </span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-4 h-4" />
                    {mockDoctor.contactNumber}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Reg: {mockDoctor.registrationNumber}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Patient Information */}
        <Card>
          <CardHeader className="py-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="w-5 h-5 text-primary" />
              Patient Information
              {patient && (
                <Badge variant="outline" className="ml-auto text-xs">
                  Auto-filled from dashboard
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="patientName">Patient Name *</Label>
                <Input
                  id="patientName"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter patient name"
                  data-testid="input-patient-name"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="patientAge">Age *</Label>
                  <Input
                    id="patientAge"
                    type="number"
                    value={patientAge}
                    onChange={(e) => setPatientAge(e.target.value)}
                    placeholder="Age"
                    data-testid="input-patient-age"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="patientGender">Gender *</Label>
                  <Input
                    id="patientGender"
                    value={patientGender}
                    onChange={(e) => setPatientGender(e.target.value)}
                    placeholder="Gender"
                    data-testid="input-patient-gender"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="patientId">Patient ID *</Label>
                <Input
                  id="patientId"
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                  placeholder="Enter patient ID"
                  data-testid="input-patient-id"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Clinical Information */}
        <Card>
          <CardHeader className="py-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <FileText className="w-5 h-5 text-primary" />
              Clinical Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <AiFieldWrapper isAi={aiFlags.diagnosis} field="diagnosis">
              <div className="space-y-2">
                <Label htmlFor="diagnosis">Diagnosis *</Label>
                <Input
                  id="diagnosis"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="Enter diagnosis"
                  className={aiFlags.diagnosis ? "bg-medical-ai/5 border-medical-ai/30" : ""}
                  data-testid="input-diagnosis"
                />
              </div>
            </AiFieldWrapper>
            
            <AiFieldWrapper isAi={aiFlags.symptoms} field="symptoms">
              <div className="space-y-2">
                <Label htmlFor="symptoms">Symptoms</Label>
                <Textarea
                  id="symptoms"
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Describe symptoms"
                  className={aiFlags.symptoms ? "bg-medical-ai/5 border-medical-ai/30" : ""}
                  data-testid="input-symptoms"
                />
              </div>
            </AiFieldWrapper>
          </CardContent>
        </Card>

        {/* Medications */}
        <Card>
          <CardHeader className="py-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <span className="text-2xl text-primary font-serif">℞</span>
              Medications
              {aiFlags.medications && (
                <Badge 
                  className="text-xs bg-medical-ai text-white cursor-pointer ml-2"
                  onClick={() => dismissAiFlag("medications")}
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  AI Generated
                  <X className="w-3 h-3 ml-1" />
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {medications.map((med, index) => (
              <div 
                key={med.id} 
                className={`p-4 rounded-lg border ${med.isAiGenerated ? "border-medical-ai/30 bg-medical-ai/5" : "border-border"}`}
                data-testid={`medication-form-${index}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-medium">Medication {index + 1}</h4>
                  {medications.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeMedication(med.id)}
                      data-testid={`button-remove-medication-${index}`}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  )}
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Medicine Name *</Label>
                    <Input
                      value={med.medicineName}
                      onChange={(e) => updateMedication(med.id, "medicineName", e.target.value)}
                      placeholder="Medicine name"
                      data-testid={`input-medicine-name-${index}`}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Dosage *</Label>
                    <Input
                      value={med.dosage}
                      onChange={(e) => updateMedication(med.id, "dosage", e.target.value)}
                      placeholder="e.g., 500mg"
                      data-testid={`input-dosage-${index}`}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Frequency *</Label>
                    <Input
                      value={med.frequency}
                      onChange={(e) => updateMedication(med.id, "frequency", e.target.value)}
                      placeholder="e.g., Twice daily"
                      data-testid={`input-frequency-${index}`}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Duration *</Label>
                    <Input
                      value={med.duration}
                      onChange={(e) => updateMedication(med.id, "duration", e.target.value)}
                      placeholder="e.g., 7 days"
                      data-testid={`input-duration-${index}`}
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <Label>Special Instructions</Label>
                    <Input
                      value={med.instructions}
                      onChange={(e) => updateMedication(med.id, "instructions", e.target.value)}
                      placeholder="e.g., Take with food"
                      data-testid={`input-instructions-${index}`}
                    />
                  </div>
                </div>
              </div>
            ))}
            
            <Button 
              variant="outline" 
              onClick={addMedication}
              className="w-full"
              data-testid="button-add-medication"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Medication
            </Button>
          </CardContent>
        </Card>

        {/* Additional Information */}
        <Card>
          <CardHeader className="py-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Calendar className="w-5 h-5 text-primary" />
              Additional Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <AiFieldWrapper isAi={aiFlags.labTests} field="labTests">
              <div className="space-y-2">
                <Label htmlFor="labTests">Lab Tests Recommended</Label>
                <Input
                  id="labTests"
                  value={labTests}
                  onChange={(e) => setLabTests(e.target.value)}
                  placeholder="e.g., CBC, Lipid panel"
                  className={aiFlags.labTests ? "bg-medical-ai/5 border-medical-ai/30" : ""}
                  data-testid="input-lab-tests"
                />
              </div>
            </AiFieldWrapper>
            
            <AiFieldWrapper isAi={aiFlags.followUpDate} field="followUpDate">
              <div className="space-y-2">
                <Label htmlFor="followUpDate">Follow-up Date</Label>
                <Input
                  id="followUpDate"
                  type="date"
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                  className={aiFlags.followUpDate ? "bg-medical-ai/5 border-medical-ai/30" : ""}
                  data-testid="input-follow-up-date"
                />
              </div>
            </AiFieldWrapper>
            
            <AiFieldWrapper isAi={aiFlags.additionalNotes} field="additionalNotes">
              <div className="space-y-2">
                <Label htmlFor="additionalNotes">Additional Notes</Label>
                <Textarea
                  id="additionalNotes"
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="Any additional instructions or notes"
                  className={aiFlags.additionalNotes ? "bg-medical-ai/5 border-medical-ai/30" : ""}
                  data-testid="input-additional-notes"
                />
              </div>
            </AiFieldWrapper>
          </CardContent>
        </Card>

        {/* Digital Signature */}
        <Card>
          <CardHeader className="py-4">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Pen className="w-5 h-5 text-primary" />
              Digital Signature
            </CardTitle>
          </CardHeader>
          <CardContent>
            {digitalSignature ? (
              <div className="space-y-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-start gap-4">
                    <img 
                      src={digitalSignature.signatureImage} 
                      alt="Digital Signature"
                      className="h-16 border border-border rounded bg-white"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{digitalSignature.signerName}</p>
                      <p className="text-xs text-muted-foreground">
                        Signed on: {new Date(digitalSignature.timestamp).toLocaleString()}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className="text-xs text-green-600 border-green-300">
                          <Check className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                        <span className="text-xs text-muted-foreground font-mono">
                          Hash: {digitalSignature.signatureHash.substring(0, 12)}...
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setShowSignatureCapture(true)}
                  className="w-full"
                  data-testid="button-change-signature"
                >
                  <Pen className="w-4 h-4 mr-2" />
                  Change Signature
                </Button>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Pen className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-4">
                  Add your digital signature for secure prescription authorization
                </p>
                <Button 
                  variant="outline"
                  onClick={() => setShowSignatureCapture(true)}
                  data-testid="button-add-signature"
                >
                  <Pen className="w-4 h-4 mr-2" />
                  Add Digital Signature
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Generate Button */}
        <Button 
          size="lg" 
          onClick={handleGeneratePrescription}
          className="w-full"
          disabled={!isFormValid()}
          data-testid="button-generate-prescription"
        >
          <FileText className="w-4 h-4 mr-2" />
          Generate Prescription
        </Button>
      </div>

      {/* Voice Input Modal */}
      <VoiceInput
        isOpen={isVoiceInputOpen}
        onClose={() => setIsVoiceInputOpen(false)}
        onResult={handleVoiceResult}
      />

      {/* Signature Capture Modal */}
      <SignatureCapture
        isOpen={showSignatureCapture}
        onClose={() => setShowSignatureCapture(false)}
        onSignatureComplete={handleSignatureComplete}
        signerName={mockDoctor.name}
      />

      {/* Preview Modal */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-2xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>Prescription Preview</DialogTitle>
          </DialogHeader>
          
          <ScrollArea className="max-h-[60vh] pr-4">
            <div className="space-y-6 p-4 border border-border rounded-lg bg-card">
              {/* Hospital Header */}
              <div className="text-center border-b border-border pb-4">
                <h2 className="text-xl font-bold text-primary">{mockDoctor.hospital}</h2>
                <p className="text-sm text-muted-foreground">{mockDoctor.contactNumber}</p>
              </div>

              {/* Doctor Info */}
              <div className="flex justify-between text-sm">
                <div>
                  <p className="font-semibold">{mockDoctor.name}</p>
                  <p className="text-muted-foreground">{mockDoctor.specialization}</p>
                  <p className="text-muted-foreground">Reg: {mockDoctor.registrationNumber}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">Date</p>
                  <p className="text-muted-foreground">{new Date().toLocaleDateString()}</p>
                </div>
              </div>

              {/* Patient Info */}
              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <p><span className="font-medium">Patient:</span> {patientName}</p>
                  <p><span className="font-medium">ID:</span> {patientId}</p>
                  <p><span className="font-medium">Age:</span> {patientAge} years</p>
                  <p><span className="font-medium">Gender:</span> {patientGender}</p>
                </div>
              </div>

              {/* Diagnosis */}
              <div>
                <p className="font-semibold">Diagnosis:</p>
                <p>{diagnosis}</p>
              </div>

              {/* Rx Section */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-4xl text-primary font-serif">℞</span>
                </div>
                <table className="w-full text-sm border border-border">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-2 border-b">Medicine</th>
                      <th className="text-left p-2 border-b">Dosage</th>
                      <th className="text-left p-2 border-b">Frequency</th>
                      <th className="text-left p-2 border-b">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {medications.filter(m => m.medicineName).map((med, i) => (
                      <tr key={med.id}>
                        <td className="p-2 border-b">
                          {med.medicineName}
                          {med.instructions && (
                            <p className="text-xs text-muted-foreground">{med.instructions}</p>
                          )}
                        </td>
                        <td className="p-2 border-b">{med.dosage}</td>
                        <td className="p-2 border-b">{med.frequency}</td>
                        <td className="p-2 border-b">{med.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Lab Tests */}
              {labTests && (
                <div>
                  <p className="font-semibold">Lab Tests:</p>
                  <p className="text-muted-foreground">{labTests}</p>
                </div>
              )}

              {/* Follow-up */}
              {followUpDate && (
                <div>
                  <p className="font-semibold">Follow-up:</p>
                  <p className="text-muted-foreground">{new Date(followUpDate).toLocaleDateString()}</p>
                </div>
              )}

              {/* Notes */}
              {additionalNotes && (
                <div>
                  <p className="font-semibold">Notes:</p>
                  <p className="text-muted-foreground">{additionalNotes}</p>
                </div>
              )}

              {/* Signature */}
              <div className="pt-8 border-t border-border text-right">
                {digitalSignature ? (
                  <div className="flex flex-col items-end gap-2">
                    <img 
                      src={digitalSignature.signatureImage} 
                      alt="Digital Signature"
                      className="h-12 border-b border-primary"
                    />
                    <p className="text-sm text-muted-foreground">{digitalSignature.signerName}</p>
                    <p className="text-xs text-muted-foreground">
                      Signed: {new Date(digitalSignature.timestamp).toLocaleString()}
                    </p>
                    <Badge variant="outline" className="text-xs text-green-600 border-green-300">
                      <Check className="w-3 h-3 mr-1" />
                      Cryptographically Verified
                    </Badge>
                  </div>
                ) : (
                  <>
                    <p className="font-serif text-lg italic text-primary">{mockDoctor.digitalSignature}</p>
                    <p className="text-sm text-muted-foreground">{mockDoctor.name}</p>
                  </>
                )}
              </div>
            </div>
          </ScrollArea>

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <div className="flex gap-2 w-full sm:w-auto">
              <Button 
                variant="outline" 
                onClick={handlePrint}
                data-testid="button-print-prescription"
              >
                <Printer className="w-4 h-4 mr-2" />
                Print
              </Button>
              <Button 
                variant="outline" 
                onClick={handleDownloadPDF}
                data-testid="button-download-pdf"
              >
                <Download className="w-4 h-4 mr-2" />
                Save PDF
              </Button>
            </div>
            <div className="flex gap-2 w-full sm:w-auto sm:ml-auto">
              <Button variant="outline" onClick={() => setShowPreview(false)}>
                Edit
              </Button>
              <Button onClick={handleConfirmUpload} data-testid="button-confirm-upload">
                <Check className="w-4 h-4 mr-2" />
                Confirm & Upload
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Success Modal */}
      <Dialog open={showSuccess} onOpenChange={setShowSuccess}>
        <DialogContent className="max-w-sm text-center">
          <div className="py-8">
            <div className="w-16 h-16 rounded-full bg-medical-success/10 flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-medical-success" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Prescription Uploaded!</h3>
            <p className="text-muted-foreground">
              The prescription has been successfully uploaded to the patient's Thryve portal.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
