import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ArrowRight, Eye, Shield, Clock, FileCheck } from "lucide-react";
import StepIndicator from "@/components/StepIndicator";
import { getSessionId } from "@/lib/api";
import { useState } from "react";
import logoUrl from "@assets/Logo_1772800787455.png";

export default function Intro() {
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    setLoading(true);
    try {
      if (!getSessionId()) {
        setLocation("/");
        return;
      }
      setLocation("/connect-cra");
    } catch {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-24">
      <header className="px-6 py-4 flex items-center gap-3 border-b border-border bg-brand-dark sticky top-0 z-10">
        <img src={logoUrl} alt="Growth Accountants" className="h-8 w-8 rounded-full" />
        <h2 className="font-heading font-bold text-lg text-white">Business Health Check</h2>
      </header>

      <main className="flex-1 flex flex-col px-6 pt-8 max-w-md mx-auto w-full">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-heading font-bold mb-3 text-brand-dark" data-testid="text-intro-title">Here's What We Need</h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            To find recoverable cash and identify where money may be leaking, we need view-only access to two accounts. This takes about 3 minutes.
          </p>
        </div>

        <StepIndicator currentStep={0} />

        <div className="space-y-4 mt-10 mb-10">
          <div className="p-5 rounded-xl border border-border bg-card shadow-sm flex items-start gap-4" data-testid="card-step-cra">
            <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center font-bold shrink-0 text-lg">1</div>
            <div>
              <h3 className="font-bold mb-1">Connect Your CRA Account</h3>
              <p className="text-sm text-muted-foreground">Authorize view-only access to your CRA My Business Account so we can review your tax filings from the last few years.</p>
            </div>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card shadow-sm flex items-start gap-4" data-testid="card-step-qb">
            <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center font-bold shrink-0 text-lg">2</div>
            <div>
              <h3 className="font-bold mb-1">Connect QuickBooks Online</h3>
              <p className="text-sm text-muted-foreground">Link your bookkeeping so we can analyze your income, expenses, cash flow, and current systems.</p>
            </div>
          </div>

          <div className="p-5 rounded-xl border border-border bg-card shadow-sm flex items-start gap-4" data-testid="card-step-report">
            <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center font-bold shrink-0 text-lg">3</div>
            <div>
              <h3 className="font-bold mb-1">Get Your Health Report</h3>
              <p className="text-sm text-muted-foreground">Receive a Business Health Report showing where cash can be recovered or saved.</p>
            </div>
          </div>
        </div>

        <div className="bg-brand-dark/5 border border-border rounded-xl p-4 mb-8">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="flex flex-col items-center gap-1.5">
              <Eye className="w-4 h-4 text-brand-gold" />
              <span className="text-xs text-muted-foreground">View-only access</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Shield className="w-4 h-4 text-brand-gold" />
              <span className="text-xs text-muted-foreground">Nothing gets filed</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Clock className="w-4 h-4 text-brand-gold" />
              <span className="text-xs text-muted-foreground">Remove anytime</span>
            </div>
          </div>
        </div>

        <div className="mt-auto">
          <Button
            size="lg"
            className="w-full h-14 text-lg rounded-xl shadow-soft group bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
            onClick={handleContinue}
            disabled={loading}
            data-testid="button-continue-intro"
          >
            {loading ? "Setting up..." : "Let's Get Started"}
            {!loading && <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />}
          </Button>
        </div>
      </main>
    </div>
  );
}
