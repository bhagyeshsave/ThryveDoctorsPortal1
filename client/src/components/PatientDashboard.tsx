import { useState } from "react";
import { 
  Activity, 
  Pill, 
  AlertTriangle, 
  Stethoscope, 
  FlaskConical, 
  Syringe, 
  Phone, 
  Watch, 
  Sparkles,
  Heart,
  Thermometer,
  Wind,
  Droplets,
  Scale,
  ChevronDown,
  ChevronUp,
  FileText,
  ArrowLeft,
  Mail,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { Patient } from "@shared/schema";

interface PatientDashboardProps {
  patient: Patient;
  onBack: () => void;
  onWritePrescription: () => void;
}

type LabFilterType = "3months" | "6months" | "1year";

export function PatientDashboard({ patient, onBack, onWritePrescription }: PatientDashboardProps) {
  const [labFilter, setLabFilter] = useState<LabFilterType>("3months");
  const [isAiSummaryExpanded, setIsAiSummaryExpanded] = useState(true);

  const getFilteredLabResults = () => {
    const now = new Date();
    const cutoff = new Date();
    
    switch (labFilter) {
      case "3months":
        cutoff.setMonth(now.getMonth() - 3);
        break;
      case "6months":
        cutoff.setMonth(now.getMonth() - 6);
        break;
      case "1year":
        cutoff.setFullYear(now.getFullYear() - 1);
        break;
    }
    
    return patient.labResults.filter(result => new Date(result.date) >= cutoff);
  };

  const filteredLabResults = getFilteredLabResults();

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "Severe": return "bg-severity-severe text-white";
      case "Moderate": return "bg-severity-moderate text-white";
      case "Mild": return "bg-severity-mild text-white";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getConditionStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-conditionStatus-active text-white";
      case "Managed": return "bg-conditionStatus-managed text-white";
      case "Resolved": return "bg-conditionStatus-resolved text-white";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getLabStatusColor = (status: string) => {
    switch (status) {
      case "Normal": return "text-labStatus-normal";
      case "High": return "text-labStatus-high";
      case "Low": return "text-labStatus-low";
      default: return "text-foreground";
    }
  };

  const getLabStatusBg = (status: string) => {
    switch (status) {
      case "Normal": return "bg-labStatus-normal/10 text-labStatus-normal border-labStatus-normal/20";
      case "High": return "bg-labStatus-high/10 text-labStatus-high border-labStatus-high/20";
      case "Low": return "bg-labStatus-low/10 text-labStatus-low border-labStatus-low/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  // Convert sleep quality string to percentage score
  const getQualityScore = (quality: string) => {
    switch (quality) {
      case "Excellent": return 100;
      case "Good": return 75;
      case "Fair": return 50;
      case "Poor": return 25;
      default: return 50;
    }
  };

  // Prepare chart data
  const activityChartData = patient.wearablesData.dailyActivity.slice(0, 14).reverse().map(d => ({
    date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    steps: d.steps,
    activeMinutes: d.activeMinutes,
  }));

  const sleepChartData = patient.wearablesData.sleepPatterns.slice(0, 14).reverse().map(d => ({
    date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    duration: Number(d.duration.toFixed(1)),
    quality: getQualityScore(d.quality),
  }));

  const heartRateChartData = patient.wearablesData.heartRateMonitoring.slice(0, 14).reverse().map(d => ({
    date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    resting: d.restingRate,
    average: d.averageRate,
    max: d.maxRate,
  }));

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={onBack}
          data-testid="button-back-to-access"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        
        <Card className="flex-1">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <Avatar className="w-20 h-20 sm:w-24 sm:h-24">
                <AvatarFallback className="text-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                  {patient.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground" data-testid="text-patient-name">
                  {patient.name}
                </h1>
                <div className="flex flex-wrap gap-3 mt-2 text-sm text-muted-foreground">
                  <span>{patient.age} years</span>
                  <span>•</span>
                  <span>{patient.gender}</span>
                  <span>•</span>
                  <span className="font-medium text-foreground">ID: {patient.id}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-3">
                  <Badge variant="outline" className="text-destructive border-destructive/30">
                    <Droplets className="w-3 h-3 mr-1" />
                    {patient.bloodGroup}
                  </Badge>
                  {patient.lastVisit && (
                    <span className="text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 inline mr-1" />
                      Last visit: {new Date(patient.lastVisit).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  )}
                </div>
              </div>
              
              <Button 
                size="lg" 
                onClick={onWritePrescription}
                className="self-start sm:self-center"
                data-testid="button-write-prescription"
              >
                <FileText className="w-4 h-4 mr-2" />
                Write Prescription
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Vital Signs */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:justify-between">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Activity className="w-5 h-5 text-primary" />
              Vital Signs
            </CardTitle>
            {patient.vitalSigns.measurementDate && (
              <span className="text-sm text-muted-foreground flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Measured: {new Date(patient.vitalSigns.measurementDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                <Heart className="w-4 h-4" />
                Blood Pressure
              </div>
              <div className="text-xl font-semibold" data-testid="text-blood-pressure">
                {patient.vitalSigns.bloodPressure}
              </div>
              <div className="text-xs text-muted-foreground">mmHg</div>
            </div>
            
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                <Activity className="w-4 h-4" />
                Heart Rate
              </div>
              <div className="text-xl font-semibold" data-testid="text-heart-rate">
                {patient.vitalSigns.heartRate}
              </div>
              <div className="text-xs text-muted-foreground">bpm</div>
            </div>
            
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                <Thermometer className="w-4 h-4" />
                Temperature
              </div>
              <div className="text-xl font-semibold" data-testid="text-temperature">
                {patient.vitalSigns.temperature}
              </div>
              <div className="text-xs text-muted-foreground">°F</div>
            </div>
            
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                <Wind className="w-4 h-4" />
                Respiratory Rate
              </div>
              <div className="text-xl font-semibold" data-testid="text-respiratory-rate">
                {patient.vitalSigns.respiratoryRate}
              </div>
              <div className="text-xs text-muted-foreground">/min</div>
            </div>
            
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                <Droplets className="w-4 h-4" />
                SpO2
              </div>
              <div className="text-xl font-semibold" data-testid="text-spo2">
                {patient.vitalSigns.oxygenSaturation}%
              </div>
              <div className="text-xs text-muted-foreground">oxygen</div>
            </div>
            
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                <Scale className="w-4 h-4" />
                BMI
              </div>
              <div className="text-xl font-semibold" data-testid="text-bmi">
                {patient.vitalSigns.bmi}
              </div>
              <div className="text-xs text-muted-foreground">kg/m²</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Two Column Layout for Medications and Allergies */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Current Medications */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Pill className="w-5 h-5 text-primary" />
              Current Medications
              <Badge variant="secondary" className="ml-auto text-xs">
                {patient.medications.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border">
              {patient.medications.map((med) => (
                <div key={med.id} className="py-3 first:pt-0 last:pb-0" data-testid={`medication-${med.id}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-medium text-foreground">{med.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {med.dosage} • {med.frequency}
                      </p>
                    </div>
                    <Badge variant="outline" className="shrink-0 text-xs">
                      Since {new Date(med.startDate).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Prescribed by {med.prescribingDoctor}
                  </p>
                </div>
              ))}
              {patient.medications.length === 0 && (
                <p className="text-muted-foreground text-center py-4">No current medications</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Allergies */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              Allergies
              <Badge variant="secondary" className="ml-auto text-xs">
                {patient.allergies.length}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="divide-y divide-border">
              {patient.allergies.map((allergy) => (
                <div key={allergy.id} className="py-3 first:pt-0 last:pb-0" data-testid={`allergy-${allergy.id}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-medium text-foreground">{allergy.name}</h4>
                      <p className="text-sm text-muted-foreground">{allergy.reaction}</p>
                    </div>
                    <Badge className={`text-xs ${getSeverityColor(allergy.severity)}`}>
                      {allergy.severity}
                    </Badge>
                  </div>
                </div>
              ))}
              {patient.allergies.length === 0 && (
                <p className="text-muted-foreground text-center py-4">No known allergies</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Medical Conditions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Stethoscope className="w-5 h-5 text-primary" />
            Medical Conditions
            <Badge variant="secondary" className="ml-auto text-xs">
              {patient.conditions.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {patient.conditions.map((condition) => (
              <div 
                key={condition.id} 
                className="p-4 rounded-lg border border-border bg-card"
                data-testid={`condition-${condition.id}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-medium text-foreground">{condition.name}</h4>
                  <Badge className={`text-xs ${getConditionStatusColor(condition.status)}`}>
                    {condition.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  Diagnosed: {new Date(condition.diagnosedDate).toLocaleDateString()}
                </p>
              </div>
            ))}
            {patient.conditions.length === 0 && (
              <p className="text-muted-foreground col-span-full text-center py-4">No medical conditions recorded</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Lab Results */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
            <CardTitle className="flex items-center gap-2 text-lg">
              <FlaskConical className="w-5 h-5 text-primary" />
              Lab Results
            </CardTitle>
            <div className="flex gap-2">
              {(['3months', '6months', '1year'] as LabFilterType[]).map((filter) => (
                <Button
                  key={filter}
                  size="sm"
                  variant={labFilter === filter ? "default" : "outline"}
                  onClick={() => setLabFilter(filter)}
                  data-testid={`button-lab-filter-${filter}`}
                >
                  {filter === '3months' ? 'Past 3M' : filter === '6months' ? 'Past 6M' : 'Past 1Y'}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="pb-3 font-medium text-muted-foreground">Test Name</th>
                  <th className="pb-3 font-medium text-muted-foreground">Result</th>
                  <th className="pb-3 font-medium text-muted-foreground hidden sm:table-cell">Normal Range</th>
                  <th className="pb-3 font-medium text-muted-foreground hidden md:table-cell">Date</th>
                  <th className="pb-3 font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredLabResults.map((result) => (
                  <tr key={result.id} data-testid={`lab-result-${result.id}`}>
                    <td className="py-3 font-medium">{result.testName}</td>
                    <td className={`py-3 font-semibold ${getLabStatusColor(result.status)}`}>
                      {result.result}
                    </td>
                    <td className="py-3 text-muted-foreground hidden sm:table-cell">{result.normalRange}</td>
                    <td className="py-3 text-muted-foreground hidden md:table-cell">
                      {new Date(result.date).toLocaleDateString()}
                    </td>
                    <td className="py-3">
                      <Badge className={`text-xs ${getLabStatusBg(result.status)}`}>
                        {result.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredLabResults.length === 0 && (
              <p className="text-muted-foreground text-center py-8">No lab results in this time period</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Immunizations */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Syringe className="w-5 h-5 text-primary" />
            Immunizations
            <Badge variant="secondary" className="ml-auto text-xs">
              {patient.immunizations.length}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {patient.immunizations.map((immunization, index) => (
              <div 
                key={immunization.id}
                className="flex items-start gap-4"
                data-testid={`immunization-${immunization.id}`}
              >
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Syringe className="w-5 h-5 text-primary" />
                  </div>
                  {index < patient.immunizations.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-2 min-h-[40px]" />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <h4 className="font-medium text-foreground">{immunization.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    Administered: {new Date(immunization.date).toLocaleDateString()}
                  </p>
                  {immunization.dueDate && (
                    <p className="text-sm text-primary">
                      Next due: {new Date(immunization.dueDate).toLocaleDateString()}
                    </p>
                  )}
                  {immunization.provider && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Provider: {immunization.provider}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {patient.immunizations.length === 0 && (
              <p className="text-muted-foreground text-center py-4">No immunization records</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Emergency Contact */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Phone className="w-5 h-5 text-primary" />
            Emergency Contact
          </CardTitle>
        </CardHeader>
        <CardContent>
          {patient.emergencyContact ? (
            <div 
              className="p-4 rounded-lg border border-border bg-card"
              data-testid="emergency-contact"
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <h4 className="font-medium text-foreground">{patient.emergencyContact.name}</h4>
                  <p className="text-sm text-muted-foreground">{patient.emergencyContact.relationship}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline" asChild>
                  <a href={`tel:${patient.emergencyContact.phone}`} data-testid="button-call-emergency">
                    <Phone className="w-4 h-4 mr-1" />
                    {patient.emergencyContact.phone}
                  </a>
                </Button>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-4">No emergency contact listed</p>
          )}
        </CardContent>
      </Card>

      {/* Wearables Data */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Watch className="w-5 h-5 text-primary" />
            Wearables Data
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Daily Activity Chart */}
          <div>
            <h4 className="font-medium mb-4">Daily Activity (Past 2 Weeks)</h4>
            <div className="h-64" data-testid="chart-daily-activity">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={activityChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="steps" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--primary))' }}
                    name="Steps"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {Math.round(patient.wearablesData.dailyActivity.slice(0, 7).reduce((acc, d) => acc + d.steps, 0) / 7).toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground">Avg Steps/Day</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {Math.round(patient.wearablesData.dailyActivity.slice(0, 7).reduce((acc, d) => acc + d.activeMinutes, 0) / 7)}
                </div>
                <div className="text-xs text-muted-foreground">Avg Active Min</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {Math.round(patient.wearablesData.dailyActivity.slice(0, 7).reduce((acc, d) => acc + d.caloriesBurned, 0) / 7).toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground">Avg Calories</div>
              </div>
            </div>
          </div>

          {/* Sleep Patterns Chart */}
          <div>
            <h4 className="font-medium mb-4">Sleep Patterns (Past 2 Weeks)</h4>
            <div className="h-64" data-testid="chart-sleep-patterns">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sleepChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="duration" 
                    stroke="hsl(280, 65%, 50%)" 
                    fill="hsl(280, 65%, 50%)"
                    fillOpacity={0.3}
                    strokeWidth={2}
                    name="Hours"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-purple-500">
                  {(patient.wearablesData.sleepPatterns.slice(0, 7).reduce((acc, d) => acc + d.duration, 0) / 7).toFixed(1)}h
                </div>
                <div className="text-xs text-muted-foreground">Avg Duration</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-purple-500">
                  {Math.round(patient.wearablesData.sleepPatterns.slice(0, 7).reduce((acc, d) => acc + getQualityScore(d.quality), 0) / 7)}%
                </div>
                <div className="text-xs text-muted-foreground">Avg Quality</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-purple-500">
                  {(patient.wearablesData.sleepPatterns.slice(0, 7).reduce((acc, d) => acc + d.deepSleep, 0) / 7).toFixed(1)}h
                </div>
                <div className="text-xs text-muted-foreground">Avg Deep Sleep</div>
              </div>
            </div>
          </div>

          {/* Heart Rate Chart */}
          <div>
            <h4 className="font-medium mb-4">Heart Rate Monitoring (Past 2 Weeks)</h4>
            <div className="h-64" data-testid="chart-heart-rate">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={heartRateChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="resting" 
                    stroke="hsl(var(--chart-3))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-3))' }}
                    name="Resting"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="average" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--primary))' }}
                    name="Average"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="max" 
                    stroke="hsl(var(--chart-5))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--chart-5))' }}
                    name="Max"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-medical-success">
                  {Math.round(patient.wearablesData.heartRateMonitoring.slice(0, 7).reduce((acc, d) => acc + d.restingRate, 0) / 7)}
                </div>
                <div className="text-xs text-muted-foreground">Avg Resting HR</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {Math.round(patient.wearablesData.heartRateMonitoring.slice(0, 7).reduce((acc, d) => acc + d.averageRate, 0) / 7)}
                </div>
                <div className="text-xs text-muted-foreground">Avg Heart Rate</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-2xl font-bold text-medical-danger">
                  {Math.round(patient.wearablesData.heartRateMonitoring.slice(0, 7).reduce((acc, d) => acc + d.maxRate, 0) / 7)}
                </div>
                <div className="text-xs text-muted-foreground">Avg Max HR</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Health Summary */}
      <Card className="border-medical-ai/30 bg-gradient-to-br from-medical-ai/5 to-transparent">
        <Collapsible open={isAiSummaryExpanded} onOpenChange={setIsAiSummaryExpanded}>
          <CardHeader className="pb-3">
            <CollapsibleTrigger className="w-full">
              <CardTitle className="flex items-center gap-2 text-lg cursor-pointer">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-medical-ai to-primary flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white animate-sparkle" />
                </div>
                <span>AI-Powered Health Summary</span>
                <Badge variant="outline" className="ml-2 text-xs border-medical-ai/50 text-medical-ai">
                  AI Generated
                </Badge>
                {isAiSummaryExpanded ? (
                  <ChevronUp className="w-5 h-5 ml-auto text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-5 h-5 ml-auto text-muted-foreground" />
                )}
              </CardTitle>
            </CollapsibleTrigger>
          </CardHeader>
          <CollapsibleContent>
            <CardContent data-testid="ai-health-summary">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <div className="whitespace-pre-wrap text-muted-foreground leading-relaxed">
                  {patient.aiHealthSummary.split('\n').map((line, i) => {
                    if (line.startsWith('**') && line.endsWith('**')) {
                      return (
                        <h4 key={i} className="font-semibold text-foreground mt-4 mb-2">
                          {line.replace(/\*\*/g, '')}
                        </h4>
                      );
                    }
                    if (line.startsWith('- ')) {
                      return (
                        <p key={i} className="ml-4 my-1">
                          • {line.substring(2)}
                        </p>
                      );
                    }
                    if (line.match(/^\d\./)) {
                      return (
                        <p key={i} className="ml-4 my-1">
                          {line}
                        </p>
                      );
                    }
                    return line ? <p key={i} className="my-1">{line}</p> : <br key={i} />;
                  })}
                </div>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>
    </div>
  );
}
