import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { AlertTriangle, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import type { CAPA } from "./capa-form";

interface CAPADashboardProps {
  capas: CAPA[];
}

export function CAPADashboard({ capas }: CAPADashboardProps) {
  const stats = {
    total: capas.length,
    open: capas.filter((c) => c.status === "open").length,
    inProgress: capas.filter((c) => c.status === "in-progress").length,
    closed: capas.filter((c) => c.status === "closed").length,
    overdue: capas.filter(
      (c) => c.status !== "closed" && new Date(c.dueDate) < new Date()
    ).length,
    critical: capas.filter((c) => c.priority === "critical" && c.status !== "closed")
      .length,
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle>Total CAPAs</CardTitle>
          <TrendingUp className="size-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl">{stats.total}</div>
          <p className="text-xs text-muted-foreground mt-1">
            All corrective & preventive actions
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle>Open</CardTitle>
          <AlertTriangle className="size-4 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl">{stats.open}</div>
          <p className="text-xs text-muted-foreground mt-1">Awaiting action</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle>In Progress</CardTitle>
          <Clock className="size-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl">{stats.inProgress}</div>
          <p className="text-xs text-muted-foreground mt-1">Currently being addressed</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle>Closed</CardTitle>
          <CheckCircle2 className="size-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl">{stats.closed}</div>
          <p className="text-xs text-muted-foreground mt-1">Completed actions</p>
        </CardContent>
      </Card>

      {stats.overdue > 0 && (
        <Card className="border-destructive">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Overdue</CardTitle>
            <AlertTriangle className="size-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-destructive">{stats.overdue}</div>
            <p className="text-xs text-muted-foreground mt-1">Past due date</p>
          </CardContent>
        </Card>
      )}

      {stats.critical > 0 && (
        <Card className="border-destructive">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle>Critical Priority</CardTitle>
            <AlertTriangle className="size-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-destructive">{stats.critical}</div>
            <p className="text-xs text-muted-foreground mt-1">Requires immediate attention</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
