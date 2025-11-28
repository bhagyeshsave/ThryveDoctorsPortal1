import { useState } from "react";
import { 
  Search, 
  Filter, 
  FileText, 
  Calendar, 
  Pill, 
  User, 
  X, 
  ChevronRight,
  Plus,
  Building2,
  Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { mockPrescriptions, searchPrescriptions, filterPrescriptionsByDate } from "@/lib/mockData";
import type { Prescription } from "@shared/schema";

interface PrescriptionHistoryProps {
  onWriteNew: () => void;
}

type FilterType = "all" | "week" | "month" | "year";

export function PrescriptionHistory({ onWriteNew }: PrescriptionHistoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);

  const getFilteredPrescriptions = () => {
    let prescriptions = filterPrescriptionsByDate(activeFilter);
    
    if (searchQuery.trim()) {
      prescriptions = searchPrescriptions(searchQuery);
    }
    
    return prescriptions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const filteredPrescriptions = getFilteredPrescriptions();

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Prescriptions</h1>
          <p className="text-muted-foreground mt-1">View and manage prescription history</p>
        </div>
        <Button onClick={onWriteNew} data-testid="button-write-new-prescription">
          <Plus className="w-4 h-4 mr-2" />
          Write New Prescription
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by patient name, prescription ID, or diagnosis..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search-prescriptions"
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'week', 'month', 'year'] as FilterType[]).map((filter) => (
            <Button
              key={filter}
              size="sm"
              variant={activeFilter === filter ? "default" : "outline"}
              onClick={() => setActiveFilter(filter)}
              data-testid={`button-filter-${filter}`}
            >
              <Filter className="w-4 h-4 mr-1 sm:hidden" />
              <span className="hidden sm:inline">
                {filter === 'all' ? 'All' : filter === 'week' ? 'This Week' : filter === 'month' ? 'This Month' : 'This Year'}
              </span>
              <span className="sm:hidden">
                {filter === 'all' ? 'All' : filter === 'week' ? 'Week' : filter === 'month' ? 'Month' : 'Year'}
              </span>
            </Button>
          ))}
        </div>
      </div>

      {/* Prescription List */}
      <div className="space-y-4">
        {filteredPrescriptions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-lg font-medium text-muted-foreground">No prescriptions found</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {searchQuery ? 'Try adjusting your search query' : 'No prescriptions match the current filter'}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredPrescriptions.map((prescription) => (
            <Card 
              key={prescription.id}
              className="hover-elevate cursor-pointer transition-all duration-200"
              onClick={() => setSelectedPrescription(prescription)}
              data-testid={`card-prescription-${prescription.id}`}
            >
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center shrink-0">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-foreground truncate">
                          {prescription.patient.name}
                        </h3>
                        <Badge variant="outline" className="text-xs">
                          {prescription.id}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                        {prescription.diagnosis}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(prescription.date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Pill className="w-4 h-4" />
                          {prescription.medications.length} medication{prescription.medications.length !== 1 ? 's' : ''}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="shrink-0">
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Prescription Detail Modal */}
      <Dialog open={!!selectedPrescription} onOpenChange={() => setSelectedPrescription(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh]">
          <DialogHeader className="flex flex-row items-start justify-between gap-4 pr-8">
            <div>
              <DialogTitle className="text-xl">Prescription Details</DialogTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {selectedPrescription?.id} • {selectedPrescription && new Date(selectedPrescription.date).toLocaleDateString()}
              </p>
            </div>
          </DialogHeader>
          
          {selectedPrescription && (
            <ScrollArea className="max-h-[70vh] pr-4">
              <div className="space-y-6">
                {/* Doctor Info */}
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-semibold text-sm text-muted-foreground mb-3 uppercase tracking-wide">
                    Prescribing Doctor
                  </h4>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground font-semibold">
                      {selectedPrescription.doctor.name.split(" ").slice(1).map(n => n[0]).join("")}
                    </div>
                    <div className="flex-1">
                      <h5 className="font-semibold">{selectedPrescription.doctor.name}</h5>
                      <p className="text-sm text-muted-foreground">{selectedPrescription.doctor.specialization}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          {selectedPrescription.doctor.hospital}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="w-4 h-4" />
                          {selectedPrescription.doctor.contactNumber}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        Reg: {selectedPrescription.doctor.registrationNumber}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Patient Info */}
                <div className="p-4 rounded-lg bg-muted/50">
                  <h4 className="font-semibold text-sm text-muted-foreground mb-3 uppercase tracking-wide">
                    Patient Information
                  </h4>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center text-primary font-semibold">
                      {selectedPrescription.patient.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <h5 className="font-semibold">{selectedPrescription.patient.name}</h5>
                      <p className="text-sm text-muted-foreground">
                        {selectedPrescription.patient.age} years • {selectedPrescription.patient.gender} • ID: {selectedPrescription.patient.id}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Diagnosis & Symptoms */}
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-2 uppercase tracking-wide">
                    Diagnosis
                  </h4>
                  <p className="text-foreground">{selectedPrescription.diagnosis}</p>
                  
                  {selectedPrescription.symptoms && (
                    <>
                      <h4 className="font-semibold text-sm text-muted-foreground mb-2 mt-4 uppercase tracking-wide">
                        Symptoms
                      </h4>
                      <p className="text-muted-foreground">{selectedPrescription.symptoms}</p>
                    </>
                  )}
                </div>

                {/* Medications */}
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground mb-3 uppercase tracking-wide flex items-center gap-2">
                    <span className="text-2xl text-primary font-serif">℞</span>
                    Medications
                  </h4>
                  <div className="border border-border rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-muted/50">
                        <tr>
                          <th className="text-left p-3 font-medium">Medicine</th>
                          <th className="text-left p-3 font-medium">Dosage</th>
                          <th className="text-left p-3 font-medium hidden sm:table-cell">Frequency</th>
                          <th className="text-left p-3 font-medium hidden md:table-cell">Duration</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {selectedPrescription.medications.map((med, index) => (
                          <tr key={med.id || index}>
                            <td className="p-3">
                              <div className="font-medium">{med.medicineName}</div>
                              {med.instructions && (
                                <div className="text-xs text-muted-foreground mt-1 sm:hidden">
                                  {med.frequency} • {med.duration}
                                </div>
                              )}
                              {med.instructions && (
                                <div className="text-xs text-muted-foreground mt-1">
                                  {med.instructions}
                                </div>
                              )}
                            </td>
                            <td className="p-3">{med.dosage}</td>
                            <td className="p-3 hidden sm:table-cell">{med.frequency}</td>
                            <td className="p-3 hidden md:table-cell">{med.duration}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Lab Tests */}
                {selectedPrescription.labTests && (
                  <div>
                    <h4 className="font-semibold text-sm text-muted-foreground mb-2 uppercase tracking-wide">
                      Lab Tests Recommended
                    </h4>
                    <p className="text-foreground">{selectedPrescription.labTests}</p>
                  </div>
                )}

                {/* Follow-up */}
                {selectedPrescription.followUpDate && (
                  <div>
                    <h4 className="font-semibold text-sm text-muted-foreground mb-2 uppercase tracking-wide">
                      Follow-up Date
                    </h4>
                    <p className="text-foreground flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      {new Date(selectedPrescription.followUpDate).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                )}

                {/* Additional Notes */}
                {selectedPrescription.additionalNotes && (
                  <div>
                    <h4 className="font-semibold text-sm text-muted-foreground mb-2 uppercase tracking-wide">
                      Additional Notes
                    </h4>
                    <p className="text-muted-foreground whitespace-pre-wrap">
                      {selectedPrescription.additionalNotes}
                    </p>
                  </div>
                )}

                {/* Digital Signature */}
                <div className="pt-4 border-t border-border">
                  <h4 className="font-semibold text-sm text-muted-foreground mb-2 uppercase tracking-wide">
                    Digital Signature
                  </h4>
                  <p className="font-serif text-lg italic text-primary">
                    {selectedPrescription.digitalSignature}
                  </p>
                </div>
              </div>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
