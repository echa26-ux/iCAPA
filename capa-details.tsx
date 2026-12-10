import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import type { CAPA } from "./capa-form";

interface CAPADetailsProps {
  capa: CAPA | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CAPADetails({ capa, open, onOpenChange }: CAPADetailsProps) {
  if (!capa) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { 
      month: "long", 
      day: "numeric", 
      year: "numeric" 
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
        return "secondary";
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
        return "secondary";
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>CAPA Details - {capa.id}</DialogTitle>
          <DialogDescription>View detailed information about this CAPA record.</DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-muted-foreground">Type</Label>
              <div className="mt-1">
                <Badge variant={capa.type === "corrective" ? "default" : "secondary"}>
                  {capa.type === "corrective" ? "Corrective Action" : "Preventive Action"}
                </Badge>
              </div>
            </div>
            <div>
              <Label className="text-muted-foreground">Priority</Label>
              <div className="mt-1">
                <Badge variant={getPriorityColor(capa.priority)}>
                  {capa.priority.charAt(0).toUpperCase() + capa.priority.slice(1)}
                </Badge>
              </div>
            </div>
          </div>

          <div>
            <Label className="text-muted-foreground">Title</Label>
            <p className="mt-1">{capa.title}</p>
          </div>

          <div>
            <Label className="text-muted-foreground">Issue Description</Label>
            <p className="mt-1 whitespace-pre-wrap">{capa.description}</p>
          </div>

          <div>
            <Label className="text-muted-foreground">Root Cause Analysis</Label>
            <p className="mt-1 whitespace-pre-wrap">{capa.rootCause}</p>
          </div>

          <div>
            <Label className="text-muted-foreground">Action Plan</Label>
            <p className="mt-1 whitespace-pre-wrap">{capa.actionPlan}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-muted-foreground">Assigned To</Label>
              <p className="mt-1">{capa.assignedTo}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Status</Label>
              <div className="mt-1">
                <Badge variant={getStatusColor(capa.status)}>
                  {capa.status
                    .split("-")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ")}
                </Badge>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label className="text-muted-foreground">Date Created</Label>
              <p className="mt-1">{formatDate(capa.dateCreated)}</p>
            </div>
            <div>
              <Label className="text-muted-foreground">Due Date</Label>
              <p className="mt-1">{formatDate(capa.dueDate)}</p>
            </div>
            {capa.dateCompleted && (
              <div>
                <Label className="text-muted-foreground">Date Completed</Label>
                <p className="mt-1">{formatDate(capa.dateCompleted)}</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
