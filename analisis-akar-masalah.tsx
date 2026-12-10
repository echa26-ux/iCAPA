import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Eye } from "lucide-react";
import type { CAPA } from "./capa-form";
import type { User } from "./login";
import { ActionIssueForm } from "./action-issue-form";
import { toast } from "sonner";

interface AnalisisAkarMasalahProps {
  capas: CAPA[];
  onViewCapa: (capa: CAPA) => void;
  canEdit: boolean;
  currentUser: User;
  onUpdateCapa: (capaId: string, updates: Partial<CAPA>) => void;
}

export function AnalisisAkarMasalah({ capas, onViewCapa, canEdit, currentUser, onUpdateCapa }: AnalisisAkarMasalahProps) {
  const [selectedCapa, setSelectedCapa] = useState<CAPA | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const handleIssueClick = (capa: CAPA) => {
    setSelectedCapa(capa);
    setIsFormOpen(true);
  };

  const handleSave = (capaId: string, updates: Partial<CAPA>) => {
    onUpdateCapa(capaId, updates);
    toast.success("Action telah disimpan", {
      description: `Perubahan untuk ${capaId} telah berhasil disimpan.`,
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "destructive";
      case "high":
        return "default";
      case "medium":
        return "secondary";
      case "low":
        return "outline";
      default:
        return "outline";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "destructive";
      case "in-progress":
        return "default";
      case "pending-review":
        return "secondary";
      case "closed":
        return "outline";
      default:
        return "outline";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "open":
        return "Open";
      case "in-progress":
        return "In Progress";
      case "pending-review":
        return "Pending Review";
      case "closed":
        return "Closed";
      default:
        return status;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Action terhadap Issue</h2>
        <p className="text-muted-foreground mt-1">
          Klik pada issue untuk menambahkan atau melihat analisis dan tindakan yang diambil
        </p>
      </div>

      {capas.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              Belum ada issue yang terdaftar dalam sistem.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {capas.map((capa) => (
            <Card 
              key={capa.id} 
              className="cursor-pointer hover:bg-accent/50 transition-colors"
              onClick={() => handleIssueClick(capa)}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline">{capa.id}</Badge>
                      <Badge variant={getPriorityColor(capa.priority)}>
                        {capa.priority.charAt(0).toUpperCase() + capa.priority.slice(1)}
                      </Badge>
                      <Badge variant={getStatusColor(capa.status)}>
                        {getStatusLabel(capa.status)}
                      </Badge>
                      <Badge variant={capa.type === "corrective" ? "default" : "secondary"}>
                        {capa.type === "corrective" ? "Corrective" : "Preventive"}
                      </Badge>
                    </div>
                    <CardTitle className="text-base">{capa.title}</CardTitle>
                    <CardDescription>
                      <div className="flex flex-col gap-1 text-xs">
                        <div>Assigned to: <span className="font-medium">{capa.assignedTo}</span></div>
                        <div>Issued by: <span className="font-medium">{capa.issuedBy}</span></div>
                        <div>Due Date: <span className="font-medium">{new Date(capa.dueDate).toLocaleDateString("id-ID")}</span></div>
                      </div>
                    </CardDescription>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewCapa(capa);
                    }}
                  >
                    <Eye className="size-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Issue Description</p>
                    <p className="text-sm mt-1 line-clamp-2">{capa.description}</p>
                  </div>
                  <div className="flex gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <span className="text-muted-foreground">Root Cause:</span>
                      <span className={capa.rootCause ? "text-green-600 font-medium" : "text-orange-600"}>
                        {capa.rootCause ? "✓ Completed" : "Pending"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-muted-foreground">Actions:</span>
                      <span className={
                        (capa.intermediateAction || capa.correctiveAction || capa.preventiveAction) 
                          ? "text-green-600 font-medium" 
                          : "text-orange-600"
                      }>
                        {(capa.intermediateAction || capa.correctiveAction || capa.preventiveAction) 
                          ? "✓ Completed" 
                          : "Pending"}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <ActionIssueForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        capa={selectedCapa}
        currentUser={currentUser}
        onSave={handleSave}
      />
    </div>
  );
}
