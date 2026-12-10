import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import type { CAPA } from "./capa-form";
import type { User } from "./login";

interface ActionIssueFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  capa: CAPA | null;
  currentUser: User;
  onSave: (capaId: string, updates: Partial<CAPA>) => void;
}

export function ActionIssueForm({ open, onOpenChange, capa, currentUser, onSave }: ActionIssueFormProps) {
  const [formData, setFormData] = useState({
    rootCause: "",
    intermediateAction: "",
    correctiveAction: "",
    preventiveAction: "",
    actionDate: "",
  });

  useEffect(() => {
    if (capa) {
      setFormData({
        rootCause: capa.rootCause || "",
        intermediateAction: capa.intermediateAction || "",
        correctiveAction: capa.correctiveAction || "",
        preventiveAction: capa.preventiveAction || "",
        actionDate: capa.actionDate || "",
      });
    }
  }, [capa]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (capa) {
      onSave(capa.id, formData);
      onOpenChange(false);
    }
  };

  if (!capa) return null;

  // Check if current user is the assignee
  const isAssignee = currentUser.name === capa.assignedTo;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Action terhadap Issue - {capa.id}</DialogTitle>
          <DialogDescription>
            {isAssignee 
              ? "Isi analisis dan tindakan untuk menangani issue ini."
              : "Anda hanya bisa melihat detail issue ini. Hanya assignee yang bisa mengedit."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Detailed Issue - Not Editable */}
          <div className="space-y-2">
            <Label>Detailed Issue</Label>
            <Textarea
              value={capa.description}
              readOnly
              className="bg-muted/50"
              rows={3}
            />
          </div>

          {/* Suggested Action - Not Editable */}
          <div className="space-y-2">
            <Label>Suggested Action</Label>
            <Textarea
              value={capa.suggestedAction}
              readOnly
              className="bg-muted/50"
              rows={3}
            />
          </div>

          {/* Root Cause Analysis - Editable by assignee */}
          <div className="space-y-2">
            <Label htmlFor="rootCause">Root Cause Analysis</Label>
            <Textarea
              id="rootCause"
              value={formData.rootCause}
              onChange={(e) => setFormData({ ...formData, rootCause: e.target.value })}
              readOnly={!isAssignee}
              className={!isAssignee ? "bg-muted/50" : ""}
              placeholder={isAssignee ? "Analisis akar penyebab masalah menggunakan metode seperti 5 Why, Fishbone, dll..." : ""}
              rows={4}
            />
          </div>

          {/* Intermediate Action - Editable by assignee */}
          <div className="space-y-2">
            <Label htmlFor="intermediateAction">Intermediate Action</Label>
            <Textarea
              id="intermediateAction"
              value={formData.intermediateAction}
              onChange={(e) => setFormData({ ...formData, intermediateAction: e.target.value })}
              readOnly={!isAssignee}
              className={!isAssignee ? "bg-muted/50" : ""}
              placeholder={isAssignee ? "Tindakan sementara yang telah atau akan diambil untuk mengatasi masalah..." : ""}
              rows={3}
            />
          </div>

          {/* Corrective Action - Editable by assignee */}
          <div className="space-y-2">
            <Label htmlFor="correctiveAction">Corrective Action</Label>
            <Textarea
              id="correctiveAction"
              value={formData.correctiveAction}
              onChange={(e) => setFormData({ ...formData, correctiveAction: e.target.value })}
              readOnly={!isAssignee}
              className={!isAssignee ? "bg-muted/50" : ""}
              placeholder={isAssignee ? "Tindakan korektif untuk memperbaiki masalah yang terjadi..." : ""}
              rows={3}
            />
          </div>

          {/* Preventive Action - Editable by assignee */}
          <div className="space-y-2">
            <Label htmlFor="preventiveAction">Preventive Action</Label>
            <Textarea
              id="preventiveAction"
              value={formData.preventiveAction}
              onChange={(e) => setFormData({ ...formData, preventiveAction: e.target.value })}
              readOnly={!isAssignee}
              className={!isAssignee ? "bg-muted/50" : ""}
              placeholder={isAssignee ? "Tindakan preventif untuk mencegah masalah terulang kembali..." : ""}
              rows={3}
            />
          </div>

          {/* Action Date - Editable by assignee */}
          <div className="space-y-2">
            <Label htmlFor="actionDate">Action Date</Label>
            <Input
              id="actionDate"
              type="date"
              value={formData.actionDate}
              onChange={(e) => setFormData({ ...formData, actionDate: e.target.value })}
              readOnly={!isAssignee}
              className={!isAssignee ? "bg-muted/50" : ""}
            />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {isAssignee ? "Cancel" : "Close"}
            </Button>
            {isAssignee && (
              <Button type="submit">
                Save Actions
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
