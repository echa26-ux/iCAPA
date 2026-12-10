import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Download, FileText, TrendingUp, PieChart, Calendar } from "lucide-react";
import type { CAPA } from "./capa-form";
import { toast } from "sonner";

interface LaporanArsipProps {
  capas: CAPA[];
}

export function LaporanArsip({ capas }: LaporanArsipProps) {
  const [monthlyReportOpen, setMonthlyReportOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
  const [selectedMonthFrom, setSelectedMonthFrom] = useState("1");
  const [selectedMonthTo, setSelectedMonthTo] = useState("12");

  const closedCAPAs = capas.filter((capa) => capa.status === "closed");

  const stats = {
    totalClosed: closedCAPAs.length,
    thisMonth: closedCAPAs.filter((capa) => {
      const completedDate = new Date(capa.dateCompleted || capa.dueDate);
      const now = new Date();
      return (
        completedDate.getMonth() === now.getMonth() &&
        completedDate.getFullYear() === now.getFullYear()
      );
    }).length,
    corrective: closedCAPAs.filter((capa) => capa.type === "corrective").length,
    preventive: closedCAPAs.filter((capa) => capa.type === "preventive").length,
  };

  const handleDownloadReport = (type: string) => {
    toast.success("Laporan sedang diunduh", {
      description: `Laporan ${type} akan segera tersedia`,
    });
  };

  const handleDownloadMonthlyReport = () => {
    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const monthFrom = months[parseInt(selectedMonthFrom) - 1];
    const monthTo = months[parseInt(selectedMonthTo) - 1];

    toast.success("Laporan Bulanan sedang diunduh", {
      description: `Laporan periode ${monthFrom} - ${monthTo} ${selectedYear} akan segera tersedia`,
    });
    setMonthlyReportOpen(false);
  };

  // Generate year options (current year and 5 years back)
  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 6 }, (_, i) => currentYear - i);

  const monthOptions = [
    { value: "1", label: "Januari" },
    { value: "2", label: "Februari" },
    { value: "3", label: "Maret" },
    { value: "4", label: "April" },
    { value: "5", label: "Mei" },
    { value: "6", label: "Juni" },
    { value: "7", label: "Juli" },
    { value: "8", label: "Agustus" },
    { value: "9", label: "September" },
    { value: "10", label: "Oktober" },
    { value: "11", label: "November" },
    { value: "12", label: "Desember" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2>Laporan & Arsip</h2>
        <p className="text-muted-foreground mt-1">
          Lihat statistik, laporan, dan arsip CAPA yang telah selesai
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <FileText className="size-4" />
              Total Closed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">{stats.totalClosed}</div>
            <p className="text-xs text-muted-foreground mt-1">
              CAPA yang telah diselesaikan
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="size-4" />
              Bulan Ini
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">{stats.thisMonth}</div>
            <p className="text-xs text-muted-foreground mt-1">
              CAPA diselesaikan bulan ini
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <PieChart className="size-4" />
              Corrective
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">{stats.corrective}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Tindakan korektif
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <PieChart className="size-4" />
              Preventive
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl">{stats.preventive}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Tindakan preventif
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Report Downloads */}
      <Card>
        <CardHeader>
          <CardTitle>Download Laporan</CardTitle>
          <CardDescription>
            Unduh laporan CAPA dalam berbagai format
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="justify-start h-auto py-4"
              onClick={() => setMonthlyReportOpen(true)}
            >
              <div className="flex items-center gap-3 w-full">
                <Calendar className="size-5" />
                <div className="text-left">
                  <div>Laporan Bulanan</div>
                  <div className="text-xs text-muted-foreground">
                    Pilih rentang bulan dan tahun
                  </div>
                </div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="justify-start h-auto py-4"
              onClick={() => handleDownloadReport("Tahunan")}
            >
              <div className="flex items-center gap-3 w-full">
                <Download className="size-5" />
                <div className="text-left">
                  <div>Laporan Tahunan</div>
                  <div className="text-xs text-muted-foreground">
                    Ringkasan CAPA tahun ini
                  </div>
                </div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="justify-start h-auto py-4"
              onClick={() => handleDownloadReport("Per Kategori")}
            >
              <div className="flex items-center gap-3 w-full">
                <Download className="size-5" />
                <div className="text-left">
                  <div>Laporan Per Kategori</div>
                  <div className="text-xs text-muted-foreground">
                    Analisis berdasarkan kategori
                  </div>
                </div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="justify-start h-auto py-4"
              onClick={() => handleDownloadReport("Per PIC")}
            >
              <div className="flex items-center gap-3 w-full">
                <Download className="size-5" />
                <div className="text-left">
                  <div>Laporan Per PIC</div>
                  <div className="text-xs text-muted-foreground">
                    Performance per person in charge
                  </div>
                </div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Archived CAPAs */}
      <Card>
        <CardHeader>
          <CardTitle>Arsip CAPA Selesai</CardTitle>
          <CardDescription>
            Daftar CAPA yang telah ditutup dan diarsipkan
          </CardDescription>
        </CardHeader>
        <CardContent>
          {closedCAPAs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Belum ada CAPA yang ditutup
            </div>
          ) : (
            <div className="space-y-3">
              {closedCAPAs.map((capa) => (
                <div
                  key={capa.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{capa.id}</Badge>
                      <Badge variant={capa.type === "corrective" ? "default" : "secondary"}>
                        {capa.type === "corrective" ? "Corrective" : "Preventive"}
                      </Badge>
                      <Badge variant="outline">Closed</Badge>
                    </div>
                    <p className="text-sm">{capa.title}</p>
                    <p className="text-xs text-muted-foreground">
                      Ditutup: {capa.dateCompleted ? new Date(capa.dateCompleted).toLocaleDateString("id-ID") : "-"}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <FileText className="size-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Monthly Report Dialog */}
      <Dialog open={monthlyReportOpen} onOpenChange={setMonthlyReportOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Download Laporan Bulanan</DialogTitle>
            <DialogDescription>
              Pilih rentang bulan dan tahun untuk laporan CAPA
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="year">Tahun</Label>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger id="year">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {yearOptions.map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="monthFrom">Dari Bulan</Label>
                <Select value={selectedMonthFrom} onValueChange={setSelectedMonthFrom}>
                  <SelectTrigger id="monthFrom">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {monthOptions.map((month) => (
                      <SelectItem key={month.value} value={month.value}>
                        {month.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="monthTo">Hingga Bulan</Label>
                <Select value={selectedMonthTo} onValueChange={setSelectedMonthTo}>
                  <SelectTrigger id="monthTo">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {monthOptions.map((month) => (
                      <SelectItem key={month.value} value={month.value}>
                        {month.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setMonthlyReportOpen(false)}
              >
                Batal
              </Button>
              <Button type="button" onClick={handleDownloadMonthlyReport}>
                <Download className="size-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
