import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

// List of available users in the system
const SYSTEM_USERS = [
  { value: "Ahmad Santoso", label: "Ahmad Santoso (Operator QC)" },
  { value: "Siti Nurhaliza", label: "Siti Nurhaliza (Supervisor QC)" },
  { value: "Budi Wijaya", label: "Budi Wijaya (Super Admin)" },
];

export interface CAPA {
  id: string;
  title: string;
  type: "corrective" | "preventive";
  description: string;
  rootCause: string;
  actionPlan: string;
  suggestedAction: string;
  intermediateAction?: string;
  correctiveAction?: string;
  preventiveAction?: string;
  actionDate?: string;
  assignedTo: string;
  issuedBy: string;
  priority: "low" | "medium" | "high" | "critical";
  status: "open" | "in-progress" | "pending-review" | "closed";
  dateCreated: string;
  dueDate: string;
  dateCompleted?: string;
}

interface CAPAFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (capa: Omit<CAPA, "id" | "dateCreated">) => void;
  editingCapa?: CAPA;
}

export function CAPAForm({ open, onOpenChange, onSubmit, editingCapa }: CAPAFormProps) {
  const [formData, setFormData] = useState<Omit<CAPA, "id" | "dateCreated">>({
    title: editingCapa?.title || "",
    type: editingCapa?.type || "corrective",
    description: editingCapa?.description || "",
    rootCause: editingCapa?.rootCause || "",
    actionPlan: editingCapa?.actionPlan || "",
    suggestedAction: editingCapa?.suggestedAction || "",
    assignedTo: editingCapa?.assignedTo || "",
    issuedBy: editingCapa?.issuedBy || "",
    priority: editingCapa?.priority || "medium",
    status: editingCapa?.status || "open",
    dueDate: editingCapa?.dueDate || "",
    dateCompleted: editingCapa?.dateCompleted,
    intermediateAction: editingCapa?.intermediateAction || "",
    correctiveAction: editingCapa?.correctiveAction || "",
    preventiveAction: editingCapa?.preventiveAction || "",
    actionDate: editingCapa?.actionDate || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onOpenChange(false);
    // Reset form
    setFormData({
      title: "",
      type: "corrective",
      description: "",
      rootCause: "",
      actionPlan: "",
      suggestedAction: "",
      assignedTo: "",
      issuedBy: "",
      priority: "medium",
      status: "open",
      dueDate: "",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{editingCapa ? "Edit CAPA" : "Create New CAPA"}</DialogTitle>
          <DialogDescription>
            Document a corrective or preventive action to address quality issues.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="priority">Priority</Label>
            <Select
              value={formData.priority}
              onValueChange={(value: "low" | "medium" | "high" | "critical") =>
                setFormData({ ...formData, priority: value })
              }
            >
              <SelectTrigger id="priority">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Brief description of the issue or improvement"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Issue Description</Label>
            <Textarea
              id="description"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detailed description of the problem or opportunity for improvement"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="suggestedAction">Suggested Action</Label>
            <Textarea
              id="suggestedAction"
              required
              value={formData.suggestedAction}
              onChange={(e) => setFormData({ ...formData, suggestedAction: e.target.value })}
              placeholder="Suggested action to prevent recurrence"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="assignedTo">Assigned To</Label>
              <Select
                value={formData.assignedTo}
                onValueChange={(value: string) => setFormData({ ...formData, assignedTo: value })}
              >
                <SelectTrigger id="assignedTo">
                  <SelectValue placeholder="Select person in charge" />
                </SelectTrigger>
                <SelectContent>
                  {SYSTEM_USERS.map(user => (
                    <SelectItem key={user.value} value={user.value}>{user.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="issuedBy">Issued By</Label>
              <Select
                value={formData.issuedBy}
                onValueChange={(value: string) => setFormData({ ...formData, issuedBy: value })}
              >
                <SelectTrigger id="issuedBy">
                  <SelectValue placeholder="Select issuer" />
                </SelectTrigger>
                <SelectContent>
                  {SYSTEM_USERS.map(user => (
                    <SelectItem key={user.value} value={user.value}>{user.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value: "open" | "in-progress" | "pending-review" | "closed") =>
                setFormData({ ...formData, status: value })
              }
            >
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="pending-review">Pending Review</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dueDate">Due Date</Label>
            <Input
              id="dueDate"
              type="date"
              required
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            />
          </div>

          {formData.status === "closed" && (
            <div className="space-y-2">
              <Label htmlFor="dateCompleted">Date Completed</Label>
              <Input
                id="dateCompleted"
                type="date"
                value={formData.dateCompleted || ""}
                onChange={(e) => setFormData({ ...formData, dateCompleted: e.target.value })}
              />
            </div>
          )}

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingCapa ? "Update CAPA" : "Create CAPA"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}