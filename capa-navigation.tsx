import { useState } from "react";
import { cn } from "./ui/utils";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import {
  LayoutDashboard,
  AlertCircle,
  Search,
  ClipboardList,
  CheckCircle2,
  FileText,
  Settings,
  ChevronRight,
  Plus,
  List,
} from "lucide-react";
import type { UserRole } from "./login";

export type MenuItem = 
  | "dashboard"
  | "laporan-baru"
  | "daftar-laporan"
  | "analisis-akar"
  | "rencana-tindakan"
  | "verifikasi"
  | "laporan-arsip"
  | "master-data";

interface NavigationProps {
  activeItem: MenuItem;
  onNavigate: (item: MenuItem) => void;
  userRole: UserRole;
  notificationCount?: number;
}

export function CAPANavigation({ activeItem, onNavigate, userRole, notificationCount = 0 }: NavigationProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(["laporan"]);

  const toggleSection = (section: string) => {
    if (expandedSections.includes(section)) {
      setExpandedSections(expandedSections.filter((s) => s !== section));
    } else {
      setExpandedSections([...expandedSections, section]);
    }
  };

  const NavItem = ({
    icon: Icon,
    label,
    value,
    badge,
    indent = false,
    isChild = false,
  }: {
    icon: any;
    label: string;
    value: MenuItem;
    badge?: number;
    indent?: boolean;
    isChild?: boolean;
  }) => (
    <div className={cn("relative", isChild && "ml-4")}>
      {isChild && (
        <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
      )}
      <Button
        variant="ghost"
        className={cn(
          "w-full justify-start gap-3 h-auto py-2.5 px-3 rounded-md",
          isChild && "pl-6",
          activeItem === value && "bg-accent text-accent-foreground font-medium"
        )}
        onClick={() => onNavigate(value)}
      >
        {isChild && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-px bg-border" />
        )}
        <Icon className={cn("size-4 shrink-0", activeItem === value && "text-primary")} />
        <span className="flex-1 text-left text-sm">{label}</span>
        {badge !== undefined && badge > 0 && (
          <Badge variant="destructive" className="ml-auto h-5 px-1.5 text-xs">
            {badge}
          </Badge>
        )}
      </Button>
    </div>
  );

  const SectionHeader = ({
    icon: Icon,
    label,
    section,
    badge,
  }: {
    icon: any;
    label: string;
    section: string;
    badge?: number;
  }) => {
    const isExpanded = expandedSections.includes(section);
    return (
      <Button
        variant="ghost"
        className={cn(
          "w-full justify-start gap-3 h-auto py-2.5 px-3 rounded-md hover:bg-accent/50",
          isExpanded && "bg-accent/30"
        )}
        onClick={() => toggleSection(section)}
      >
        <ChevronRight
          className={cn(
            "size-4 shrink-0 transition-transform text-muted-foreground",
            isExpanded && "rotate-90"
          )}
        />
        <Icon className="size-4 shrink-0" />
        <span className="flex-1 text-left text-sm font-medium">{label}</span>
        {badge !== undefined && badge > 0 && (
          <Badge variant="destructive" className="h-5 px-1.5 text-xs">{badge}</Badge>
        )}
      </Button>
    );
  };

  return (
    <div className="w-64 border-r bg-background h-full overflow-y-auto">
      <div className="p-4 space-y-2">
        {/* Dashboard */}
        <div className="space-y-1">
          <NavItem
            icon={LayoutDashboard}
            label="Dashboard"
            value="dashboard"
            badge={notificationCount}
          />
        </div>

        <Separator className="my-3" />

        <div className="space-y-1">
          <div className="px-3 pb-2 pt-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
              Manajemen CAPA
            </p>
          </div>

          {/* Laporan Ketidaksesuaian */}
          <div className="space-y-1">
            <SectionHeader
              icon={AlertCircle}
              label="Laporan Ketidaksesuaian"
              section="laporan"
            />
            {expandedSections.includes("laporan") && (
              <div className="space-y-1 pb-1">
                {userRole !== "operator" && (
                  <NavItem
                    icon={Plus}
                    label="Tambah Laporan Baru"
                    value="laporan-baru"
                    isChild
                  />
                )}
                <NavItem
                  icon={List}
                  label="Daftar Laporan"
                  value="daftar-laporan"
                  isChild
                />
              </div>
            )}
          </div>

          {/* Action terhadap Issue */}
          <NavItem
            icon={Search}
            label="Action terhadap Issue"
            value="analisis-akar"
          />

          {/* Rencana Tindakan CAPA */}
          <NavItem
            icon={ClipboardList}
            label="Rencana Tindakan CAPA"
            value="rencana-tindakan"
          />

          {/* Verifikasi & Penutupan */}
          <NavItem
            icon={CheckCircle2}
            label="Verifikasi & Penutupan"
            value="verifikasi"
          />

          {/* Laporan & Arsip */}
          <NavItem
            icon={FileText}
            label="Laporan & Arsip"
            value="laporan-arsip"
          />

          {/* Master Data - Only for Admin */}
          {userRole === "admin" && (
            <>
              <Separator className="my-3" />
              <div className="px-3 pb-2 pt-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
                  Administrasi
                </p>
              </div>
              <NavItem
                icon={Settings}
                label="Master Data"
                value="master-data"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}