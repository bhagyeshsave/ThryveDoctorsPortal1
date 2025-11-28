import { useState } from "react";
import { 
  User, 
  Building2, 
  Phone, 
  Mail, 
  Award, 
  Calendar, 
  Edit2, 
  Save, 
  X,
  Stethoscope,
  FileSignature,
  Bell,
  Globe,
  Palette
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { mockDoctor } from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";
import type { DoctorInfo } from "@shared/schema";

export function DoctorProfile() {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [doctor, setDoctor] = useState<DoctorInfo>(mockDoctor);
  const [editForm, setEditForm] = useState<DoctorInfo>(mockDoctor);
  
  // Settings state
  const [notifications, setNotifications] = useState({
    prescriptionAlerts: true,
    patientUpdates: true,
    systemNotifications: false,
  });
  const [language, setLanguage] = useState("en");

  const handleEdit = () => {
    setEditForm({ ...doctor });
    setIsEditing(true);
  };

  const handleCancel = () => {
    setEditForm({ ...doctor });
    setIsEditing(false);
  };

  const handleSave = () => {
    // Validate required fields
    if (!editForm.name.trim() || !editForm.specialization.trim() || !editForm.registrationNumber.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setDoctor({ ...editForm });
    setIsEditing(false);
    toast({
      title: "Profile Updated",
      description: "Your profile has been saved successfully.",
    });
  };

  const updateField = (field: keyof DoctorInfo, value: string | number | string[]) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  const addQualification = () => {
    setEditForm(prev => ({
      ...prev,
      qualifications: [...prev.qualifications, ""],
    }));
  };

  const updateQualification = (index: number, value: string) => {
    setEditForm(prev => ({
      ...prev,
      qualifications: prev.qualifications.map((q, i) => i === index ? value : q),
    }));
  };

  const removeQualification = (index: number) => {
    setEditForm(prev => ({
      ...prev,
      qualifications: prev.qualifications.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground mt-1">Manage your professional information</p>
        </div>
        {!isEditing ? (
          <Button onClick={handleEdit} data-testid="button-edit-profile">
            <Edit2 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCancel} data-testid="button-cancel-edit">
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSave} data-testid="button-save-profile">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        )}
      </div>

      {/* Profile Card */}
      <Card>
        <CardHeader className="py-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <User className="w-5 h-5 text-primary" />
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Avatar */}
            <div className="flex flex-col items-center sm:items-start">
              <Avatar className="w-24 h-24 sm:w-32 sm:h-32">
                <AvatarFallback className="text-3xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
                  {doctor.name.split(" ").slice(1).map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              {isEditing && (
                <Button variant="outline" size="sm" className="mt-3">
                  Change Photo
                </Button>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  {isEditing ? (
                    <Input
                      id="name"
                      value={editForm.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      data-testid="input-doctor-name"
                    />
                  ) : (
                    <p className="text-foreground font-medium" data-testid="text-doctor-name">{doctor.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specialization">Specialization *</Label>
                  {isEditing ? (
                    <Input
                      id="specialization"
                      value={editForm.specialization}
                      onChange={(e) => updateField("specialization", e.target.value)}
                      data-testid="input-specialization"
                    />
                  ) : (
                    <p className="text-foreground flex items-center gap-2">
                      <Stethoscope className="w-4 h-4 text-muted-foreground" />
                      {doctor.specialization}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="registrationNumber">Registration Number *</Label>
                  {isEditing ? (
                    <Input
                      id="registrationNumber"
                      value={editForm.registrationNumber}
                      onChange={(e) => updateField("registrationNumber", e.target.value)}
                      data-testid="input-registration"
                    />
                  ) : (
                    <p className="text-foreground flex items-center gap-2">
                      <Award className="w-4 h-4 text-muted-foreground" />
                      {doctor.registrationNumber}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hospital">Hospital/Clinic *</Label>
                  {isEditing ? (
                    <Input
                      id="hospital"
                      value={editForm.hospital}
                      onChange={(e) => updateField("hospital", e.target.value)}
                      data-testid="input-hospital"
                    />
                  ) : (
                    <p className="text-foreground flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-muted-foreground" />
                      {doctor.hospital}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contactNumber">Contact Number *</Label>
                  {isEditing ? (
                    <Input
                      id="contactNumber"
                      value={editForm.contactNumber}
                      onChange={(e) => updateField("contactNumber", e.target.value)}
                      data-testid="input-phone"
                    />
                  ) : (
                    <p className="text-foreground flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      {doctor.contactNumber}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  {isEditing ? (
                    <Input
                      id="email"
                      type="email"
                      value={editForm.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      data-testid="input-email"
                    />
                  ) : (
                    <p className="text-foreground flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      {doctor.email}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="yearsOfExperience">Years of Experience</Label>
                  {isEditing ? (
                    <Input
                      id="yearsOfExperience"
                      type="number"
                      value={editForm.yearsOfExperience}
                      onChange={(e) => updateField("yearsOfExperience", parseInt(e.target.value) || 0)}
                      data-testid="input-experience"
                    />
                  ) : (
                    <p className="text-foreground flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      {doctor.yearsOfExperience} years
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Qualifications */}
      <Card>
        <CardHeader className="py-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Award className="w-5 h-5 text-primary" />
            Qualifications
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isEditing ? (
            <div className="space-y-3">
              {editForm.qualifications.map((qual, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={qual}
                    onChange={(e) => updateQualification(index, e.target.value)}
                    placeholder="Enter qualification"
                    data-testid={`input-qualification-${index}`}
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeQualification(index)}
                    data-testid={`button-remove-qualification-${index}`}
                  >
                    <X className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              ))}
              <Button 
                variant="outline" 
                onClick={addQualification}
                data-testid="button-add-qualification"
              >
                Add Qualification
              </Button>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {doctor.qualifications.map((qual, index) => (
                <Badge key={index} variant="secondary" data-testid={`badge-qualification-${index}`}>
                  {qual}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Digital Signature */}
      <Card>
        <CardHeader className="py-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileSignature className="w-5 h-5 text-primary" />
            Digital Signature
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isEditing ? (
            <div className="space-y-2">
              <Input
                value={editForm.digitalSignature}
                onChange={(e) => updateField("digitalSignature", e.target.value)}
                placeholder="Enter your digital signature"
                data-testid="input-signature"
              />
              <p className="text-sm text-muted-foreground">
                This signature will appear on all prescriptions you generate.
              </p>
            </div>
          ) : (
            <div className="p-4 rounded-lg bg-muted/50 border border-border">
              <p className="font-serif text-xl italic text-primary" data-testid="text-signature">
                {doctor.digitalSignature}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Settings */}
      <Card>
        <CardHeader className="py-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Bell className="w-5 h-5 text-primary" />
            Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Notification Preferences */}
          <div>
            <h4 className="font-medium mb-4">Notification Preferences</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="prescriptionAlerts" className="font-normal">
                    Prescription Alerts
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Get notified when prescriptions are uploaded
                  </p>
                </div>
                <Switch
                  id="prescriptionAlerts"
                  checked={notifications.prescriptionAlerts}
                  onCheckedChange={(checked) => 
                    setNotifications(prev => ({ ...prev, prescriptionAlerts: checked }))
                  }
                  data-testid="switch-prescription-alerts"
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="patientUpdates" className="font-normal">
                    Patient Updates
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Receive updates when patients view prescriptions
                  </p>
                </div>
                <Switch
                  id="patientUpdates"
                  checked={notifications.patientUpdates}
                  onCheckedChange={(checked) => 
                    setNotifications(prev => ({ ...prev, patientUpdates: checked }))
                  }
                  data-testid="switch-patient-updates"
                />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="systemNotifications" className="font-normal">
                    System Notifications
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Receive system and maintenance notifications
                  </p>
                </div>
                <Switch
                  id="systemNotifications"
                  checked={notifications.systemNotifications}
                  onCheckedChange={(checked) => 
                    setNotifications(prev => ({ ...prev, systemNotifications: checked }))
                  }
                  data-testid="switch-system-notifications"
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Language */}
          <div>
            <h4 className="font-medium mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Language
            </h4>
            <div className="flex gap-2">
              {[
                { code: "en", label: "English" },
                { code: "es", label: "Spanish" },
                { code: "fr", label: "French" },
              ].map((lang) => (
                <Button
                  key={lang.code}
                  size="sm"
                  variant={language === lang.code ? "default" : "outline"}
                  onClick={() => setLanguage(lang.code)}
                  data-testid={`button-lang-${lang.code}`}
                >
                  {lang.label}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* App Version */}
      <div className="text-center text-sm text-muted-foreground py-4">
        <p>Thryve Doctor App v1.0.0</p>
        <p className="mt-1">Powered by Thryve Health Platform</p>
      </div>
    </div>
  );
}
