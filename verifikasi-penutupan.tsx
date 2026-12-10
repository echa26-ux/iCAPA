import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Eye, CheckCircle2 } from "lucide-react";
import type { CAPA } from "./capa-form";
import { toast } from "sonner";

interface VerifikasiPenutupanProps {
  capas: CAPA[];
  onViewCapa: (capa: CAPA) => void;
  onUpdateStatus: (id: string, status: CAPA["status"]) => void;
  canEdit: boolean;
}

export function VerifikasiPenutupan({ capas, onViewCapa, onUpdateStatus, canEdit }: VerifikasiPenutupanProps) {
  const [verificationNotes, setVerificationNotes] = useState<{ [key: string]: string }>({});
  const [checklist, setChecklist] = useState<{ [key: string]: boolean[] }>({});

  // Filter CAPA yang siap untuk verifikasi (pending-review)
  const capasForVerification = capas.filter(
    (capa) => capa.status === "pending-review" || capa.status === "in-progress"
  );

  const checklistItems = [
    "Tindakan perbaikan telah dilaksanakan sepenuhnya",
    "Hasil tindakan telah diverifikasi dan efektif",
    "Dokumentasi lengkap dan sesuai prosedur",
    "Tidak ada temuan baru yang terkait",
    "Pelatihan/sosialisasi telah dilakukan (jika diperlukan)",
  ];

  const handleVerify = (capaId: string) => {
    const allChecked = checklist[capaId]?.every((item) => item === true);
    if (!allChecked) {
      toast.error("Verifikasi gagal", {
        description: "Harap lengkapi semua checklist sebelum menutup CAPA",
      });
      return;
    }

    onUpdateStatus(capaId, "closed");
    toast.success("CAPA berhasil ditutup", {
      description: `${capaId} telah diverifikasi dan ditutup`,
    });
  };

  const initializeChecklist = (capaId: string) => {
    if (!checklist[capaId]) {
      setChecklist({
        ...checklist,
        [capaId]: new Array(checklistItems.length).fill(false),
      });
    }
  };

  const updateChecklist = (capaId: string, index: number, value: boolean) => {
    const updated = [...(checklist[capaId] || new Array(checklistItems.length).fill(false))];
    updated[index] = value;
    setChecklist({ ...checklist, [capaId]: updated });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Verifikasi & Penutupan CAPA</h2>
        <p className="text-muted-foreground mt-1">
          Verifikasi efektivitas tindakan dan tutup CAPA yang telah selesai
        </p>
      </div>

      {capasForVerification.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">
              Tidak ada CAPA yang siap untuk verifikasi saat ini.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {capasForVerification.map((capa) => {
            initializeChecklist(capa.id);
            const capaChecklist = checklist[capa.id] || new Array(checklistItems.length).fill(false);
            const completedItems = capaChecklist.filter(Boolean).length;
            const progress = (completedItems / checklistItems.length) * 100;

            return (
              <Card key={capa.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{capa.id}</Badge>
                        <Badge variant={capa.status === "pending-review" ? "secondary" : "default"}>
                          {capa.status === "pending-review" ? "Pending Review" : "In Progress"}
                        </Badge>
                        <Badge variant={capa.priority === "critical" ? "destructive" : "default"}>
                          {capa.priority.charAt(0).toUpperCase() + capa.priority.slice(1)}
                        </Badge>
                      </div>
                      <CardTitle>{capa.title}</CardTitle>
                      <CardDescription>
                        PIC: {capa.assignedTo} • Due: {new Date(capa.dueDate).toLocaleDateString("id-ID")}
                      </CardDescription>
                    </div>
                    <Button size="sm" variant="outline" onClick={() => onViewCapa(capa)}>
                      <Eye className="size-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Action Plan */}
                  <div>
                    <Label className="text-muted-foreground">Rencana Tindakan</Label>
                    <p className="mt-1 text-sm whitespace-pre-wrap">{capa.actionPlan}</p>
                  </div>

                  {/* Verification Checklist */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Checklist Verifikasi</Label>
                      <span className="text-sm text-muted-foreground">
                        {completedItems} / {checklistItems.length} selesai
                      </span>
                    </div>
                    <div className="space-y-3">
                      {checklistItems.map((item, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                          <Checkbox
                            id={`${capa.id}-check-${index}`}
                            checked={capaChecklist[index] || false}
                            onCheckedChange={(checked) =>
                              updateChecklist(capa.id, index, checked as boolean)
                            }
                            disabled={!canEdit}
                          />
                          <Label
                            htmlFor={`${capa.id}-check-${index}`}
                            className="text-sm cursor-pointer flex-1"
                          >
                            {item}
                          </Label>
                        </div>
                      ))}
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Verification Notes */}
                  <div className="space-y-2">
                    <Label htmlFor={`notes-${capa.id}`}>Catatan Verifikasi</Label>
                    <Textarea
                      id={`notes-${capa.id}`}
                      value={verificationNotes[capa.id] || ""}
                      onChange={(e) =>
                        setVerificationNotes({ ...verificationNotes, [capa.id]: e.target.value })
                      }
                      placeholder="Tambahkan catatan hasil verifikasi..."
                      rows={3}
                      disabled={!canEdit}
                    />
                  </div>

                  {/* Action Buttons */}
                  {canEdit && (
                    <div className="flex justify-end gap-2 pt-4 border-t">
                      <Button
                        variant="outline"
                        onClick={() => onUpdateStatus(capa.id, "in-progress")}
                      >
                        Kembalikan ke In Progress
                      </Button>
                      <Button
                        onClick={() => handleVerify(capa.id)}
                        disabled={progress < 100}
                      >
                        <CheckCircle2 className="size-4 mr-2" />
                        Verifikasi & Tutup CAPA
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
