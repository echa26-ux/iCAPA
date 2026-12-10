import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Plus, Pencil, Trash2, Users, Building2, Tag } from "lucide-react";
import { toast } from "sonner";

interface Department {
  id: string;
  name: string;
  code: string;
}

interface Category {
  id: string;
  name: string;
  type: "corrective" | "preventive";
}

interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  role: string;
}

export function MasterData() {
  const [departments, setDepartments] = useState<Department[]>([
    { id: "1", name: "Quality Control", code: "QC" },
    { id: "2", name: "Production", code: "PROD" },
    { id: "3", name: "Warehouse", code: "WH" },
  ]);

  const [categories, setCategories] = useState<Category[]>([
    { id: "1", name: "Packaging Defect", type: "corrective" },
    { id: "2", name: "Equipment Failure", type: "corrective" },
    { id: "3", name: "Process Improvement", type: "preventive" },
  ]);

  const [employees, setEmployees] = useState<Employee[]>([
    { id: "1", name: "Sarah Johnson", email: "sarah.j@company.com", department: "Quality Control", role: "QC Inspector" },
    { id: "2", name: "Michael Chen", email: "michael.c@company.com", department: "Production", role: "Production Manager" },
    { id: "3", name: "David Martinez", email: "david.m@company.com", department: "Warehouse", role: "Warehouse Supervisor" },
  ]);

  const handleDeleteDepartment = (id: string) => {
    setDepartments(departments.filter((d) => d.id !== id));
    toast.success("Department dihapus");
  };

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter((c) => c.id !== id));
    toast.success("Kategori dihapus");
  };

  const handleDeleteEmployee = (id: string) => {
    setEmployees(employees.filter((e) => e.id !== id));
    toast.success("Karyawan dihapus");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Master Data</h2>
        <p className="text-muted-foreground mt-1">
          Kelola data master untuk sistem CAPA
        </p>
      </div>

      <Tabs defaultValue="departments" className="space-y-4">
        <TabsList>
          <TabsTrigger value="departments">
            <Building2 className="size-4 mr-2" />
            Departemen
          </TabsTrigger>
          <TabsTrigger value="categories">
            <Tag className="size-4 mr-2" />
            Kategori
          </TabsTrigger>
          <TabsTrigger value="employees">
            <Users className="size-4 mr-2" />
            Karyawan
          </TabsTrigger>
        </TabsList>

        {/* Departments */}
        <TabsContent value="departments" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Daftar Departemen</CardTitle>
                  <CardDescription>
                    Kelola departemen dalam organisasi
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="size-4 mr-2" />
                  Tambah Departemen
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Kode</TableHead>
                      <TableHead>Nama Departemen</TableHead>
                      <TableHead>Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {departments.map((dept) => (
                      <TableRow key={dept.id}>
                        <TableCell>
                          <Badge variant="outline">{dept.code}</Badge>
                        </TableCell>
                        <TableCell>{dept.name}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost">
                              <Pencil className="size-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteDepartment(dept.id)}
                            >
                              <Trash2 className="size-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Categories */}
        <TabsContent value="categories" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Kategori CAPA</CardTitle>
                  <CardDescription>
                    Kelola kategori untuk klasifikasi CAPA
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="size-4 mr-2" />
                  Tambah Kategori
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nama Kategori</TableHead>
                      <TableHead>Tipe</TableHead>
                      <TableHead>Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {categories.map((cat) => (
                      <TableRow key={cat.id}>
                        <TableCell>{cat.name}</TableCell>
                        <TableCell>
                          <Badge variant={cat.type === "corrective" ? "default" : "secondary"}>
                            {cat.type === "corrective" ? "Corrective" : "Preventive"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost">
                              <Pencil className="size-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteCategory(cat.id)}
                            >
                              <Trash2 className="size-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Employees */}
        <TabsContent value="employees" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Daftar Karyawan</CardTitle>
                  <CardDescription>
                    Kelola data karyawan yang bertanggung jawab pada CAPA
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="size-4 mr-2" />
                  Tambah Karyawan
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nama</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Departemen</TableHead>
                      <TableHead>Jabatan</TableHead>
                      <TableHead>Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {employees.map((emp) => (
                      <TableRow key={emp.id}>
                        <TableCell>{emp.name}</TableCell>
                        <TableCell>{emp.email}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{emp.department}</Badge>
                        </TableCell>
                        <TableCell>{emp.role}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost">
                              <Pencil className="size-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteEmployee(emp.id)}
                            >
                              <Trash2 className="size-4 text-destructive" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
