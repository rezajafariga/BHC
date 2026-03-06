import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import StepIndicator from "@/components/StepIndicator";
import { ExternalLink, Info, Check, Shield, Eye, Clock, PlayCircle, BookOpen } from "lucide-react";
import { useState } from "react";
import { connectCRA as apiConnectCRA, getSessionId } from "@/lib/api";
import CRATutorial from "@/components/CRATutorial";

const CRA_LOGIN_URL = "https://www.canada.ca/en/revenue-agency/services/e-services/cra-login-services.html";

export default function ConnectCRA() {
  const [, setLocation] = useLocation();
  const [isConfirming, setIsConfirming] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [hasOpenedCRA, setHasOpenedCRA] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);

  const handleOpenCRA = () => {
    window.open(CRA_LOGIN_URL, "_blank", "noopener,noreferrer");
    setHasOpenedCRA(true);
  };

  const handleConfirm = async () => {
    setIsConfirming(true);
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
      setIsConfirming(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-24">
      <header className="px-6 py-4 flex items-center justify-center border-b border-border bg-brand-dark sticky top-0 z-10">
        <h2 className="font-heading font-bold text-lg text-white">Connect CRA</h2>
      </header>

      <main className="flex-1 flex flex-col px-6 pt-8 max-w-md mx-auto w-full">
        <StepIndicator currentStep={1} className="mb-8" />

        <div className="mb-6 text-center mt-4">
          <div className="w-16 h-16 bg-red-50 border border-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 font-heading font-bold text-xl" data-testid="icon-cra">
            CRA
          </div>
          <h1 className="text-2xl font-heading font-bold mb-2 text-brand-dark" data-testid="text-cra-title">Authorize CRA Access</h1>
          <p className="text-muted-foreground text-sm">
            Grant Growth Accountants read-only access to your CRA My Business Account so we can analyze your tax filings.
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-6 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Shield className="w-3.5 h-3.5 text-brand-gold" /> Encrypted</span>
          <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-brand-gold" /> Read-only</span>
          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-brand-gold" /> 2 minutes</span>
        </div>

        {/* Video walkthrough */}
        <div className="w-full relative aspect-video bg-brand-dark rounded-2xl overflow-hidden mb-6 shadow-md group cursor-pointer border border-brand-gold/20" data-testid="video-cra-walkthrough">
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-brand-dark/60 to-brand-dark/90">
            <div className="w-14 h-14 bg-brand-gold rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform mb-3">
              <PlayCircle className="w-7 h-7 text-brand-dark ml-0.5" />
            </div>
            <p className="text-white font-heading font-bold text-sm">Watch: How to authorize CRA access</p>
            <p className="text-white/60 text-xs mt-1">Step-by-step walkthrough on your phone</p>
          </div>
        </div>

        <div className="bg-brand-gold/10 border border-brand-gold/20 rounded-xl p-4 mb-6 flex gap-3 text-brand-dark">
          <Info className="w-5 h-5 shrink-0 mt-0.5 text-brand-gold" />
          <p className="text-sm">
            You'll be redirected to the CRA website to sign in. We use the same authorization process your bank uses. Your credentials are never shared with us.
          </p>
        </div>

        {/* Guided Tutorial Button */}
        <div className="mb-6">
          <Button
            variant="outline"
            size="lg"
            className="w-full h-12 rounded-xl border-brand-gold/30 text-brand-dark hover:bg-brand-gold/5 font-bold"
            onClick={() => setShowTutorial(true)}
            data-testid="button-guided-tutorial"
          >
            <BookOpen className="w-5 h-5 mr-2 text-brand-gold" />
            Skip the steps — do a guided walkthrough instead
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-2">Practice the exact steps before going to the CRA site. Takes under 60 seconds.</p>
        </div>

        <h3 className="font-heading font-bold text-sm text-brand-dark mb-4">Follow these steps on the CRA website:</h3>

        <div className="space-y-4 mb-10">
          <div className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-gold text-brand-dark shrink-0 font-bold text-sm">
              1
            </div>
            <div>
              <p className="text-sm font-medium mb-1">Sign in to My Business Account</p>
              <p className="text-xs text-muted-foreground">Use "Sign in with a Sign-In Partner" and select your bank.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-gold text-brand-dark shrink-0 font-bold text-sm">
              2
            </div>
            <div>
              <p className="text-sm font-medium mb-1">Navigate to "Authorize a Representative"</p>
              <p className="text-xs text-muted-foreground">Under the "Profile" section, find representative authorization.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-gold text-brand-dark shrink-0 font-bold text-sm">
              3
            </div>
            <div>
              <p className="text-sm font-medium mb-1">Authorize Growth Accountants Inc.</p>
              <p className="text-xs text-muted-foreground">Enter our Rep ID and confirm authorization for Level 1 (view-only) access.</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card shadow-sm">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-brand-gold text-brand-dark shrink-0 font-bold text-sm">
              4
            </div>
            <div>
              <p className="text-sm font-medium mb-1">Come back and confirm</p>
              <p className="text-xs text-muted-foreground">Once authorized, click the button below to continue.</p>
            </div>
          </div>
        </div>

        <div className="mt-auto space-y-3">
          <Button 
            size="lg" 
            className="w-full h-14 text-lg rounded-xl shadow-soft bg-red-600 hover:bg-red-700 text-white font-bold"
            onClick={handleOpenCRA}
            disabled={isConnected}
            data-testid="button-open-cra"
          >
            {isConnected ? (
              <><Check className="mr-2 w-5 h-5" /> CRA Website Opened</>
            ) : (
              <>Open CRA Login <ExternalLink className="ml-2 w-4 h-4" /></>
            )}
          </Button>

          {!isConnected ? (
            <Button 
              size="lg" 
              className="w-full h-14 text-lg rounded-xl shadow-soft bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
              onClick={handleConfirm}
              disabled={!hasOpenedCRA || isConfirming}
              data-testid="button-confirm-cra"
            >
              {isConfirming ? "Verifying access..." : "I've Authorized Access"}
            </Button>
          ) : (
            <Button 
              size="lg" 
              className="w-full h-14 text-lg rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold"
              disabled
              data-testid="status-cra-connected"
            >
              <Check className="mr-2 w-5 h-5" /> CRA Access Verified
            </Button>
          )}

          <Button 
            size="lg" 
            className="w-full h-14 text-lg rounded-xl shadow-soft bg-brand-dark hover:bg-brand-dark/90 text-white font-bold"
            disabled={!isConnected}
            onClick={() => setLocation("/3")}
            data-testid="button-continue-cra"
          >
            Continue to QuickBooks
          </Button>
        </div>
      </main>

      {showTutorial && <CRATutorial onClose={() => setShowTutorial(false)} />}
    </div>
  );
}
