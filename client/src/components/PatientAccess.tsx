import { useState, useEffect, useRef, useCallback } from "react";
import { QrCode, Link2, Camera, Loader2, AlertCircle, Upload, X, CameraOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockPatients, getPatientByQRCode } from "@/lib/mockData";
import type { Patient } from "@shared/schema";
import { Html5Qrcode, Html5QrcodeScannerState } from "html5-qrcode";

interface PatientAccessProps {
  onPatientLoaded: (patient: Patient) => void;
}

export function PatientAccess({ onPatientLoaded }: PatientAccessProps) {
  const [mode, setMode] = useState<"select" | "qr" | "link">("select");
  const [linkInput, setLinkInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scannerInitialized, setScannerInitialized] = useState(false);
  
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const scannerContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processQRCode = useCallback((decodedText: string) => {
    // Try to find patient by QR code data
    let patient: Patient | undefined;
    
    // Check for THRYVE format
    if (decodedText.startsWith("THRYVE:")) {
      patient = getPatientByQRCode(decodedText);
    }
    
    // Check for patient ID format
    if (!patient) {
      const patientIdMatch = decodedText.match(/PAT\d{3}/i);
      if (patientIdMatch) {
        patient = mockPatients.find(p => p.id.toLowerCase() === patientIdMatch[0].toLowerCase());
      }
    }
    
    // Check if it's just a raw patient ID
    if (!patient) {
      patient = mockPatients.find(p => p.id.toLowerCase() === decodedText.toLowerCase());
    }

    if (patient) {
      stopScanner();
      onPatientLoaded(patient);
    } else {
      setError(`Invalid QR code: ${decodedText}. Patient not found.`);
    }
  }, [onPatientLoaded]);

  const stopScanner = useCallback(async () => {
    if (scannerRef.current) {
      try {
        const state = scannerRef.current.getState();
        if (state === Html5QrcodeScannerState.SCANNING) {
          await scannerRef.current.stop();
        }
      } catch (err) {
        console.warn("Error stopping scanner:", err);
      }
    }
    setIsScanning(false);
    setScannerInitialized(false);
  }, []);

  const startScanner = useCallback(async () => {
    if (!scannerContainerRef.current) return;
    
    setCameraError(null);
    setError(null);
    setIsScanning(true);

    try {
      // Create scanner instance if it doesn't exist
      if (!scannerRef.current) {
        scannerRef.current = new Html5Qrcode("qr-reader");
      }

      // Check if already scanning
      const state = scannerRef.current.getState();
      if (state === Html5QrcodeScannerState.SCANNING) {
        return;
      }

      // Get available cameras
      const devices = await Html5Qrcode.getCameras();
      
      if (devices && devices.length > 0) {
        // Prefer back camera for mobile devices
        const backCamera = devices.find(d => 
          d.label.toLowerCase().includes("back") || 
          d.label.toLowerCase().includes("rear") ||
          d.label.toLowerCase().includes("environment")
        );
        
        const cameraId = backCamera ? backCamera.id : devices[0].id;
        
        await scannerRef.current.start(
          cameraId,
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1.0,
          },
          (decodedText) => {
            processQRCode(decodedText);
          },
          () => {
            // QR code not found - this fires continuously, ignore
          }
        );
        
        setScannerInitialized(true);
      } else {
        setCameraError("No cameras found on this device.");
        setIsScanning(false);
      }
    } catch (err: unknown) {
      console.error("Error starting QR scanner:", err);
      const errorMessage = err instanceof Error ? err.message : String(err);
      
      if (errorMessage.includes("Permission denied") || errorMessage.includes("NotAllowedError")) {
        setCameraError("Camera permission denied. Please allow camera access and try again.");
      } else if (errorMessage.includes("NotFoundError")) {
        setCameraError("No camera found on this device. Try uploading a QR code image instead.");
      } else {
        setCameraError(`Failed to start camera: ${errorMessage}`);
      }
      setIsScanning(false);
    }
  }, [processQRCode]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    setIsLoading(true);

    try {
      if (!scannerRef.current) {
        scannerRef.current = new Html5Qrcode("qr-reader-file");
      }

      const result = await scannerRef.current.scanFile(file, true);
      processQRCode(result);
    } catch (err) {
      console.error("Error scanning QR from file:", err);
      setError("Could not read QR code from image. Please ensure the image contains a valid QR code.");
    } finally {
      setIsLoading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  // Cleanup on unmount or mode change
  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        stopScanner();
      }
    };
  }, [stopScanner]);

  // Start scanner when entering QR mode
  useEffect(() => {
    if (mode === "qr" && !scannerInitialized && !isScanning) {
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        startScanner();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [mode, scannerInitialized, isScanning, startScanner]);

  const handleBackFromQR = async () => {
    await stopScanner();
    setMode("select");
    setCameraError(null);
    setError(null);
  };

  const handleLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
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
            {/* Real QR Scanner Container */}
            <div className="relative aspect-square bg-muted rounded-lg overflow-hidden mb-4">
              {cameraError ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                  <CameraOff className="w-12 h-12 text-muted-foreground mb-3" />
                  <p className="text-sm text-muted-foreground mb-4">{cameraError}</p>
                </div>
              ) : (
                <>
                  <div 
                    id="qr-reader" 
                    ref={scannerContainerRef}
                    className="w-full h-full"
                  />
                  {!scannerInitialized && isScanning && (
                    <div className="absolute inset-0 flex items-center justify-center bg-muted">
                      <div className="text-center">
                        <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">Starting camera...</p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Hidden div for file scanning */}
            <div id="qr-reader-file" style={{ display: 'none' }} />

            {error && (
              <div className="flex items-center gap-2 text-destructive text-sm mb-4 p-3 bg-destructive/10 rounded-lg">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="ml-auto h-6 w-6"
                  onClick={() => setError(null)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            )}

            {/* File upload as fallback */}
            <div className="mb-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="qr-file-input"
                data-testid="input-qr-file"
              />
              <Button
                variant="outline"
                className="w-full"
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading}
                data-testid="button-upload-qr"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload QR Code Image
                  </>
                )}
              </Button>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={handleBackFromQR}
                data-testid="button-back-to-select"
              >
                Back
              </Button>
              {cameraError && (
                <Button 
                  className="flex-1"
                  onClick={startScanner}
                  data-testid="button-retry-camera"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Try Again
                </Button>
              )}
            </div>

            {/* Demo QR codes hint */}
            <div className="mt-6 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground text-center">
                Demo: Scan a QR code containing "PAT001", "PAT002", etc., or "THRYVE:PAT001:..."
              </p>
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
