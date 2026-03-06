import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import StepIndicator from "@/components/StepIndicator";
import { ExternalLink, Check } from "lucide-react";
import { useState } from "react";
import { connectQB as apiConnectQB, generateReport, getSessionId } from "@/lib/api";

export default function ConnectQB() {
  const [, setLocation] = useLocation();
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    const sessionId = getSessionId();
    if (!sessionId) {
      setLocation("/");
      return;
    }
    try {
      await new Promise(r => setTimeout(r, 1500));
      await apiConnectQB(sessionId);
      setIsConnected(true);
    } catch {
    } finally {
      setIsConnecting(false);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    const sessionId = getSessionId();
    if (!sessionId) {
      setLocation("/");
      return;
    }
    try {
      await new Promise(r => setTimeout(r, 2000));
      await generateReport(sessionId);
      setLocation("/report");
    } catch {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-24">
      <header className="px-6 py-4 flex items-center justify-center border-b border-border bg-brand-dark sticky top-0 z-10">
        <h2 className="font-heading font-bold text-lg text-white">Connect QuickBooks</h2>
      </header>

      <main className="flex-1 flex flex-col px-6 pt-8 max-w-md mx-auto w-full">
        <StepIndicator currentStep={2} className="mb-8" />

        <div className="mb-10 text-center mt-4">
          <div className="w-16 h-16 bg-green-100 text-green-700 rounded-2xl flex items-center justify-center mx-auto mb-4 font-heading font-bold text-3xl" data-testid="icon-qb">
            qb
          </div>
          <h1 className="text-2xl font-heading font-bold mb-2 text-brand-dark" data-testid="text-qb-title">Link QuickBooks Online</h1>
          <p className="text-muted-foreground text-sm">
            We will securely analyze your bookkeeping data to generate cash flow insights and profitability metrics.
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 mb-8 text-center shadow-sm">
          <h3 className="font-heading font-bold mb-2">What we look at:</h3>
          <ul className="text-sm text-muted-foreground space-y-2 text-left w-max mx-auto">
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> Income & Expenses (P&L)</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> Balance Sheet metrics</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> Accounts Receivable aging</li>
            <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> Cash flow trends</li>
          </ul>
        </div>

        <div className="mt-auto space-y-3">
          {!isConnected ? (
            <Button 
              size="lg" 
              className="w-full h-14 text-lg rounded-xl shadow-soft bg-[#2ca01c] hover:bg-[#238016] text-white border-0"
              onClick={handleConnect}
              disabled={isConnecting}
              data-testid="button-connect-qb"
            >
              {isConnecting ? "Authenticating..." : (
                <>
                  Sign in to QuickBooks <ExternalLink className="ml-2 w-4 h-4" />
                </>
              )}
            </Button>
          ) : (
            <Button 
              size="lg" 
              className="w-full h-14 text-lg rounded-xl bg-green-600 hover:bg-green-700 text-white"
              disabled
              data-testid="status-qb-connected"
            >
              <Check className="mr-2 w-5 h-5" /> Connected Successfully
            </Button>
          )}

          <Button 
            size="lg" 
            className="w-full h-14 text-lg rounded-xl shadow-soft bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
            disabled={!isConnected || isGenerating}
            onClick={handleGenerate}
            data-testid="button-generate-report"
          >
            {isGenerating ? "Generating report..." : "Generate Health Report"}
          </Button>
        </div>
      </main>
    </div>
  );
}
