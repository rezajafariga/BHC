import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { LogOut, Users, CheckCircle2, Clock, Loader2, RefreshCw } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { getAdminUsers, checkAdminAuth, adminLogout } from "@/lib/api";
import { useEffect, useState } from "react";
import type { HealthCheckUser } from "@shared/schema";
import logoUrl from "@assets/Logo_1772800787455.png";

function stepLabel(step: string): string {
  const labels: Record<string, string> = {
    started: "Email Only",
    details_collected: "Details Collected",
    cra_practice: "CRA Practice",
    cra_connected: "CRA Connected",
    quickbooks_connected: "QB Connected",
    report_generated: "Report Generated",
  };
  return labels[step] || step;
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

type FilterType = "all" | "completed" | "in_progress";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [authChecked, setAuthChecked] = useState(false);
  const [filter, setFilter] = useState<FilterType>("all");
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
                    {filteredUsers.map(user => (
                      <TableRow key={user.id} data-testid={`row-user-${user.id}`}>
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
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
