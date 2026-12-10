import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { FileText, Lock, User } from "lucide-react";
import { toast } from "sonner";

export type UserRole = "operator" | "supervisor" | "admin";

export interface User {
  username: string;
  name: string;
  role: UserRole;
}

interface LoginProps {
  onLogin: (user: User) => void;
}

// Demo users for testing
const DEMO_USERS = [
  { username: "operator1", password: "operator123", name: "Ahmad Santoso", role: "operator" as UserRole },
  { username: "supervisor1", password: "supervisor123", name: "Siti Nurhaliza", role: "supervisor" as UserRole },
  { username: "admin1", password: "admin123", name: "Budi Wijaya", role: "admin" as UserRole },
];

export function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>("operator");
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  // Load remembered credentials on mount
  useEffect(() => {
    const rememberedUsername = localStorage.getItem("rememberedUsername");
    const rememberedRole = localStorage.getItem("rememberedRole");

    if (rememberedUsername && rememberedRole) {
      setUsername(rememberedUsername);
      setSelectedRole(rememberedRole as UserRole);
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate authentication delay
    setTimeout(() => {
      // Check if user exists
      const user = DEMO_USERS.find(
        (u) => u.username === username && u.password === password && u.role === selectedRole
      );

      if (user) {
        // Save to localStorage if remember me is checked
        if (rememberMe) {
          localStorage.setItem("rememberedUsername", username);
          localStorage.setItem("rememberedRole", selectedRole);
        } else {
          localStorage.removeItem("rememberedUsername");
          localStorage.removeItem("rememberedRole");
        }

        toast.success("Login berhasil", {
          description: `Selamat datang, ${user.name}!`,
        });
        onLogin({
          username: user.username,
          name: user.name,
          role: user.role,
        });
      } else {
        toast.error("Login gagal", {
          description: "Username, password, atau role tidak sesuai.",
        });
      }
      setIsLoading(false);
    }, 500);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate password reset
    toast.success("Email terkirim", {
      description: `Link reset password telah dikirim ke ${resetEmail}`,
    });
    setForgotPasswordOpen(false);
    setResetEmail("");
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case "operator":
        return "Operator QC";
      case "supervisor":
        return "Supervisor QC";
      case "admin":
        return "Super Admin";
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-4 text-center">
          <div className="mx-auto size-16 rounded-full bg-primary/10 flex items-center justify-center">
            <FileText className="size-8 text-primary" />
          </div>
          <div>
            <CardTitle className="text-2xl">iCAPA</CardTitle>
            <CardDescription className="mt-2">
              Integrated Corrective and Preventive Action
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="role">Level Akses</Label>
              <Select
                value={selectedRole}
                onValueChange={(value: UserRole) => setSelectedRole(value)}
              >
                <SelectTrigger id="role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="operator">Operator QC</SelectItem>
                  <SelectItem value="supervisor">Supervisor QC</SelectItem>
                  <SelectItem value="admin">Super Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Masukkan username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                />
                <Label
                  htmlFor="remember"
                  className="text-sm font-normal cursor-pointer"
                >
                  Remember me
                </Label>
              </div>
              <Button
                type="button"
                variant="link"
                className="px-0 text-sm"
                onClick={() => setForgotPasswordOpen(true)}
              >
                Forgot password?
              </Button>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Memproses..." : "Login"}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground mb-2">Demo Accounts:</p>
            <div className="space-y-1 text-xs">
              <p><strong>Operator QC:</strong> operator1 / operator123</p>
              <p><strong>Supervisor QC:</strong> supervisor1 / supervisor123</p>
              <p><strong>Super Admin:</strong> admin1 / admin123</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Forgot Password Dialog */}
      <Dialog open={forgotPasswordOpen} onOpenChange={setForgotPasswordOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Reset Password</DialogTitle>
            <DialogDescription>
              Masukkan email Anda untuk menerima link reset password
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleForgotPassword} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="reset-email">Email</Label>
              <Input
                id="reset-email"
                type="email"
                placeholder="nama@perusahaan.com"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                required
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setForgotPasswordOpen(false)}
              >
                Batal
              </Button>
              <Button type="submit">
                Kirim Link Reset
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
