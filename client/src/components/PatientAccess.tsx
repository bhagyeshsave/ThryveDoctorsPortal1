import { useState } from "react";
import { QrCode, Link2, Camera, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockPatients, getPatientByQRCode } from "@/lib/mockData";
import type { Patient } from "@shared/schema";

interface PatientAccessProps {
  onPatientLoaded: (patient: Patient) => void;
}

export function PatientAccess({ onPatientLoaded }: PatientAccessProps) {
  const [mode, setMode] = useState<"select" | "qr" | "link">("select");
  const [linkInput, setLinkInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleQRScan = () => {
    setMode("qr");
    setIsScanning(true);
    setError(null);
    
    // Simulate QR scanning delay
    setTimeout(() => {
      setIsScanning(false);
      // Simulate successful scan with first patient
      const patient = mockPatients[0];
      onPatientLoaded(patient);
    }, 2500);
  };

  const handleLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    // Simulate link validation and patient lookup
    setTimeout(() => {
      setIsLoading(false);
      
      // Check if link contains a valid patient ID
      const patientIdMatch = linkInput.match(/PAT\d{3}/i);
      if (patientIdMatch) {
        const patient = mockPatients.find(p => p.id.toLowerCase() === patientIdMatch[0].toLowerCase());
        if (patient) {
          onPatientLoaded(patient);
          return;
        }
      }
      
      // Check for QR code format
      if (linkInput.startsWith("THRYVE:")) {
        const patient = getPatientByQRCode(linkInput);
        if (patient) {
          onPatientLoaded(patient);
          return;
        }
      }
      
      // If nothing matched, show error
      setError("Invalid patient link. Please check the link and try again.");
    }, 1500);
  };

  const handleDemoPatient = (patient: Patient) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onPatientLoaded(patient);
    }, 500);
  };

  if (mode === "qr") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Camera className="w-6 h-6 text-primary" />
              QR Scanner
            </CardTitle>
            <CardDescription>
              Position the patient's QR code within the frame
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Simulated QR Scanner */}
            <div className="relative aspect-square bg-muted rounded-lg overflow-hidden mb-6">
              <div className="absolute inset-4 border-2 border-primary rounded-lg">
                {/* Scanning animation */}
                {isScanning && (
                  <>
                    <div className="absolute inset-0 bg-primary/5" />
                    <div className="absolute left-0 right-0 h-0.5 bg-primary animate-scan-line" />
                  </>
                )}
              </div>
              
              {/* Corner markers */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-4 border-t-4 border-primary rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-4 border-t-4 border-primary rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-4 border-b-4 border-primary rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-4 border-b-4 border-primary rounded-br-lg" />
              
              {/* Camera simulation */}
              <div className="absolute inset-0 flex items-center justify-center">
                {isScanning ? (
                  <div className="text-center">
                    <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Scanning...</p>
                  </div>
                ) : (
                  <QrCode className="w-24 h-24 text-muted-foreground/30" />
                )}
              </div>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={() => setMode("select")}
                data-testid="button-back-to-select"
              >
                Back
              </Button>
              <Button 
                className="flex-1"
                onClick={handleQRScan}
                disabled={isScanning}
                data-testid="button-scan-qr"
              >
                {isScanning ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Camera className="w-4 h-4 mr-2" />
                    Scan QR Code
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (mode === "link") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <Link2 className="w-6 h-6 text-primary" />
              Enter Patient Link
            </CardTitle>
            <CardDescription>
              Paste the patient's Thryve portal link or patient ID
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLinkSubmit} className="space-y-4">
              <div className="space-y-2">
                <Input
                  type="text"
                  placeholder="Enter patient link or ID (e.g., PAT001)"
                  value={linkInput}
                  onChange={(e) => {
                    setLinkInput(e.target.value);
                    setError(null);
                  }}
                  className="w-full"
                  data-testid="input-patient-link"
                />
                {error && (
                  <div className="flex items-center gap-2 text-destructive text-sm">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                  </div>
                )}
              </div>
              
              <div className="flex gap-3">
                <Button 
                  type="button"
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setMode("select")}
                  data-testid="button-back-from-link"
                >
                  Back
                </Button>
                <Button 
                  type="submit"
                  className="flex-1"
                  disabled={!linkInput.trim() || isLoading}
                  data-testid="button-submit-link"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    "Access Patient Data"
                  )}
                </Button>
              </div>
            </form>

            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground text-center mb-3">
                Demo: Try entering "PAT001", "PAT002", etc.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Patient Access</h1>
        <p className="text-muted-foreground">
          Scan a QR code or enter a patient link to access their health records
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* QR Scanner Option */}
        <Card 
          className="hover-elevate cursor-pointer transition-all duration-200"
          onClick={() => setMode("qr")}
          data-testid="card-qr-scanner"
        >
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center mx-auto mb-4">
              <QrCode className="w-10 h-10 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Scan QR Code</h3>
            <p className="text-muted-foreground text-sm">
              Use your camera to scan the patient's Thryve QR code
            </p>
          </CardContent>
        </Card>

        {/* Link Input Option */}
        <Card 
          className="hover-elevate cursor-pointer transition-all duration-200"
          onClick={() => setMode("link")}
          data-testid="card-link-input"
        >
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/80 to-primary/60 flex items-center justify-center mx-auto mb-4">
              <Link2 className="w-10 h-10 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Enter Patient Link</h3>
            <p className="text-muted-foreground text-sm">
              Manually enter the patient's portal link or ID
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Demo Patients Section */}
      <div className="mt-12">
        <h2 className="text-lg font-semibold mb-4 text-center text-muted-foreground">
          Demo Patients
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockPatients.slice(0, 5).map((patient) => (
            <Card 
              key={patient.id}
              className="hover-elevate cursor-pointer transition-all duration-200"
              onClick={() => handleDemoPatient(patient)}
              data-testid={`card-demo-patient-${patient.id}`}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary font-semibold">
                    {patient.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{patient.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {patient.age} years • {patient.gender} • {patient.bloodGroup}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
