import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { AlertTriangle, Bell, Clock, Eye } from "lucide-react";
import type { CAPA } from "./capa-form";

interface CAPANotificationsProps {
  capas: CAPA[];
  onViewCapa: (capa: CAPA) => void;
}

export function CAPANotifications({ capas, onViewCapa }: CAPANotificationsProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // CAPA yang overdue
  const overdueCAPAs = capas.filter((capa) => {
    if (capa.status === "closed") return false;
    const dueDate = new Date(capa.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
  });

  // CAPA yang mendekati deadline (dalam 3 hari)
  const upcomingCAPAs = capas.filter((capa) => {
    if (capa.status === "closed") return false;
    const dueDate = new Date(capa.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= 3;
  });

  // CAPA yang masih berstatus open (belum ditindaklanjuti)
  const openCAPAs = capas.filter((capa) => capa.status === "open");

  // CAPA dengan priority critical yang belum closed
  const criticalCAPAs = capas.filter(
    (capa) => capa.priority === "critical" && capa.status !== "closed"
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", { 
      day: "numeric",
      month: "short", 
      year: "numeric" 
    });
  };

  const getDaysOverdue = (dueDate: string) => {
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    const diffTime = today.getTime() - due.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const hasNotifications = overdueCAPAs.length > 0 || upcomingCAPAs.length > 0 || openCAPAs.length > 0 || criticalCAPAs.length > 0;

  if (!hasNotifications) {
    return (
      <Alert className="bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-900">
        <Bell className="size-4 text-green-600" />
        <AlertTitle className="text-green-900 dark:text-green-100">Tidak Ada Notifikasi</AlertTitle>
        <AlertDescription className="text-green-800 dark:text-green-200">
          Semua CAPA telah ditindaklanjuti dengan baik. Tidak ada tindakan yang memerlukan perhatian segera.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">
      {/* Critical Priority Alert */}
      {criticalCAPAs.length > 0 && (
        <Alert className="bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-900">
          <AlertTriangle className="size-4 text-red-600" />
          <AlertTitle className="text-red-900 dark:text-red-100">
            Prioritas Kritis - Perlu Perhatian Segera
          </AlertTitle>
          <AlertDescription className="text-red-800 dark:text-red-200">
            Terdapat {criticalCAPAs.length} CAPA dengan prioritas kritis yang memerlukan tindakan segera.
          </AlertDescription>
        </Alert>
      )}

      {/* Overdue Alert */}
      {overdueCAPAs.length > 0 && (
        <Card className="border-destructive bg-destructive/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="size-5" />
              CAPA Terlambat ({overdueCAPAs.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {overdueCAPAs.map((capa) => (
              <div
                key={capa.id}
                className="flex items-start justify-between gap-4 p-3 bg-background rounded-lg border border-destructive/20"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className="shrink-0">
                      {capa.id}
                    </Badge>
                    <Badge variant="destructive" className="shrink-0">
                      Terlambat {getDaysOverdue(capa.dueDate)} hari
                    </Badge>
                    {capa.priority === "critical" && (
                      <Badge variant="destructive" className="shrink-0">
                        Critical
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm truncate">{capa.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Jatuh tempo: {formatDate(capa.dueDate)} • PIC: {capa.assignedTo}
                  </p>
                </div>
                <Button size="sm" variant="outline" onClick={() => onViewCapa(capa)}>
                  <Eye className="size-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Upcoming Deadline Alert */}
      {upcomingCAPAs.length > 0 && (
        <Card className="border-orange-300 bg-orange-50 dark:bg-orange-950/20 dark:border-orange-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-900 dark:text-orange-100">
              <Clock className="size-5" />
              Mendekati Deadline ({upcomingCAPAs.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingCAPAs.map((capa) => (
              <div
                key={capa.id}
                className="flex items-start justify-between gap-4 p-3 bg-background rounded-lg border"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className="shrink-0">
                      {capa.id}
                    </Badge>
                    <Badge variant="secondary" className="shrink-0">
                      {getDaysUntilDue(capa.dueDate) === 0
                        ? "Hari ini"
                        : `${getDaysUntilDue(capa.dueDate)} hari lagi`}
                    </Badge>
                    {capa.priority === "high" && (
                      <Badge variant="default" className="shrink-0">
                        High
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm truncate">{capa.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Jatuh tempo: {formatDate(capa.dueDate)} • PIC: {capa.assignedTo}
                  </p>
                </div>
                <Button size="sm" variant="outline" onClick={() => onViewCapa(capa)}>
                  <Eye className="size-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Open CAPAs Alert */}
      {openCAPAs.length > 0 && (
        <Card className="border-yellow-300 bg-yellow-50 dark:bg-yellow-950/20 dark:border-yellow-900">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-900 dark:text-yellow-100">
              <Bell className="size-5" />
              Belum Ditindaklanjuti ({openCAPAs.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {openCAPAs.map((capa) => (
              <div
                key={capa.id}
                className="flex items-start justify-between gap-4 p-3 bg-background rounded-lg border"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className="shrink-0">
                      {capa.id}
                    </Badge>
                    <Badge variant="destructive" className="shrink-0">
                      Open
                    </Badge>
                    {capa.priority === "critical" && (
                      <Badge variant="destructive" className="shrink-0">
                        Critical
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm truncate">{capa.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Jatuh tempo: {formatDate(capa.dueDate)} • PIC: {capa.assignedTo}
                  </p>
                </div>
                <Button size="sm" variant="outline" onClick={() => onViewCapa(capa)}>
                  <Eye className="size-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
