import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { PlayCircle, ShieldCheck, TrendingUp, PiggyBank } from "lucide-react";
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

      <main className="flex-1 flex flex-col items-center text-center px-6 pt-12 pb-24 max-w-3xl mx-auto w-full">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/10 text-brand-gold text-sm font-medium mb-6" data-testid="badge-secure">
          <ShieldCheck className="w-4 h-4" />
          <span>100% Free & Secure</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-brand-dark mb-4" data-testid="text-headline">
          Get a Free Business Health Check
        </h1>
        
        <p className="text-lg text-muted-foreground mb-10 max-w-xl" data-testid="text-subheadline">
          Discover financial risks, tax savings, and growth opportunities in your business in less than 5 minutes.
        </p>

        <div className="w-full relative aspect-video bg-brand-dark rounded-2xl overflow-hidden mb-12 shadow-card group cursor-pointer border border-brand-gold/20" data-testid="video-vsl">
          <div className="absolute inset-0 flex items-center justify-center bg-brand-dark/80">
            <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
              <PlayCircle className="w-8 h-8 text-brand-dark ml-1" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 text-left">
            <p className="text-sm font-medium text-white/70">Watch: How the Business Health Check works</p>
          </div>
        </div>

        <div className="w-full space-y-4 max-w-sm">
          <Button 
            size="lg" 
            className="w-full h-14 text-lg rounded-xl shadow-soft bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
            onClick={handleStart}
            data-testid="button-start"
          >
            Start Health Check
          </Button>
          <p className="text-sm text-muted-foreground">Takes only 5 minutes. No credit card required.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full text-left">
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm" data-testid="card-feature-tax">
            <PiggyBank className="w-8 h-8 text-brand-gold mb-4" />
            <h3 className="font-heading font-bold mb-2 text-brand-dark">Find Tax Savings</h3>
            <p className="text-sm text-muted-foreground">Identify missed deductions and optimize your tax strategy.</p>
          </div>
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm" data-testid="card-feature-risk">
            <ShieldCheck className="w-8 h-8 text-brand-gold mb-4" />
            <h3 className="font-heading font-bold mb-2 text-brand-dark">Spot Financial Risks</h3>
            <p className="text-sm text-muted-foreground">Catch cash flow gaps before they become critical problems.</p>
          </div>
          <div className="p-6 rounded-2xl bg-card border border-border shadow-sm" data-testid="card-feature-growth">
            <TrendingUp className="w-8 h-8 text-brand-gold mb-4" />
            <h3 className="font-heading font-bold mb-2 text-brand-dark">Unlock Growth</h3>
            <p className="text-sm text-muted-foreground">Get actionable insights to improve profitability and scale.</p>
          </div>
        </div>
      </main>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-heading">Let's get started</DialogTitle>
            <DialogDescription>Enter your details to begin the free health check.</DialogDescription>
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
