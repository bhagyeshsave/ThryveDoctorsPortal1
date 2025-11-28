import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { TabNavigation } from "@/components/TabNavigation";
import { PatientAccess } from "@/components/PatientAccess";
import { PatientDashboard } from "@/components/PatientDashboard";
import { PrescriptionHistory } from "@/components/PrescriptionHistory";
import { PrescriptionWriter } from "@/components/PrescriptionWriter";
import { DoctorProfile } from "@/components/DoctorProfile";
import type { TabType, Patient } from "@shared/schema";

function ThryveApp() {
  const [activeTab, setActiveTab] = useState<TabType>("patient-access");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showPatientDashboard, setShowPatientDashboard] = useState(false);
  const [showPrescriptionWriter, setShowPrescriptionWriter] = useState(false);
  const [prescriptionPatient, setPrescriptionPatient] = useState<Patient | null>(null);

  const handlePatientLoaded = (patient: Patient) => {
    setSelectedPatient(patient);
    setShowPatientDashboard(true);
  };

  const handleBackToAccess = () => {
    setShowPatientDashboard(false);
    setSelectedPatient(null);
  };

  const handleWritePrescription = () => {
    setPrescriptionPatient(selectedPatient);
    setShowPrescriptionWriter(true);
    setActiveTab("prescriptions");
  };

  const handleWriteNewPrescription = () => {
    setPrescriptionPatient(null);
    setShowPrescriptionWriter(true);
  };

  const handleBackFromWriter = () => {
    setShowPrescriptionWriter(false);
    setPrescriptionPatient(null);
  };

  const handlePrescriptionSuccess = () => {
    setShowPrescriptionWriter(false);
    setPrescriptionPatient(null);
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    // Reset states when switching tabs
    if (tab === "patient-access") {
      setShowPrescriptionWriter(false);
      setPrescriptionPatient(null);
    } else if (tab === "prescriptions") {
      setShowPatientDashboard(false);
      setSelectedPatient(null);
    } else if (tab === "profile") {
      setShowPatientDashboard(false);
      setSelectedPatient(null);
      setShowPrescriptionWriter(false);
      setPrescriptionPatient(null);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "patient-access":
        if (showPatientDashboard && selectedPatient) {
          return (
            <PatientDashboard
              patient={selectedPatient}
              onBack={handleBackToAccess}
              onWritePrescription={handleWritePrescription}
            />
          );
        }
        return <PatientAccess onPatientLoaded={handlePatientLoaded} />;

      case "prescriptions":
        if (showPrescriptionWriter) {
          return (
            <PrescriptionWriter
              patient={prescriptionPatient}
              onBack={handleBackFromWriter}
              onSuccess={handlePrescriptionSuccess}
            />
          );
        }
        return <PrescriptionHistory onWriteNew={handleWriteNewPrescription} />;

      case "profile":
        return <DoctorProfile />;

      default:
        return <PatientAccess onPatientLoaded={handlePatientLoaded} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <TabNavigation activeTab={activeTab} onTabChange={handleTabChange} />
      <main className="pb-8" data-testid="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <ThryveApp />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
