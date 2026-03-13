import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useLocation } from "wouter";
import logoUrl from "@assets/Logo_1772800787455.png";

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const doLogin = async () => {
    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem("admin_token", data.token);
        window.location.href = "/admin/dashboard";
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (err: any) {
      setError("Network error: " + (err?.message || "Could not reach server"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center p-6">
      <Card className="w-full max-w-sm border-brand-gold/20 shadow-lg bg-white">
        <CardHeader className="text-center">
          <img src={logoUrl} alt="Growth Accountants" className="h-16 w-16 rounded-full mx-auto mb-3" />
          <CardTitle className="text-xl font-heading text-brand-dark">Admin Login</CardTitle>
          <CardDescription>Sign in to access the admin dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-user">Username</Label>
              <Input 
                id="admin-user" 
                value={username} 
                onChange={e => setUsername(e.target.value)}
                placeholder="admin"
                autoComplete="off"
                onKeyDown={e => e.key === "Enter" && doLogin()}
                data-testid="input-admin-username"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-pass">Password</Label>
              <Input 
                id="admin-pass" 
                type="password"
                value={password} 
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="off"
                onKeyDown={e => e.key === "Enter" && doLogin()}
                data-testid="input-admin-password"
              />
            </div>
            {error && <p className="text-sm text-destructive" data-testid="text-login-error">{error}</p>}
            <Button 
              type="button"
              onClick={doLogin}
              className="w-full h-11 rounded-xl bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
              disabled={loading}
              data-testid="button-admin-login"
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
