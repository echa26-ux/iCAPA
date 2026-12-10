import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";

export type AnalysisType = "laporan_ketidaksesuaian" | "intermediate_action" | "corrective_action" | "preventive_action";

interface AnalisisFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  type: AnalysisType;
  capas: any[];
  onSave: (data: AnalysisFormData) => void;
}

export interface AnalysisFormData {
  type: AnalysisType;
  capaId: string;
  title: string;
  description: string;
  rootCause?: string;
  action: string;
  assignedTo: string;
  dueDate: string;
  priority: "low" | "medium" | "high" | "critical";
  analysisMethod?: string;
}

export function AnalisisFormDialog({ isOpen, onClose, type, capas, onSave }: AnalisisFormDialogProps) {
  const [formData, setFormData] = useState<Partial<AnalysisFormData>>({
    type: type || "laporan_ketidaksesuaian",
    priority: "medium",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.capaId || !formData.title || !formData.description || !formData.action || !formData.assignedTo || !formData.dueDate) {
      return;
    }
    onSave(formData as AnalysisFormData);
    onClose();
    setFormData({ type: type || "laporan_ketidaksesuaian", priority: "medium" });
  };

  const getTitle = () => {
    switch (type) {
      case "laporan_ketidaksesuaian":
        return "Laporan Ketidaksesuaian";
      case "intermediate_action":
        return "Intermediate Action";
      case "corrective_action":
        return "Corrective Action";
      case "preventive_action":
        return "Preventive Action";
      default:
        return "Form Analisis";
    }
  };

  const getDescription = () => {
    switch (type) {
      case "laporan_ketidaksesuaian":
        return "Buat laporan ketidaksesuaian yang akan dianalisis";
      case "intermediate_action":
        return "Tentukan tindakan sementara untuk mengatasi masalah";
      case "corrective_action":
        return "Buat rencana tindakan korektif untuk memperbaiki masalah";
      case "preventive_action":
        return "Buat rencana tindakan preventif untuk mencegah masalah";
      default:
        return "Lengkapi form analisis berikut";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {getTitle()}
            {type && (
              <Badge variant={type === "corrective_action" ? "default" : type === "preventive_action" ? "secondary" : "outline"}>
                {type}
              </Badge>
            )}
          </DialogTitle>
          <DialogDescription>{getDescription()}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="capaId">CAPA ID</Label>
              <Select
                value={formData.capaId}
                onValueChange={(value) => setFormData({ ...formData, capaId: value })}
              >
                <SelectTrigger id="capaId">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {capas.map((capa) => (
                    <SelectItem key={capa.id} value={capa.id}>
                      {capa.id}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Prioritas</Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => setFormData({ ...formData, priority: value as any })}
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
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Judul</Label>
            <Input
              id="title"
              value={formData.title || ""}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Deskripsi singkat masalah atau tindakan"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Deskripsi Lengkap</Label>
            <Textarea
              id="description"
              value={formData.description || ""}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Jelaskan detail masalah atau tindakan yang akan dilakukan"
              rows={4}
              required
            />
          </div>

          {type !== "laporan_ketidaksesuaian" && (
            <div className="space-y-2">
              <Label htmlFor="rootCause">Akar Penyebab Masalah</Label>
              <Textarea
                id="rootCause"
                value={formData.rootCause || ""}
                onChange={(e) => setFormData({ ...formData, rootCause: e.target.value })}
                placeholder="Identifikasi akar penyebab menggunakan 5 Why, Fishbone, dll"
                rows={3}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="action">
              {type === "intermediate_action" ? "Tindakan Sementara" : 
               type === "corrective_action" ? "Rencana Tindakan Korektif" :
               type === "preventive_action" ? "Rencana Tindakan Preventif" :
               "Rencana Tindakan"}
            </Label>
            <Textarea
              id="action"
              value={formData.action || ""}
              onChange={(e) => setFormData({ ...formData, action: e.target.value })}
              placeholder="Detail langkah-langkah yang akan dilakukan"
              rows={5}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="assignedTo">PIC (Person In Charge)</Label>
              <Input
                id="assignedTo"
                value={formData.assignedTo || ""}
                onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}
                placeholder="Nama penanggung jawab"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dueDate">Target Selesai</Label>
              <Input
                id="dueDate"
                type="date"
                value={formData.dueDate || ""}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onClose()}>
              Batal
            </Button>
            <Button type="submit">Simpan</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}