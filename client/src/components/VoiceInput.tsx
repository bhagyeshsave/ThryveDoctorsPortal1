import { useState, useEffect, useRef } from "react";
import { Mic, MicOff, Sparkles, Loader2, X, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface VoiceInputResult {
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

interface VoiceInputProps {
  isOpen: boolean;
  onClose: () => void;
  onResult: (result: VoiceInputResult) => void;
}

const sampleTranscripts = [
  "Patient presents with symptoms of upper respiratory infection including persistent cough, sore throat, and low-grade fever for the past 3 days. No signs of pneumonia on examination. Prescribe Azithromycin 500mg on day 1 then 250mg for days 2 through 5. Also prescribe Benzonatate 100mg three times daily as needed for cough for 7 days. Recommend rest and fluids. Follow up in one week if symptoms persist.",
  "The patient has been experiencing elevated blood pressure readings averaging 145 over 92 despite current medication. Adding Chlorthalidone 12.5mg once daily in the morning to the existing regimen. Continue Amlodipine 10mg and Losartan 100mg. Order basic metabolic panel and potassium level check in 2 weeks. Schedule follow up appointment in 30 days. Patient advised to reduce sodium intake and monitor blood pressure at home.",
  "Annual diabetes checkup. HbA1c slightly elevated at 7.2 percent. Increase Metformin from 500mg twice daily to 1000mg twice daily with meals. Continue Lisinopril 20mg daily for kidney protection. Order comprehensive metabolic panel, lipid profile, and urine microalbumin. Schedule follow up in 3 months. Dietary counseling provided regarding carbohydrate intake. Patient reminded to check feet daily.",
];

export function VoiceInput({ isOpen, onClose, onResult }: VoiceInputProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [transcript, setTranscript] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showTranscript, setShowTranscript] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const transcriptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRecording]);

  useEffect(() => {
    if (!isOpen) {
      setIsRecording(false);
      setRecordingTime(0);
      setTranscript("");
      setIsProcessing(false);
    }
  }, [isOpen]);

  // Simulate live transcription
  useEffect(() => {
    if (isRecording) {
      const selectedTranscript = sampleTranscripts[Math.floor(Math.random() * sampleTranscripts.length)];
      const words = selectedTranscript.split(" ");
      let currentIndex = 0;

      const transcriptionInterval = setInterval(() => {
        if (currentIndex < words.length) {
          const wordsToAdd = Math.floor(Math.random() * 3) + 1;
          const newWords = words.slice(currentIndex, currentIndex + wordsToAdd).join(" ");
          setTranscript((prev) => prev + (prev ? " " : "") + newWords);
          currentIndex += wordsToAdd;
          
          // Auto-scroll transcript
          if (transcriptRef.current) {
            transcriptRef.current.scrollTop = transcriptRef.current.scrollHeight;
          }
        } else {
          clearInterval(transcriptionInterval);
          setIsRecording(false);
          processTranscript(selectedTranscript);
        }
      }, 300);

      return () => clearInterval(transcriptionInterval);
    }
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const startRecording = () => {
    setTranscript("");
    setRecordingTime(0);
    setIsRecording(true);
  };

  const stopRecording = () => {
    setIsRecording(false);
  };

  const processTranscript = (fullTranscript: string) => {
    setIsProcessing(true);
    
    // Simulate AI processing delay
    setTimeout(() => {
      // Parse the transcript and generate structured data
      const result = parseTranscriptToResult(fullTranscript);
      setIsProcessing(false);
      onResult(result);
      onClose();
    }, 2000);
  };

  const parseTranscriptToResult = (text: string): VoiceInputResult => {
    // Simulate AI parsing - in real implementation, this would call an AI API
    const lowerText = text.toLowerCase();
    
    let diagnosis = "";
    let symptoms = "";
    const medications: VoiceInputResult["medications"] = [];
    let labTests = "";
    let followUpDate = "";
    let additionalNotes = "";

    // Simple keyword-based parsing for demo
    if (lowerText.includes("upper respiratory infection")) {
      diagnosis = "Upper Respiratory Infection";
      symptoms = "Persistent cough, sore throat, low-grade fever";
    } else if (lowerText.includes("blood pressure") || lowerText.includes("hypertension")) {
      diagnosis = "Uncontrolled Hypertension";
      symptoms = "Elevated blood pressure readings averaging 145/92 mmHg";
    } else if (lowerText.includes("diabetes")) {
      diagnosis = "Type 2 Diabetes Mellitus - Suboptimal Control";
      symptoms = "HbA1c elevated at 7.2%";
    }

    // Parse medications
    if (lowerText.includes("azithromycin")) {
      medications.push({
        medicineName: "Azithromycin",
        dosage: "500mg day 1, then 250mg",
        frequency: "Once daily",
        duration: "5 days",
        instructions: "Take with or without food",
      });
    }
    if (lowerText.includes("benzonatate")) {
      medications.push({
        medicineName: "Benzonatate",
        dosage: "100mg",
        frequency: "Three times daily as needed",
        duration: "7 days",
        instructions: "Swallow whole. Do not chew.",
      });
    }
    if (lowerText.includes("chlorthalidone")) {
      medications.push({
        medicineName: "Chlorthalidone",
        dosage: "12.5mg",
        frequency: "Once daily in the morning",
        duration: "30 days",
        instructions: "May increase urination. Take in the morning.",
      });
    }
    if (lowerText.includes("amlodipine")) {
      medications.push({
        medicineName: "Amlodipine",
        dosage: "10mg",
        frequency: "Once daily",
        duration: "30 days",
        instructions: "May cause ankle swelling",
      });
    }
    if (lowerText.includes("losartan")) {
      medications.push({
        medicineName: "Losartan",
        dosage: "100mg",
        frequency: "Once daily",
        duration: "30 days",
        instructions: "Monitor potassium levels",
      });
    }
    if (lowerText.includes("metformin")) {
      medications.push({
        medicineName: "Metformin XR",
        dosage: "1000mg",
        frequency: "Twice daily with meals",
        duration: "90 days",
        instructions: "Take with food to reduce GI side effects",
      });
    }
    if (lowerText.includes("lisinopril")) {
      medications.push({
        medicineName: "Lisinopril",
        dosage: "20mg",
        frequency: "Once daily",
        duration: "90 days",
        instructions: "For kidney protection",
      });
    }

    // Parse lab tests
    if (lowerText.includes("metabolic panel") || lowerText.includes("potassium")) {
      labTests = "Basic metabolic panel, Potassium level";
    }
    if (lowerText.includes("lipid profile")) {
      labTests = labTests ? labTests + ", Lipid profile" : "Lipid profile";
    }
    if (lowerText.includes("microalbumin")) {
      labTests = labTests ? labTests + ", Urine microalbumin" : "Urine microalbumin";
    }

    // Parse follow-up
    if (lowerText.includes("one week") || lowerText.includes("1 week")) {
      const date = new Date();
      date.setDate(date.getDate() + 7);
      followUpDate = date.toISOString().split("T")[0];
    } else if (lowerText.includes("2 weeks") || lowerText.includes("two weeks")) {
      const date = new Date();
      date.setDate(date.getDate() + 14);
      followUpDate = date.toISOString().split("T")[0];
    } else if (lowerText.includes("30 days") || lowerText.includes("one month")) {
      const date = new Date();
      date.setDate(date.getDate() + 30);
      followUpDate = date.toISOString().split("T")[0];
    } else if (lowerText.includes("3 months") || lowerText.includes("three months")) {
      const date = new Date();
      date.setMonth(date.getMonth() + 3);
      followUpDate = date.toISOString().split("T")[0];
    }

    // Extract additional notes
    if (lowerText.includes("recommend rest")) {
      additionalNotes = "Rest and increased fluid intake recommended.";
    }
    if (lowerText.includes("reduce sodium")) {
      additionalNotes = (additionalNotes ? additionalNotes + " " : "") + "Patient advised to reduce sodium intake and monitor blood pressure at home.";
    }
    if (lowerText.includes("dietary counseling")) {
      additionalNotes = (additionalNotes ? additionalNotes + " " : "") + "Dietary counseling provided regarding carbohydrate intake. Patient reminded to check feet daily.";
    }

    return {
      diagnosis,
      symptoms,
      medications,
      labTests,
      followUpDate,
      additionalNotes,
      transcript: text,
    };
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-medical-ai to-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            Voice Input
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Recording Button */}
          <div className="flex flex-col items-center">
            <div className="relative">
              {isRecording && (
                <>
                  <div className="absolute inset-0 rounded-full bg-destructive/20 animate-pulse-ring" />
                  <div className="absolute inset-0 rounded-full bg-destructive/10 animate-pulse-ring" style={{ animationDelay: "0.5s" }} />
                </>
              )}
              <button
                onClick={isRecording ? stopRecording : startRecording}
                disabled={isProcessing}
                className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isRecording
                    ? "bg-destructive text-destructive-foreground scale-110"
                    : isProcessing
                    ? "bg-muted text-muted-foreground"
                    : "bg-gradient-to-br from-medical-ai to-primary text-white hover:scale-105"
                }`}
                data-testid="button-voice-record"
              >
                {isProcessing ? (
                  <Loader2 className="w-10 h-10 animate-spin" />
                ) : isRecording ? (
                  <MicOff className="w-10 h-10" />
                ) : (
                  <Mic className="w-10 h-10" />
                )}
              </button>
            </div>
            
            <p className="mt-4 text-center">
              {isProcessing ? (
                <span className="flex items-center gap-2 text-medical-ai">
                  <Sparkles className="w-4 h-4 animate-sparkle" />
                  AI is processing your prescription...
                </span>
              ) : isRecording ? (
                <span className="text-destructive font-medium">
                  Recording... {formatTime(recordingTime)}
                </span>
              ) : (
                <span className="text-muted-foreground">
                  Tap to start recording
                </span>
              )}
            </p>
          </div>

          {/* Live Transcription */}
          {(transcript || isRecording) && (
            <Collapsible open={showTranscript} onOpenChange={setShowTranscript}>
              <CollapsibleTrigger className="w-full flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <span className="text-sm font-medium">Live Transcription</span>
                {showTranscript ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div 
                  ref={transcriptRef}
                  className="mt-2 p-4 rounded-lg bg-muted/30 border border-border max-h-40 overflow-y-auto"
                  data-testid="voice-transcript"
                >
                  <p className="text-sm text-foreground leading-relaxed">
                    {transcript || (
                      <span className="text-muted-foreground italic">
                        Start speaking to see transcription...
                      </span>
                    )}
                    {isRecording && <span className="animate-pulse">|</span>}
                  </p>
                </div>
              </CollapsibleContent>
            </Collapsible>
          )}

          {/* Tips */}
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
            <h4 className="font-medium text-sm mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-medical-ai" />
              Tips for better voice input
            </h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Speak clearly and at a natural pace</li>
              <li>• Include diagnosis, symptoms, and medications</li>
              <li>• Specify dosage, frequency, and duration</li>
              <li>• Mention any lab tests or follow-up dates</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
