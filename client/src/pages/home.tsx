import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { PlayCircle, ShieldCheck, TrendingUp, PiggyBank, Clock, BarChart3, ArrowRight, CheckCircle2 } from "lucide-react";
import { createSession, getSessionId } from "@/lib/api";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logoUrl from "@assets/Logo_1772800787455.png";

export default function Home() {
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [error, setError] = useState("");

  const handleStart = () => {
    const existing = getSessionId();
    if (existing) {
      setLocation("/intro");
      return;
    }
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !companyName.trim()) {
      setError("All fields are required.");
      return;
    }
    setLoading(true);
    try {
      await createSession({ name: name.trim(), email: email.trim(), companyName: companyName.trim() });
      setLocation("/intro");
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="px-6 py-5 flex items-center justify-between border-b border-border bg-brand-dark">
        <div className="flex items-center gap-3">
          <img src={logoUrl} alt="Growth Accountants" className="h-10 w-10 rounded-full" />
          <div>
            <span className="font-heading font-bold text-base text-white leading-tight block">Growth Accountants</span>
            <span className="text-xs text-brand-gold font-medium">Business Health Check</span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center text-center px-6 pt-10 pb-24 max-w-3xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 text-brand-gold text-sm font-medium mb-6" data-testid="badge-secure">
          <ShieldCheck className="w-4 h-4" />
          <span>100% Free & Confidential</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-brand-dark mb-4 leading-tight" data-testid="text-headline">
          Is Your Business Financially Healthy?
        </h1>
        
        <p className="text-lg text-muted-foreground mb-10 max-w-xl leading-relaxed" data-testid="text-subheadline">
          Our free Business Health Check analyzes your CRA filings and QuickBooks data to uncover hidden tax savings, cash flow risks, and growth opportunities.
        </p>

        {/* Video Section */}
        <div className="w-full relative aspect-video bg-brand-dark rounded-2xl overflow-hidden mb-8 shadow-lg group cursor-pointer border border-brand-gold/20" data-testid="video-vsl">
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-brand-dark/60 to-brand-dark/90">
            <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform mb-4">
              <PlayCircle className="w-10 h-10 text-brand-dark ml-1" />
            </div>
            <p className="text-white font-heading font-bold text-lg">See How It Works</p>
            <p className="text-white/60 text-sm mt-1">2 minute overview</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="w-full space-y-3 max-w-sm mb-6">
          <Button 
            size="lg" 
            className="w-full h-14 text-lg rounded-xl shadow-soft bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold group"
            onClick={handleStart}
            data-testid="button-start"
          >
            Start Your Free Health Check
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 5 minutes</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> Bank-level security</span>
            <span className="flex items-center gap-1"><BarChart3 className="w-3.5 h-3.5" /> Instant results</span>
          </div>
        </div>

        {/* Social Proof */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-16">
          <div className="flex -space-x-2">
            <div className="w-7 h-7 rounded-full bg-brand-dark text-white flex items-center justify-center text-[10px] font-bold border-2 border-background">JM</div>
            <div className="w-7 h-7 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center text-[10px] font-bold border-2 border-background">SK</div>
            <div className="w-7 h-7 rounded-full bg-brand-dark text-white flex items-center justify-center text-[10px] font-bold border-2 border-background">PR</div>
          </div>
          <span>Trusted by Canadian business owners</span>
        </div>

        {/* What You'll Discover */}
        <div className="w-full text-left mb-16">
          <h2 className="text-2xl font-heading font-bold text-brand-dark text-center mb-8">What You'll Discover</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-card border border-border shadow-sm" data-testid="card-feature-tax">
              <PiggyBank className="w-8 h-8 text-brand-gold mb-4" />
              <h3 className="font-heading font-bold mb-2 text-brand-dark">Tax Savings</h3>
              <p className="text-sm text-muted-foreground">Find missed deductions and credits from your CRA filings that could save you thousands.</p>
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border shadow-sm" data-testid="card-feature-risk">
              <ShieldCheck className="w-8 h-8 text-brand-gold mb-4" />
              <h3 className="font-heading font-bold mb-2 text-brand-dark">Cash Flow Risks</h3>
              <p className="text-sm text-muted-foreground">Identify overdue receivables and cash flow gaps before they become a problem.</p>
            </div>
            <div className="p-6 rounded-2xl bg-card border border-border shadow-sm" data-testid="card-feature-growth">
              <TrendingUp className="w-8 h-8 text-brand-gold mb-4" />
              <h3 className="font-heading font-bold mb-2 text-brand-dark">Growth Opportunities</h3>
              <p className="text-sm text-muted-foreground">Get actionable insights to improve margins, reduce costs, and scale your revenue.</p>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="w-full text-left mb-16">
          <h2 className="text-2xl font-heading font-bold text-brand-dark text-center mb-8">How It Works</h2>
          <div className="space-y-4 max-w-md mx-auto">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border shadow-sm">
              <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center font-bold shrink-0">1</div>
              <div>
                <h3 className="font-bold mb-1">Connect Your CRA Account</h3>
                <p className="text-sm text-muted-foreground">Authorize read-only access so we can review your tax filings securely.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border shadow-sm">
              <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center font-bold shrink-0">2</div>
              <div>
                <h3 className="font-bold mb-1">Link QuickBooks Online</h3>
                <p className="text-sm text-muted-foreground">Connect your accounting data for cash flow and profitability analysis.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border shadow-sm">
              <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center font-bold shrink-0">3</div>
              <div>
                <h3 className="font-bold mb-1">Get Your Health Report</h3>
                <p className="text-sm text-muted-foreground">Receive an instant dashboard with your financial health score and recommendations.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="w-full max-w-sm">
          <Button 
            size="lg" 
            className="w-full h-14 text-lg rounded-xl shadow-soft bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold group"
            onClick={handleStart}
            data-testid="button-start-bottom"
          >
            Get Your Free Report Now
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-6 py-6 border-t border-border text-center text-xs text-muted-foreground">
        <p>Growth Accountants Inc. All rights reserved.</p>
      </footer>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-heading">Let's get started</DialogTitle>
            <DialogDescription>Enter your details to begin the free Business Health Check.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4 mt-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name" 
                placeholder="John Smith" 
                value={name} 
                onChange={e => setName(e.target.value)}
                data-testid="input-name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input 
                id="email" 
                type="email"
                placeholder="john@company.com" 
                value={email} 
                onChange={e => setEmail(e.target.value)}
                data-testid="input-email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="company">Company Name</Label>
              <Input 
                id="company" 
                placeholder="Acme Corp" 
                value={companyName} 
                onChange={e => setCompanyName(e.target.value)}
                data-testid="input-company"
              />
            </div>
            {error && <p className="text-sm text-destructive" data-testid="text-error">{error}</p>}
            <Button 
              type="submit" 
              size="lg"
              className="w-full h-12 rounded-xl bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
              disabled={loading}
              data-testid="button-submit-start"
            >
              {loading ? "Creating..." : "Begin Health Check"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
