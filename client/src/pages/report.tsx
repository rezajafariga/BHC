import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, TrendingUp, DollarSign, Search, Lightbulb, Download, Loader2, ChevronRight, Phone } from "lucide-react";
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
          <p className="text-muted-foreground">Analyzing your business data...</p>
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

  const totalImpact = report.cashRecovery.totalRecoverable + report.cashLeaks.totalLeaking;

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="px-4 py-4 flex items-center justify-between border-b border-border bg-brand-dark sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <img src={logoUrl} alt="Growth Accountants" className="h-8 w-8 rounded-full" />
          <h2 className="font-heading font-bold text-lg text-white">Your Health Report</h2>
        </div>
        <Button variant="ghost" size="sm" className="h-8 rounded-full text-white hover:bg-white/10" data-testid="button-download-pdf">
          <Download className="w-4 h-4 mr-2" /> PDF
        </Button>
      </header>

      <main className="p-4 md:p-6 max-w-4xl mx-auto space-y-6">

        {/* Health Score Hero */}
        <Card className="border-brand-gold/20 shadow-lg bg-gradient-to-br from-brand-dark to-brand-dark/90 text-white" data-testid="card-health-score">
          <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="text-white/60 text-sm mb-1">Business Health Score</p>
              <h1 className="text-2xl md:text-3xl font-heading font-bold mb-3">Your Financial Health</h1>
              <p className="text-white/70 text-sm">Based on your CRA filings and QuickBooks data</p>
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

        {/* Total Impact Summary */}
        <div className="bg-brand-gold/10 border border-brand-gold/20 rounded-xl p-5 text-center">
          <p className="text-sm text-muted-foreground mb-1">Estimated total cash impact identified</p>
          <p className="text-3xl font-heading font-bold text-brand-dark" data-testid="text-total-impact">${totalImpact.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground mt-1">in recoverable cash and annual savings</p>
        </div>

        {/* Cash Recovery */}
        <Card className="border-green-200 shadow-sm overflow-hidden" data-testid="card-cash-recovery">
          <div className="h-1.5 bg-green-500 w-full" />
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2 font-heading">
              <DollarSign className="w-5 h-5 text-green-600" />
              Cash You May Recover
            </CardTitle>
            <p className="text-sm text-muted-foreground">Past filings and credits that could put money back in your account.</p>
          </CardHeader>
          <CardContent>
            <div className="bg-green-50 rounded-xl p-4 mb-4 text-center">
              <p className="text-sm text-green-700 mb-1">Estimated recoverable</p>
              <p className="text-2xl font-bold text-green-700" data-testid="text-recoverable-amount">${report.cashRecovery.totalRecoverable.toLocaleString()}</p>
            </div>
            <div className="space-y-3">
              {report.cashRecovery.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-card border border-border" data-testid={`row-recovery-${i}`}>
                  <span className="text-sm">{item.category}</span>
                  <span className="text-sm font-bold text-green-600">${item.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cash Leaks */}
        <Card className="border-red-200 shadow-sm overflow-hidden" data-testid="card-cash-leaks">
          <div className="h-1.5 bg-red-500 w-full" />
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2 font-heading">
              <Search className="w-5 h-5 text-red-500" />
              Cash You May Be Losing
            </CardTitle>
            <p className="text-sm text-muted-foreground">Current expenses and inefficiencies that are draining cash.</p>
          </CardHeader>
          <CardContent>
            <div className="bg-red-50 rounded-xl p-4 mb-4 text-center">
              <p className="text-sm text-red-600 mb-1">Estimated annual leakage</p>
              <p className="text-2xl font-bold text-red-600" data-testid="text-leaking-amount">${report.cashLeaks.totalLeaking.toLocaleString()}/yr</p>
            </div>
            <div className="space-y-3">
              {report.cashLeaks.items.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-card border border-border" data-testid={`row-leak-${i}`}>
                  <span className="text-sm">{item.category}</span>
                  <span className="text-sm font-bold text-red-500">${item.amount.toLocaleString()}/yr</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cash Flow Risk */}
        <Card className="border-orange-200 shadow-sm overflow-hidden" data-testid="card-cashflow-risk">
          <div className="h-1.5 bg-orange-500 w-full" />
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2 font-heading">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              Accounts Receivable Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-orange-50 rounded-xl p-4 mb-3 text-center">
              <p className="text-sm text-orange-600 mb-1">Overdue invoices (60+ days)</p>
              <p className="text-2xl font-bold text-orange-600">${report.cashFlowRisk.overdueAmount.toLocaleString()}</p>
            </div>
            <p className="text-sm text-muted-foreground">{report.cashFlowRisk.description}</p>
          </CardContent>
        </Card>

        {/* Revenue Trends */}
        <Card className="border-border shadow-sm" data-testid="card-profitability">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 font-heading">
              <TrendingUp className="w-5 h-5 text-brand-gold" />
              Revenue Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-56 w-full mt-2">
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
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: 'var(--shadow-md)' }} />
                  <Area type="monotone" dataKey="revenue" stroke="#F5A503" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Future Opportunities */}
        <Card className="border-border shadow-sm" data-testid="card-future-opportunities">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2 font-heading">
              <Lightbulb className="w-5 h-5 text-brand-gold" />
              Future Cash Opportunities
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {report.futureOpportunities.map((opp, i) => (
              <div key={i} className="p-4 rounded-xl bg-muted/50 flex gap-4" data-testid={`card-opportunity-${i}`}>
                <div className="bg-brand-gold/10 w-10 h-10 rounded-full flex items-center justify-center shrink-0">
                  <ChevronRight className="w-5 h-5 text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-1">{opp.title}</h4>
                  <p className="text-sm text-muted-foreground">{opp.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Next Steps CTA */}
        <Card className="border-brand-gold/30 shadow-lg bg-gradient-to-br from-brand-gold/5 to-brand-gold/10" data-testid="card-next-steps">
          <CardContent className="p-6 md:p-8 text-center">
            <h2 className="text-xl font-heading font-bold text-brand-dark mb-2">Want Us To Recover This Cash For You?</h2>
            <p className="text-sm text-muted-foreground mb-2">We handle all the filings and adjustments.</p>
            <p className="text-sm text-muted-foreground mb-6">You only pay <strong className="text-brand-dark">30% of what we recover</strong>. If nothing is found, you pay nothing.</p>
            <Button
              size="lg"
              className="w-full max-w-sm h-14 text-lg rounded-xl shadow-soft bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
              data-testid="button-book-call"
            >
              <Phone className="mr-2 w-5 h-5" />
              Book a Free Call
            </Button>
          </CardContent>
        </Card>
      </main>

      <footer className="px-6 py-6 border-t border-border text-center text-xs text-muted-foreground">
        <p>Growth Accountants Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
