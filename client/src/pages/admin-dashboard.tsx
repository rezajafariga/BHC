import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { LogOut, Users, CheckCircle2, Clock, Loader2, RefreshCw, ChevronDown, ChevronUp, UserPlus, Trash2, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { getAdminUsers, checkAdminAuth, adminLogout, getAdminList, createAdminUser, deleteAdminUser, type AdminUserInfo } from "@/lib/api";
import { useEffect, useState } from "react";
import type { HealthCheckUser } from "@shared/schema";
import logoUrl from "@assets/Logo_1772800787455.png";

const STEP_ORDER = ["started", "details_collected", "cra_connected", "quickbooks_connected", "report_generated"];

function stepLabel(step: string): string {
  const labels: Record<string, string> = {
    started: "Landing Page",
    details_collected: "Business Details",
    cra_connected: "CRA Connected",
    quickbooks_connected: "QB Connected",
    report_generated: "Report Generated",
  };
  return labels[step] || step;
}

function formatDuration(ms: number): string {
  if (ms < 0) return "—";
  const totalSec = Math.floor(ms / 1000);
  if (totalSec < 60) return `${totalSec}s`;
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  if (mins < 60) return `${mins}m ${secs}s`;
  const hrs = Math.floor(mins / 60);
  const remainMins = mins % 60;
  return `${hrs}h ${remainMins}m`;
}

function StepBadge({ step }: { step: string }) {
  const isComplete = step === "report_generated";
  return (
    <Badge 
      variant={isComplete ? "default" : "secondary"} 
      className={isComplete ? "bg-green-100 text-green-700 border-green-200" : ""}
    >
      {stepLabel(step)}
    </Badge>
  );
}

function StepTimeline({ timestamps }: { timestamps: Record<string, string> | null }) {
  if (!timestamps || Object.keys(timestamps).length === 0) {
    return <p className="text-xs text-muted-foreground italic">No timing data available</p>;
  }

  const entries = STEP_ORDER.filter(step => timestamps[step]);

  return (
    <div className="space-y-2">
      {entries.map((step, i) => {
        const enteredAt = new Date(timestamps[step]);
        const nextStep = entries[i + 1];
        const duration = nextStep
          ? new Date(timestamps[nextStep]).getTime() - enteredAt.getTime()
          : -1;

        return (
          <div key={step} className="flex items-center gap-3 text-xs" data-testid={`timing-${step}`}>
            <div className="w-2 h-2 rounded-full bg-brand-gold shrink-0" />
            <div className="flex-1">
              <span className="font-medium text-foreground">{stepLabel(step)}</span>
            </div>
            <span className="text-muted-foreground whitespace-nowrap">
              {enteredAt.toLocaleTimeString()}
            </span>
            {duration >= 0 && (
              <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-5 shrink-0">
                {formatDuration(duration)}
              </Badge>
            )}
            {duration < 0 && i === entries.length - 1 && step !== "report_generated" && (
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-5 shrink-0">
                current
              </Badge>
            )}
          </div>
        );
      })}
      {entries.length >= 2 && (
        <div className="pt-1 border-t border-border flex items-center justify-between text-xs">
          <span className="font-medium text-foreground">Total session time</span>
          <Badge className="bg-brand-gold/10 text-brand-dark border-brand-gold/30 text-[10px] px-1.5 py-0 h-5">
            {formatDuration(
              new Date(timestamps[entries[entries.length - 1]]).getTime() - new Date(timestamps[entries[0]]).getTime()
            )}
          </Badge>
        </div>
      )}
    </div>
  );
}

type FilterType = "all" | "completed" | "in_progress";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [authChecked, setAuthChecked] = useState(false);
  const [filter, setFilter] = useState<FilterType>("all");
  const [expandedUser, setExpandedUser] = useState<string | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    checkAdminAuth().then(ok => {
      if (!ok) setLocation("/admin");
      else setAuthChecked(true);
    });
  }, [setLocation]);

  const { data: users = [], isLoading } = useQuery<HealthCheckUser[]>({
    queryKey: ["admin-users"],
    queryFn: getAdminUsers,
    enabled: authChecked,
    refetchInterval: 10000,
  });

  const handleLogout = async () => {
    await adminLogout();
    setLocation("/admin");
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-brand-gold" />
      </div>
    );
  }

  const totalUsers = users.length;
  const completedUsers = users.filter(u => u.completed).length;
  const activeUsers = users.filter(u => !u.completed).length;

  const filteredUsers = users.filter(u => {
    if (filter === "completed") return u.completed;
    if (filter === "in_progress") return !u.completed;
    return true;
  });

  const filterLabel = filter === "all" ? "All Users" : filter === "completed" ? "Completed" : "In Progress";

  return (
    <div className="min-h-screen bg-background">
      <header className="px-6 py-4 border-b border-border bg-brand-dark flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <img src={logoUrl} alt="Growth Accountants" className="h-8 w-8 rounded-full" />
          <h1 className="font-heading font-bold text-lg text-white">Admin Dashboard</h1>
        </div>
        <Button variant="ghost" size="sm" onClick={handleLogout} className="text-white hover:bg-white/10" data-testid="button-logout">
          <LogOut className="w-4 h-4 mr-2" /> Logout
        </Button>
      </header>

      <main className="p-4 md:p-6 max-w-6xl mx-auto space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card
            className={`border-border shadow-sm cursor-pointer transition-all hover:shadow-md ${filter === "all" ? "ring-2 ring-brand-gold" : ""}`}
            onClick={() => setFilter("all")}
            data-testid="card-stat-total"
          >
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-10 h-10 bg-brand-gold/10 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-brand-gold" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalUsers}</p>
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
            </CardContent>
          </Card>
          <Card
            className={`border-border shadow-sm cursor-pointer transition-all hover:shadow-md ${filter === "completed" ? "ring-2 ring-green-500" : ""}`}
            onClick={() => setFilter("completed")}
            data-testid="card-stat-completed"
          >
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{completedUsers}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </CardContent>
          </Card>
          <Card
            className={`border-border shadow-sm cursor-pointer transition-all hover:shadow-md ${filter === "in_progress" ? "ring-2 ring-brand-gold" : ""}`}
            onClick={() => setFilter("in_progress")}
            data-testid="card-stat-active"
          >
            <CardContent className="p-5 flex items-center gap-4">
              <div className="w-10 h-10 bg-brand-gold/10 rounded-full flex items-center justify-center">
                <Clock className="w-5 h-5 text-brand-gold" />
              </div>
              <div>
                <p className="text-2xl font-bold">{activeUsers}</p>
                <p className="text-sm text-muted-foreground">In Progress</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-border shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="flex items-center gap-3">
              <CardTitle className="text-lg font-heading">Health Check Users</CardTitle>
              {filter !== "all" && (
                <Badge variant="outline" className="text-xs">
                  Showing: {filterLabel} ({filteredUsers.length})
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              {filter !== "all" && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setFilter("all")}
                  data-testid="button-clear-filter"
                >
                  Clear filter
                </Button>
              )}
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => queryClient.invalidateQueries({ queryKey: ["admin-users"] })}
                data-testid="button-refresh"
              >
                <RefreshCw className="w-4 h-4 mr-1" /> Refresh
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="py-8 text-center">
                <Loader2 className="w-6 h-6 animate-spin text-brand-gold mx-auto" />
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="py-12 text-center text-muted-foreground" data-testid="text-no-users">
                {filter === "all" 
                  ? "No users have started the health check yet."
                  : `No ${filterLabel.toLowerCase()} users found.`
                }
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-8"></TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Company</TableHead>
                      <TableHead>CRA Business #</TableHead>
                      <TableHead>Started</TableHead>
                      <TableHead>Current Step</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map(user => {
                      const isExpanded = expandedUser === user.id;
                      return (
                        <>
                          <TableRow
                            key={user.id}
                            className="cursor-pointer hover:bg-muted/50"
                            onClick={() => setExpandedUser(isExpanded ? null : user.id)}
                            data-testid={`row-user-${user.id}`}
                          >
                            <TableCell className="pr-0">
                              {isExpanded ? (
                                <ChevronUp className="w-4 h-4 text-muted-foreground" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-muted-foreground" />
                              )}
                            </TableCell>
                            <TableCell className="font-medium">{user.name || "—"}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>{user.phone || "—"}</TableCell>
                            <TableCell>{user.companyName || "—"}</TableCell>
                            <TableCell className="font-mono text-sm">{user.businessNumber || "—"}</TableCell>
                            <TableCell className="text-muted-foreground text-sm">
                              {new Date(user.startTime).toLocaleString()}
                            </TableCell>
                            <TableCell>
                              <StepBadge step={user.currentStep} />
                            </TableCell>
                            <TableCell>
                              {user.completed ? (
                                <Badge className="bg-green-100 text-green-700 border-green-200">Complete</Badge>
                              ) : (
                                <Badge variant="secondary">In Progress</Badge>
                              )}
                            </TableCell>
                          </TableRow>
                          {isExpanded && (
                            <TableRow key={`${user.id}-timing`}>
                              <TableCell colSpan={9} className="bg-muted/30 border-b-2 border-brand-gold/20">
                                <div className="py-3 px-4 max-w-md">
                                  <p className="text-xs font-bold text-brand-dark mb-3 flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5 text-brand-gold" /> Session Timeline
                                  </p>
                                  <StepTimeline timestamps={user.stepTimestamps as Record<string, string> | null} />
                                </div>
                              </TableCell>
                            </TableRow>
                          )}
                        </>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
        <AdminManagement />
      </main>
    </div>
  );
}

function AdminManagement() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newDisplayName, setNewDisplayName] = useState("");
  const [error, setError] = useState("");

  const { data: admins = [], isLoading } = useQuery<AdminUserInfo[]>({
    queryKey: ["admin-list"],
    queryFn: getAdminList,
  });

  const addMutation = useMutation({
    mutationFn: createAdminUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-list"] });
      setShowForm(false);
      setNewUsername("");
      setNewPassword("");
      setNewDisplayName("");
      setError("");
    },
    onError: (err: Error) => {
      setError(err.message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteAdminUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-list"] });
    },
    onError: (err: Error) => {
      setError(err.message);
    },
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!newUsername.trim() || !newPassword.trim()) {
      setError("Username and password are required");
      return;
    }
    addMutation.mutate({
      username: newUsername.trim(),
      password: newPassword.trim(),
      displayName: newDisplayName.trim() || undefined,
    });
  };

  return (
    <Card className="border-border shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-brand-gold" />
          <CardTitle className="text-lg font-heading">Admin Users</CardTitle>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowForm(!showForm)}
          data-testid="button-add-admin"
        >
          <UserPlus className="w-4 h-4 mr-1" /> Add Admin
        </Button>
      </CardHeader>
      <CardContent>
        {showForm && (
          <form onSubmit={handleAdd} className="mb-6 p-4 bg-muted/30 rounded-xl border border-border space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">Username *</Label>
                <Input
                  value={newUsername}
                  onChange={e => setNewUsername(e.target.value)}
                  placeholder="username"
                  autoComplete="off"
                  data-1p-ignore
                  data-testid="input-new-admin-username"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Password *</Label>
                <Input
                  type="password"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  placeholder="password"
                  autoComplete="off"
                  data-1p-ignore
                  data-testid="input-new-admin-password"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Display Name</Label>
                <Input
                  value={newDisplayName}
                  onChange={e => setNewDisplayName(e.target.value)}
                  placeholder="e.g. John Smith"
                  data-testid="input-new-admin-display-name"
                />
              </div>
            </div>
            {error && <p className="text-sm text-destructive" data-testid="text-admin-error">{error}</p>}
            <div className="flex gap-2">
              <Button
                type="submit"
                size="sm"
                className="bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
                disabled={addMutation.isPending}
                data-testid="button-save-admin"
              >
                {addMutation.isPending ? "Adding..." : "Add Admin"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => { setShowForm(false); setError(""); }}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}

        {isLoading ? (
          <div className="py-6 text-center">
            <Loader2 className="w-5 h-5 animate-spin text-brand-gold mx-auto" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Username</TableHead>
                  <TableHead>Display Name</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead className="w-20"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {admins.map(admin => (
                  <TableRow key={admin.id} data-testid={`row-admin-${admin.id}`}>
                    <TableCell className="font-medium">{admin.username}</TableCell>
                    <TableCell>{admin.displayName || "—"}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {new Date(admin.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8 p-0"
                        onClick={() => {
                          if (confirm(`Remove admin "${admin.username}"?`)) {
                            deleteMutation.mutate(admin.id);
                          }
                        }}
                        disabled={admins.length <= 1 || deleteMutation.isPending}
                        data-testid={`button-delete-admin-${admin.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
