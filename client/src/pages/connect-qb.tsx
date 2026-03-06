import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import StepIndicator from "@/components/StepIndicator";
import { ExternalLink, Check, Shield, Eye, Clock, Lock, BookOpen, PlayCircle } from "lucide-react";
import { useState } from "react";
import { connectQB as apiConnectQB, generateReport, getSessionId } from "@/lib/api";
import QBTutorial from "@/components/QBTutorial";

export default function ConnectQB() {
  const [, setLocation] = useLocation();
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);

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
      setLocation("/4");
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

        <div className="mb-6 text-center mt-4">
          <div className="w-16 h-16 bg-green-50 border border-green-100 text-green-700 rounded-2xl flex items-center justify-center mx-auto mb-4 font-heading font-bold text-2xl" data-testid="icon-qb">
            QB
          </div>
          <h1 className="text-2xl font-heading font-bold mb-2 text-brand-dark" data-testid="text-qb-title">Link QuickBooks Online</h1>
          <p className="text-muted-foreground text-sm">
            Connect your QuickBooks account so we can analyze your financial data and generate your health report.
          </p>
        </div>

        {/* Security badges */}
        <div className="flex items-center justify-center gap-4 mb-6 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-brand-gold" /> Encrypted</span>
          <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-brand-gold" /> Read-only</span>
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-brand-gold" /> 1 minute</span>
        </div>

        {/* Video walkthrough */}
        <div className="w-full relative aspect-video bg-brand-dark rounded-2xl overflow-hidden mb-6 shadow-md group cursor-pointer border border-green-500/20" data-testid="video-qb-walkthrough">
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-brand-dark/60 to-brand-dark/90">
            <div className="w-14 h-14 bg-[#2ca01c] rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform mb-3">
              <PlayCircle className="w-7 h-7 text-white ml-0.5" />
            </div>
            <p className="text-white font-heading font-bold text-sm">Watch: How to connect QuickBooks</p>
            <p className="text-white/60 text-xs mt-1">Step-by-step walkthrough (under 1 minute)</p>
          </div>
        </div>

        {/* Guided Tutorial Button */}
        <div className="mb-6">
          <Button
            variant="outline"
            size="lg"
            className="w-full h-12 rounded-xl border-green-500/30 text-brand-dark hover:bg-green-50 font-bold"
            onClick={() => setShowTutorial(true)}
            data-testid="button-qb-guided-tutorial"
          >
            <BookOpen className="w-5 h-5 mr-2 text-[#2ca01c]" />
            See what to expect — guided walkthrough
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-2">Preview each step before connecting. Takes 30 seconds.</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 mb-6 shadow-sm">
          <h3 className="font-heading font-bold mb-3 text-brand-dark">What we analyze:</h3>
          <ul className="text-sm text-muted-foreground space-y-3">
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> 
              <span><strong className="text-foreground">Profit & Loss</strong> — Revenue trends, expense categories, net income</span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> 
              <span><strong className="text-foreground">Balance Sheet</strong> — Assets, liabilities, and equity position</span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> 
              <span><strong className="text-foreground">Accounts Receivable</strong> — Overdue invoices and aging report</span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" /> 
              <span><strong className="text-foreground">Cash Flow</strong> — Monthly cash in vs. cash out trends</span>
            </li>
          </ul>
        </div>

        <div className="bg-brand-gold/10 border border-brand-gold/20 rounded-xl p-4 mb-8 flex gap-3 text-brand-dark">
          <Lock className="w-5 h-5 shrink-0 mt-0.5 text-brand-gold" />
          <p className="text-sm">
            We use Intuit's official OAuth connection. Your QuickBooks login credentials are never shared with us. You can revoke access at any time.
          </p>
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
              <Check className="mr-2 w-5 h-5" /> QuickBooks Connected
            </Button>
          )}

          <Button 
            size="lg" 
            className="w-full h-14 text-lg rounded-xl shadow-soft bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
            disabled={!isConnected || isGenerating}
            onClick={handleGenerate}
            data-testid="button-generate-report"
          >
            {isGenerating ? "Analyzing your data..." : "Generate Health Report"}
          </Button>
        </div>
      </main>

      {showTutorial && <QBTutorial onClose={() => setShowTutorial(false)} />}
    </div>
  );
}
