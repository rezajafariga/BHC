import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, TrendingUp, TrendingDown, PiggyBank, Lightbulb, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useQuery } from "@tanstack/react-query";
import { getSession, getSessionId } from "@/lib/api";
import { useLocation } from "wouter";
import type { ReportData } from "@shared/schema";
import logoUrl from "@assets/Logo_1772800787455.png";

export default function Report() {
  const [, setLocation] = useLocation();
  const sessionId = getSessionId();

  const { data: healthCheck, isLoading } = useQuery({
    queryKey: ["healthcheck", sessionId],
    queryFn: () => {
      if (!sessionId) throw new Error("No session");
      return getSession(sessionId);
    },
    enabled: !!sessionId,
  });

  if (!sessionId) {
    setLocation("/");
    return null;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-brand-gold mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your report...</p>
        </div>
      </div>
    );
  }

  const report = healthCheck?.reportData as ReportData | null;

  if (!report) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Report not yet generated.</p>
          <Button onClick={() => setLocation("/connect-qb")} data-testid="button-go-back">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="px-4 py-4 flex items-center justify-between border-b border-border bg-brand-dark sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <img src={logoUrl} alt="Growth Accountants" className="h-8 w-8 rounded-full" />
          <h2 className="font-heading font-bold text-lg text-white">Health Report</h2>
        </div>
        <Button variant="ghost" size="sm" className="h-8 rounded-full text-white hover:bg-white/10" data-testid="button-download-pdf">
          <Download className="w-4 h-4 mr-2" /> PDF
        </Button>
      </header>

      <main className="p-4 md:p-6 max-w-4xl mx-auto space-y-6">
        
        <Card className="border-brand-gold/20 shadow-card bg-gradient-to-br from-brand-dark to-brand-dark/90 text-white" data-testid="card-health-score">
          <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h1 className="text-2xl md:text-3xl font-heading font-bold mb-2">Your Financial Health</h1>
              <p className="text-white/70">Based on your CRA & QuickBooks data</p>
            </div>
            
            <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="10" className="text-white/20" />
                <circle 
                  cx="50" cy="50" r="45" fill="none" strokeWidth="10" 
                  stroke="#F5A503"
                  strokeDasharray="283" 
                  strokeDashoffset={283 - (283 * report.healthScore / 100)} 
                  strokeLinecap="round" 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold font-heading text-brand-gold" data-testid="text-health-score">{report.healthScore}</span>
                <span className="text-xs text-white/60 font-medium">/ 100</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <Card className="border-red-100 shadow-sm overflow-hidden" data-testid="card-cashflow-risk">
            <div className="h-1 bg-red-500 w-full" />
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2 font-heading">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                Cash Flow Risk
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium mb-2">
                {report.cashFlowRisk.level === "high" ? "High" : report.cashFlowRisk.level === "medium" ? "Medium" : "Low"} Risk: Accounts Receivable Aging
              </p>
              <p className="text-sm text-muted-foreground mb-4">{report.cashFlowRisk.description}</p>
              <Button size="sm" variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50" data-testid="button-view-overdue">
                View Overdue Accounts
              </Button>
            </CardContent>
          </Card>

          <Card className="border-green-100 shadow-sm overflow-hidden" data-testid="card-tax-savings">
            <div className="h-1 bg-green-500 w-full" />
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2 font-heading">
                <PiggyBank className="w-5 h-5 text-green-500" />
                Tax Savings
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium mb-2">
                Opportunity: ${report.taxSavings.estimatedAmount.toLocaleString()} Estimated
              </p>
              <p className="text-sm text-muted-foreground mb-4">{report.taxSavings.description}</p>
              <Button size="sm" variant="outline" className="w-full text-green-600 border-green-200 hover:bg-green-50" data-testid="button-explore-deductions">
                Explore Deductions
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="border-border shadow-sm" data-testid="card-profitability">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 font-heading">
              <TrendingUp className="w-5 h-5 text-brand-gold" />
              Profitability Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={report.profitability} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F5A503" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#F5A503" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'hsl(var(--muted-foreground))'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: 'hsl(var(--muted-foreground))'}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: 'var(--shadow-md)' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#F5A503" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-brand-gold" />
                <span className="text-muted-foreground">Revenue</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border shadow-sm" data-testid="card-growth">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 font-heading">
              <Lightbulb className="w-5 h-5 text-brand-gold" />
              Growth Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {report.growthOpportunities.map((opp, i) => (
              <div key={i} className="p-4 rounded-xl bg-muted/50 flex gap-4" data-testid={`card-opportunity-${i}`}>
                <div className="bg-background w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm">
                  {i === 0 ? <TrendingDown className="w-5 h-5 text-brand-gold" /> : <TrendingUp className="w-5 h-5 text-brand-dark" />}
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-1">{opp.title}</h4>
                  <p className="text-sm text-muted-foreground">{opp.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
