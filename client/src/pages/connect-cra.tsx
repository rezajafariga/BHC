import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import StepIndicator from "@/components/StepIndicator";
import { ExternalLink, Info, Check } from "lucide-react";
import { useState } from "react";
import { connectCRA as apiConnectCRA, getSessionId } from "@/lib/api";

export default function ConnectCRA() {
  const [, setLocation] = useLocation();
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    const sessionId = getSessionId();
    if (!sessionId) {
      setLocation("/");
      return;
    }
    try {
      await new Promise(r => setTimeout(r, 1500));
      await apiConnectCRA(sessionId);
      setIsConnected(true);
    } catch {
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-24">
      <header className="px-6 py-4 flex items-center justify-center border-b border-border bg-brand-dark sticky top-0 z-10">
        <h2 className="font-heading font-bold text-lg text-white">Connect CRA</h2>
      </header>

      <main className="flex-1 flex flex-col px-6 pt-8 max-w-md mx-auto w-full">
        <StepIndicator currentStep={1} className="mb-8" />

        <div className="mb-8 text-center mt-4">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 font-heading font-bold text-2xl" data-testid="icon-cra">
            CRA
          </div>
          <h1 className="text-2xl font-heading font-bold mb-2 text-brand-dark" data-testid="text-cra-title">Authorize CRA Access</h1>
          <p className="text-muted-foreground text-sm">
            We need read-only access to your CRA account to analyze your tax standings and find potential deductions.
          </p>
        </div>

        <div className="bg-brand-gold/10 border border-brand-gold/20 rounded-xl p-4 mb-8 flex gap-3 text-brand-dark">
          <Info className="w-5 h-5 shrink-0 mt-0.5 text-brand-gold" />
          <p className="text-sm">
            You will be redirected to the CRA website to sign in. Once authorized, you will be sent back here automatically.
          </p>
        </div>

        <div className="space-y-6 mb-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
          <div className="relative flex items-center justify-between group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-brand-gold bg-background text-brand-gold shadow shrink-0 font-bold z-10">
              1
            </div>
            <div className="w-[calc(100%-4rem)] p-4 rounded-xl border border-border bg-card shadow-sm">
              <p className="text-sm font-medium">Click "Sign in with a Sign-In Partner"</p>
            </div>
          </div>
          <div className="relative flex items-center justify-between group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-brand-gold bg-background text-brand-gold shadow shrink-0 font-bold z-10">
              2
            </div>
            <div className="w-[calc(100%-4rem)] p-4 rounded-xl border border-border bg-card shadow-sm">
              <p className="text-sm font-medium">Log in using your bank credentials</p>
            </div>
          </div>
          <div className="relative flex items-center justify-between group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-brand-gold bg-background text-brand-gold shadow shrink-0 font-bold z-10">
              3
            </div>
            <div className="w-[calc(100%-4rem)] p-4 rounded-xl border border-border bg-card shadow-sm">
              <p className="text-sm font-medium">Click "I Agree" to authorize Growth Accountants</p>
            </div>
          </div>
        </div>

        <div className="mt-auto space-y-3">
          {!isConnected ? (
            <Button 
              size="lg" 
              className="w-full h-14 text-lg rounded-xl shadow-soft"
              variant="outline"
              onClick={handleConnect}
              disabled={isConnecting}
              data-testid="button-connect-cra"
            >
              {isConnecting ? "Connecting..." : (
                <>
                  Connect to CRA <ExternalLink className="ml-2 w-4 h-4" />
                </>
              )}
            </Button>
          ) : (
            <Button 
              size="lg" 
              className="w-full h-14 text-lg rounded-xl bg-green-600 hover:bg-green-700 text-white"
              disabled
              data-testid="status-cra-connected"
            >
              <Check className="mr-2 w-5 h-5" /> Access Granted
            </Button>
          )}

          <Button 
            size="lg" 
            className="w-full h-14 text-lg rounded-xl shadow-soft bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
            disabled={!isConnected}
            onClick={() => setLocation("/connect-qb")}
            data-testid="button-continue-cra"
          >
            Continue after access is granted
          </Button>
        </div>
      </main>
    </div>
  );
}
