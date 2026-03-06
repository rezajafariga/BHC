import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";
import { ArrowRight, Circle, Lock } from "lucide-react";
import StepIndicator from "@/components/StepIndicator";
import { createSession, getSessionId } from "@/lib/api";
import { useState } from "react";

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
      <header className="px-6 py-4 flex items-center justify-center border-b border-border bg-brand-dark sticky top-0 z-10">
        <h2 className="font-heading font-bold text-lg text-white">Setup Process</h2>
      </header>

      <main className="flex-1 flex flex-col px-6 pt-8 max-w-md mx-auto w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold mb-3 text-brand-dark" data-testid="text-intro-title">How it works</h1>
          <p className="text-muted-foreground">
            To generate your custom health report, we need to securely connect to your financial accounts. We use bank-level encryption and only have read-only access.
          </p>
        </div>

        <StepIndicator currentStep={0} />

        <div className="space-y-4 mb-12 mt-12">
          <Card className="border-border shadow-sm" data-testid="card-step-cra">
            <CardContent className="p-4 flex items-start gap-4">
              <div className="mt-1">
                <Circle className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-heading font-bold mb-1">1. Connect CRA</h3>
                <p className="text-sm text-muted-foreground">Securely link your Canada Revenue Agency account for tax analysis.</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-border shadow-sm" data-testid="card-step-qb">
            <CardContent className="p-4 flex items-start gap-4">
              <div className="mt-1">
                <Circle className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-heading font-bold mb-1">2. Connect QuickBooks</h3>
                <p className="text-sm text-muted-foreground">Link your accounting software for cash flow and profitability insights.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border shadow-sm" data-testid="card-step-report">
            <CardContent className="p-4 flex items-start gap-4">
              <div className="mt-1">
                <Circle className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-heading font-bold mb-1">3. Generate Health Report</h3>
                <p className="text-sm text-muted-foreground">Get your free, actionable business health dashboard instantly.</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6 justify-center">
          <Lock className="w-4 h-4" />
          <span>256-bit secure encryption. Read-only access.</span>
        </div>

        <div className="mt-auto">
          <Button 
            size="lg" 
            className="w-full h-14 text-lg rounded-xl shadow-soft group bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
            onClick={handleContinue}
            disabled={loading}
            data-testid="button-continue-intro"
          >
            {loading ? "Setting up..." : "Continue"}
            {!loading && <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />}
          </Button>
        </div>
      </main>
    </div>
  );
}
