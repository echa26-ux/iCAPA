import { useState, useMemo } from "react";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Plus, FileText, LogOut, User as UserIcon } from "lucide-react";
import { CAPAForm, type CAPA } from "./components/capa-form";
import { CAPAList } from "./components/capa-list";
import { CAPADetails } from "./components/capa-details";
import { CAPADashboard } from "./components/capa-dashboard";
import { CAPAFilters } from "./components/capa-filters";
import { CAPANotifications } from "./components/capa-notifications";
import { CAPANavigation, type MenuItem } from "./components/capa-navigation";
import { AnalisisAkarMasalah } from "./components/analisis-akar-masalah";
import { VerifikasiPenutupan } from "./components/verifikasi-penutupan";
import { LaporanArsip } from "./components/laporan-arsip";
import { MasterData } from "./components/master-data";
import { Login, type User } from "./components/login";
import { toast } from "sonner";
import { Toaster } from "./components/ui/sonner";
import { Badge } from "./components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./components/ui/dropdown-menu";

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeMenuItem, setActiveMenuItem] = useState<MenuItem>("dashboard");
  const [capas, setCapas] = useState<CAPA[]>([
    {
      id: "CAPA-001",
      title: "Jahitan tidak rapi pada celana jeans batch #JN-2405",
      type: "corrective",
      description: "Ditemukan 15 pcs celana jeans dari batch #JN-2405 dengan jahitan tidak rapi pada bagian side seam dan back pocket. Jahitan putus-putus, tidak lurus, dan ada benang yang menjuntai. Quality inspection menemukan masalah ini pada final checking sebelum packing.",
      rootCause: "Mesin jahit #3 dan #5 mengalami tension benang tidak stabil. Operator tidak melakukan pengecekan rutin setting mesin sebelum memulai produksi. SOP maintenance mesin tidak dijalankan dengan konsisten.",
      actionPlan: "1. Service dan kalibrasi mesin jahit #3 dan #5\n2. Re-check seluruh batch #JN-2405\n3. Rework jahitan yang tidak sesuai standar\n4. Update checklist pre-production untuk operator\n5. Training ulang operator tentang quality standard jahitan",
      suggestedAction: "Lakukan service mesin jahit yang bermasalah, rework produk reject, dan implementasi checklist pre-production yang lebih ketat.",
      intermediateAction: "Semua produk dari mesin #3 dan #5 diisolasi untuk inspeksi ulang. Produksi sementara dialihkan ke mesin lain yang sudah dikalibrasi.",
      correctiveAction: "Mesin jahit #3 dan #5 sudah di-service dan dikalibrasi ulang. 15 pcs reject telah di-rework dan lulus QC inspection. Implementasi checklist pre-production untuk semua operator.",
      preventiveAction: "Dibuat jadwal maintenance rutin mingguan untuk semua mesin jahit. Training quality awareness untuk operator dan supervisor. SOP visual control dipasang di setiap workstation.",
      actionDate: "2024-12-15",
      assignedTo: "Siti Nurhaliza",
      issuedBy: "Budi Wijaya",
      priority: "high",
      status: "in-progress",
      dateCreated: "2024-12-01",
      dueDate: "2024-12-20",
    },
    {
      id: "CAPA-002",
      title: "Warna jeans tidak sesuai standar pada batch #JN-2408",
      type: "corrective",
      description: "Batch celana jeans #JN-2408 (200 pcs) memiliki warna yang tidak match dengan approved sample. Warna terlalu terang/pudar, tidak sesuai dengan shade card yang disetujui buyer. Masalah terdeteksi saat final inspection sebelum shipment.",
      rootCause: "",
      actionPlan: "1. Isolasi seluruh batch #JN-2408\n2. Investigasi proses dyeing - cek dyeing recipe dan parameter mesin\n3. Sample comparison dengan approved sample\n4. Koordinasi dengan supplier fabric untuk proses re-dyeing atau claim\n5. Review dan update color matching procedure",
      suggestedAction: "Investigasi root cause di proses dyeing, koordinasi dengan fabric supplier untuk solusi re-dyeing atau replacement, update SOP color matching.",
      assignedTo: "Ahmad Santoso",
      issuedBy: "Siti Nurhaliza",
      priority: "critical",
      status: "open",
      dateCreated: "2024-12-05",
      dueDate: "2024-12-12",
    },
    {
      id: "CAPA-003",
      title: "Kancing lepas pada kemeja batch #KM-1156",
      type: "corrective",
      description: "Quality inspection menemukan 8 pcs kemeja dari batch #KM-1156 dengan kancing yang mudah lepas atau jahitan kancing tidak kuat. Beberapa kancing bahkan sudah lepas saat handling. Hal ini berpotensi menyebabkan komplain buyer dan reject.",
      rootCause: "",
      actionPlan: "1. Inspeksi ulang seluruh batch #KM-1156 untuk kancing lepas/tidak kuat\n2. Cek kualitas thread yang digunakan untuk jahit kancing\n3. Evaluasi setting mesin button attach - tension dan stitch count\n4. Re-attach semua kancing yang tidak memenuhi standar\n5. Training operator button attach tentang quality standard",
      suggestedAction: "Inspeksi dan rework seluruh batch, evaluasi mesin button attach dan kualitas thread, training operator untuk memastikan kancing terpasang dengan kuat sesuai standar.",
      assignedTo: "Budi Wijaya",
      issuedBy: "Siti Nurhaliza",
      priority: "high",
      status: "pending-review",
      dateCreated: "2024-11-28",
      dueDate: "2024-12-10",
    },
    {
      id: "CAPA-004",
      title: "Ukuran tidak sesuai spec pada kaos polo batch #PL-3389",
      type: "corrective",
      description: "Ditemukan perbedaan ukuran signifikan pada kaos polo size M batch #PL-3389. Measurement check menunjukkan chest width 2 cm lebih kecil dari spec dan length 3 cm lebih panjang dari tolerance limit yang diijinkan. Total 45 pcs dari sample 100 pcs tidak memenuhi size spec.",
      rootCause: "",
      actionPlan: "1. Segregasi dan measurement check seluruh batch #PL-3389\n2. Investigasi pattern cutting dan spreading process\n3. Cek fabric shrinkage dari washing test\n4. Evaluasi grading size chart\n5. Rework atau downgrade produk yang tidak sesuai spec",
      suggestedAction: "Measurement seluruh batch, investigasi di pattern dan fabric shrinkage, rework/downgrade produk reject, update size spec jika diperlukan.",
      assignedTo: "Ahmad Santoso",
      issuedBy: "Budi Wijaya",
      priority: "critical",
      status: "open",
      dateCreated: "2024-12-03",
      dueDate: "2024-12-15",
    },
    {
      id: "CAPA-005",
      title: "Noda minyak pada kain batch #FB-7721",
      type: "corrective",
      description: "Inspeksi incoming fabric menemukan noda minyak pada kain cotton batch #FB-7721 dari supplier PT Tekstil Jaya. Noda tersebar di beberapa roll dengan total area defect sekitar 12 meter persegi. Fabric belum masuk produksi.",
      rootCause: "",
      actionPlan: "1. Isolasi dan quarantine seluruh batch #FB-7721\n2. Dokumentasi photo defect untuk claim ke supplier\n3. Request replacement atau credit note ke supplier\n4. Update incoming inspection procedure untuk oil stain detection\n5. Koordinasi dengan purchasing untuk supplier evaluation",
      suggestedAction: "Isolasi material defect, dokumentasi untuk claim supplier, update inspection procedure, dan supplier evaluation.",
      assignedTo: "Siti Nurhaliza",
      issuedBy: "Ahmad Santoso",
      priority: "medium",
      status: "in-progress",
      dateCreated: "2024-12-06",
      dueDate: "2024-12-18",
    },
    {
      id: "CAPA-006",
      title: "Implementasi color fastness test untuk semua fabric",
      type: "preventive",
      description: "Untuk mencegah masalah luntur warna yang pernah terjadi sebelumnya, perlu diimplementasikan prosedur color fastness test (washing, rubbing, light fastness) untuk semua incoming fabric sebelum masuk produksi.",
      rootCause: "",
      actionPlan: "1. Procurement alat color fastness test (crockmeter, washing machine test)\n2. Buat SOP color fastness testing\n3. Training QC team untuk testing procedure\n4. Integrasi testing ke dalam incoming inspection workflow\n5. Setup acceptance criteria dan reporting system",
      suggestedAction: "Setup lab testing equipment, buat SOP, training team, dan implementasi color fastness test sebagai mandatory incoming inspection.",
      assignedTo: "Budi Wijaya",
      issuedBy: "Siti Nurhaliza",
      priority: "medium",
      status: "open",
      dateCreated: "2024-12-08",
      dueDate: "2025-01-20",
    },
    {
      id: "CAPA-007",
      title: "Print placement tidak sesuai pada t-shirt batch #TS-9043",
      type: "corrective",
      description: "Quality check menemukan 22 pcs t-shirt dengan posisi print/sablon tidak sesuai artwork placement guide. Print bergeser 2-3 cm dari center chest position yang seharusnya. Beberapa print juga terpotong karena terlalu dekat dengan side seam.",
      rootCause: "Template print tidak di-update sesuai dengan size grading terbaru. Operator printing tidak melakukan pengecekan first piece approval sebelum produksi massal. Marking guide pada template sudah pudar/tidak jelas.",
      actionPlan: "1. Stop produksi printing untuk batch ini\n2. Re-check seluruh batch untuk print placement\n3. Update template printing untuk semua size\n4. Buat clear marking guide dengan permanent marker\n5. Implementasi first piece approval mandatory untuk setiap batch\n6. Training operator printing tentang placement standard",
      suggestedAction: "Update template printing, implementasi first piece approval, training operator, dan rework produk yang tidak sesuai placement standard.",
      intermediateAction: "Produksi printing dihentikan sementara. Semua template sedang di-update dengan marking guide yang jelas untuk setiap size.",
      correctiveAction: "Template printing sudah di-update dan dilengkapi marking guide permanent. First piece approval sudah diimplementasi. 22 pcs reject di-screen ulang dengan placement yang benar.",
      preventiveAction: "SOP first piece approval untuk printing dibuat dan diterapkan. Visual guide placement dipasang di area printing. Monthly check template condition.",
      actionDate: "2024-12-11",
      assignedTo: "Ahmad Santoso",
      issuedBy: "Siti Nurhaliza",
      priority: "high",
      status: "in-progress",
      dateCreated: "2024-12-02",
      dueDate: "2024-12-16",
    },
  ]);

  const [formOpen, setFormOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [editingCapa, setEditingCapa] = useState<CAPA | undefined>(undefined);
  const [selectedCapa, setSelectedCapa] = useState<CAPA | null>(null);

  // Filter states
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const handleCreateCapa = (newCapa: Omit<CAPA, "id" | "dateCreated">) => {
    const id = `CAPA-${String(capas.length + 1).padStart(3, "0")}`;
    const dateCreated = new Date().toISOString().split("T")[0];
    const capa: CAPA = { ...newCapa, id, dateCreated };
    setCapas([...capas, capa]);
    toast.success("CAPA created successfully", {
      description: `${id} has been added to the system.`,
    });
  };

  const handleEditCapa = (updatedCapa: Omit<CAPA, "id" | "dateCreated">) => {
    if (!editingCapa) return;
    const updated = capas.map((c) =>
      c.id === editingCapa.id ? { ...updatedCapa, id: editingCapa.id, dateCreated: editingCapa.dateCreated } : c
    );
    setCapas(updated);
    setEditingCapa(undefined);
    toast.success("CAPA updated successfully", {
      description: `${editingCapa.id} has been updated.`,
    });
  };

  const handleDeleteCapa = (id: string) => {
    setCapas(capas.filter((c) => c.id !== id));
    toast.success("CAPA deleted", {
      description: `${id} has been removed from the system.`,
    });
  };

  const handleViewCapa = (capa: CAPA) => {
    setSelectedCapa(capa);
    setDetailsOpen(true);
  };

  const handleEditClick = (capa: CAPA) => {
    setEditingCapa(capa);
    setFormOpen(true);
  };

  const handleFormClose = () => {
    setFormOpen(false);
    setEditingCapa(undefined);
  };

  // Filter CAPAs
  const filteredCapas = useMemo(() => {
    return capas.filter((capa) => {
      const matchesSearch =
        search === "" ||
        capa.title.toLowerCase().includes(search.toLowerCase()) ||
        capa.id.toLowerCase().includes(search.toLowerCase()) ||
        capa.description.toLowerCase().includes(search.toLowerCase()) ||
        capa.assignedTo.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = statusFilter === "all" || capa.status === statusFilter;
      const matchesPriority = priorityFilter === "all" || capa.priority === priorityFilter;
      const matchesType = typeFilter === "all" || capa.type === typeFilter;

      return matchesSearch && matchesStatus && matchesPriority && matchesType;
    });
  }, [capas, search, statusFilter, priorityFilter, typeFilter]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    toast.success("Logout berhasil", {
      description: "Anda telah keluar dari sistem.",
    });
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "operator":
        return <Badge variant="secondary">Operator QC</Badge>;
      case "supervisor":
        return <Badge variant="default">Supervisor QC</Badge>;
      case "admin":
        return <Badge variant="destructive">Super Admin</Badge>;
    }
  };

  // Check permissions
  const canCreate = currentUser?.role !== "operator";
  const canEdit = currentUser?.role !== "operator";
  const canDelete = currentUser?.role === "admin";

  const handleNavigate = (item: MenuItem) => {
    setActiveMenuItem(item);
    if (item === "laporan-baru") {
      setFormOpen(true);
    }
  };

  const handleUpdateStatus = (id: string, status: CAPA["status"]) => {
    const updated = capas.map((c) =>
      c.id === id ? { ...c, status, dateCompleted: status === "closed" ? new Date().toISOString().split("T")[0] : c.dateCompleted } : c
    );
    setCapas(updated);
  };

  const handleUpdateCapa = (capaId: string, updates: Partial<CAPA>) => {
    const updated = capas.map((c) =>
      c.id === capaId ? { ...c, ...updates } : c
    );
    setCapas(updated);
  };

  // Calculate notification count
  const notificationCount = capas.filter((capa) => {
    if (capa.status === "closed") return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(capa.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today || capa.status === "open" || capa.priority === "critical";
  }).length;

  // If not logged in, show login screen
  if (!currentUser) {
    return (
      <>
        <Toaster />
        <Login onLogin={handleLogin} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      <div className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <FileText className="size-8" />
                <h1>iCAPA</h1>
              </div>
              <p className="text-muted-foreground mt-1">
                Integrated Corrective and Preventive Action
              </p>
            </div>
            <div className="flex items-center gap-4">
              {canCreate && (
                <Button onClick={() => setFormOpen(true)}>
                  <Plus className="size-4 mr-2" />
                  New CAPA
                </Button>
              )}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <UserIcon className="size-4 mr-2" />
                    {currentUser.name}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <div className="px-2 py-2">
                    <p className="text-sm">{currentUser.name}</p>
                    <p className="text-xs text-muted-foreground">@{currentUser.username}</p>
                    <div className="mt-2">{getRoleBadge(currentUser.role)}</div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="size-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex h-[calc(100vh-10rem)]">
          {/* Sidebar Navigation */}
          <CAPANavigation
            activeItem={activeMenuItem}
            onNavigate={handleNavigate}
            userRole={currentUser.role}
            notificationCount={notificationCount}
          />

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-6 py-6">
              {activeMenuItem === "dashboard" && (
                <div className="space-y-6">
                  <CAPANotifications capas={capas} onViewCapa={handleViewCapa} />
                  <CAPADashboard capas={capas} />
                  <div>
                    <h2 className="mb-4">Recent CAPAs</h2>
                    <CAPAList
                      capas={capas.slice(0, 5)}
                      onView={handleViewCapa}
                      onEdit={handleEditClick}
                      onDelete={handleDeleteCapa}
                      canEdit={canEdit}
                      canDelete={canDelete}
                    />
                  </div>
                </div>
              )}

              {activeMenuItem === "daftar-laporan" && (
                <div className="space-y-6">
                  <div>
                    <h2>Daftar Laporan Ketidaksesuaian</h2>
                    <p className="text-muted-foreground mt-1">
                      Semua laporan CAPA dalam sistem
                    </p>
                  </div>
                  <CAPAFilters
                    search={search}
                    onSearchChange={setSearch}
                    statusFilter={statusFilter}
                    onStatusFilterChange={setStatusFilter}
                    priorityFilter={priorityFilter}
                    onPriorityFilterChange={setPriorityFilter}
                    typeFilter={typeFilter}
                    onTypeFilterChange={setTypeFilter}
                  />
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-sm text-muted-foreground">
                        Showing {filteredCapas.length} of {capas.length} CAPAs
                      </p>
                    </div>
                    <CAPAList
                      capas={filteredCapas}
                      onView={handleViewCapa}
                      onEdit={handleEditClick}
                      onDelete={handleDeleteCapa}
                      canEdit={canEdit}
                      canDelete={canDelete}
                    />
                  </div>
                </div>
              )}

              {activeMenuItem === "analisis-akar" && (
                <AnalisisAkarMasalah
                  capas={capas}
                  onViewCapa={handleViewCapa}
                  canEdit={canEdit}
                  currentUser={currentUser}
                  onUpdateCapa={handleUpdateCapa}
                />
              )}

              {activeMenuItem === "rencana-tindakan" && (
                <div className="space-y-6">
                  <div>
                    <h2>Rencana Tindakan CAPA</h2>
                    <p className="text-muted-foreground mt-1">
                      Kelola rencana tindakan untuk setiap CAPA
                    </p>
                  </div>
                  <CAPAList
                    capas={capas.filter((c) => c.status !== "closed")}
                    onView={handleViewCapa}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteCapa}
                    canEdit={canEdit}
                    canDelete={canDelete}
                  />
                </div>
              )}

              {activeMenuItem === "verifikasi" && (
                <VerifikasiPenutupan
                  capas={capas}
                  onViewCapa={handleViewCapa}
                  onUpdateStatus={handleUpdateStatus}
                  canEdit={canEdit}
                />
              )}

              {activeMenuItem === "laporan-arsip" && (
                <LaporanArsip capas={capas} />
              )}

              {activeMenuItem === "master-data" && currentUser.role === "admin" && (
                <MasterData />
              )}
            </div>
          </div>
        </div>
      </div>

      {canCreate && (
        <CAPAForm
          open={formOpen}
          onOpenChange={handleFormClose}
          onSubmit={editingCapa ? handleEditCapa : handleCreateCapa}
          editingCapa={editingCapa}
        />
      )}

      <CAPADetails capa={selectedCapa} open={detailsOpen} onOpenChange={setDetailsOpen} />
    </div>
  );
}