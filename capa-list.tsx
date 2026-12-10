import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Eye, Pencil, Trash2 } from "lucide-react";
import type { CAPA } from "./capa-form";

interface CAPAListProps {
  capas: CAPA[];
  onView: (capa: CAPA) => void;
  onEdit: (capa: CAPA) => void;
  onDelete: (id: string) => void;
  canEdit?: boolean;
  canDelete?: boolean;
}

export function CAPAList({ capas, onView, onEdit, onDelete, canEdit = true, canDelete = true }: CAPAListProps) {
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const isOverdue = (dueDate: string, status: string) => {
    if (status === "closed") return false;
    return new Date(dueDate) < new Date();
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {capas.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                No CAPA records found. Create your first one to get started.
              </TableCell>
            </TableRow>
          ) : (
            capas.map((capa) => (
              <TableRow key={capa.id}>
                <TableCell>{capa.id}</TableCell>
                <TableCell>
                  <div className="max-w-xs truncate">{capa.title}</div>
                </TableCell>
                <TableCell>
                  <Badge variant={capa.type === "corrective" ? "default" : "secondary"}>
                    {capa.type === "corrective" ? "Corrective" : "Preventive"}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={getPriorityColor(capa.priority)}>
                    {capa.priority.charAt(0).toUpperCase() + capa.priority.slice(1)}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusColor(capa.status)}>
                    {capa.status
                      .split("-")
                      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(" ")}
                  </Badge>
                </TableCell>
                <TableCell>{capa.assignedTo}</TableCell>
                <TableCell>
                  <span className={isOverdue(capa.dueDate, capa.status) ? "text-destructive" : ""}>
                    {formatDate(capa.dueDate)}
                    {isOverdue(capa.dueDate, capa.status) && " (Overdue)"}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => onView(capa)}>
                      <Eye className="size-4" />
                    </Button>
                    {canEdit && (
                      <Button size="sm" variant="ghost" onClick={() => onEdit(capa)}>
                        <Pencil className="size-4" />
                      </Button>
                    )}
                    {canDelete && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onDelete(capa.id)}
                      >
                        <Trash2 className="size-4 text-destructive" />
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}