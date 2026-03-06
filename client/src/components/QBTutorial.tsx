import { Button } from "@/components/ui/button";
import { X, ArrowLeft, ArrowRight, CheckCircle2, MousePointerClick, LogIn, Shield, BarChart3, Link2 } from "lucide-react";
import { useState } from "react";

interface QBTutorialProps {
  onClose: () => void;
}

function TutorialStep1({ onAction }: { onAction: () => void }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-green-50 border border-green-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <LogIn className="w-8 h-8 text-green-600" />
      </div>
      <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">Sign In to QuickBooks</h3>
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
        When you click the green <strong className="text-foreground">"Sign in to QuickBooks"</strong> button below, Intuit's login page will open. Use your regular QuickBooks email and password.
      </p>
      <div className="bg-muted/50 rounded-xl p-5 border border-border">
        <p className="text-xs text-muted-foreground mb-3">You will see Intuit's login page:</p>
        <div className="bg-white rounded-lg border border-border p-4 space-y-3">
          <div className="h-3 w-20 bg-green-200 rounded mx-auto" />
          <div className="h-2 w-36 bg-muted rounded mx-auto" />
          <div className="border border-border rounded-md p-2 text-xs text-muted-foreground text-left">your@email.com</div>
          <div className="border border-border rounded-md p-2 text-xs text-muted-foreground text-left">Password</div>
          <Button
            size="sm"
            className="w-full bg-[#2ca01c] hover:bg-[#238016] text-white text-xs"
            onClick={onAction}
            data-testid="qb-tutorial-action-1"
          >
            <MousePointerClick className="w-3.5 h-3.5 mr-1.5" />
            Click: Sign In
          </Button>
        </div>
      </div>
    </div>
  );
}

function TutorialStep2({ onAction }: { onAction: () => void }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <Shield className="w-8 h-8 text-blue-500" />
      </div>
      <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">Authorize Read-Only Access</h3>
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
        After signing in, QuickBooks will show you a permissions screen. It will say <strong className="text-foreground">"Growth Accountants Inc."</strong> is requesting access. Review the permissions and click <strong className="text-foreground">Connect</strong>.
      </p>
      <div className="bg-muted/50 rounded-xl p-5 border border-border">
        <p className="text-xs text-muted-foreground mb-3">You will see an authorization screen:</p>
        <div className="bg-white rounded-lg border border-border p-4 space-y-3 text-left">
          <p className="text-xs font-medium text-center text-foreground">Growth Accountants Inc. wants to access your data</p>
          <div className="space-y-2 py-2">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="w-4 h-4 rounded bg-green-100 flex items-center justify-center"><CheckCircle2 className="w-3 h-3 text-green-600" /></div>
              View your profit and loss reports
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="w-4 h-4 rounded bg-green-100 flex items-center justify-center"><CheckCircle2 className="w-3 h-3 text-green-600" /></div>
              View your balance sheet
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <div className="w-4 h-4 rounded bg-green-100 flex items-center justify-center"><CheckCircle2 className="w-3 h-3 text-green-600" /></div>
              View your invoices and receivables
            </div>
          </div>
          <Button
            size="sm"
            className="w-full bg-[#2ca01c] hover:bg-[#238016] text-white text-xs"
            onClick={onAction}
            data-testid="qb-tutorial-action-2"
          >
            <MousePointerClick className="w-3.5 h-3.5 mr-1.5" />
            Click: Connect
          </Button>
          <p className="text-[10px] text-muted-foreground text-center pt-1">This grants read-only access — we cannot modify your data</p>
        </div>
      </div>
    </div>
  );
}

function TutorialStep3({ onAction }: { onAction: () => void }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-amber-50 border border-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <Link2 className="w-8 h-8 text-amber-500" />
      </div>
      <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">Select Your Company</h3>
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
        If you have multiple companies in QuickBooks, you'll be asked to <strong className="text-foreground">choose which company</strong> to connect. Select the business you want us to analyze.
      </p>
      <div className="bg-muted/50 rounded-xl p-5 border border-border">
        <p className="text-xs text-muted-foreground mb-3">If prompted, you'll see your companies:</p>
        <div className="bg-white rounded-lg border border-border p-4 space-y-2 text-left">
          <p className="text-xs font-medium text-foreground mb-2">Which company do you want to connect?</p>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start text-xs border-green-300 bg-green-50 text-green-700 hover:bg-green-100"
            onClick={onAction}
            data-testid="qb-tutorial-action-3"
          >
            <MousePointerClick className="w-3.5 h-3.5 mr-2" />
            Click: Your Business Name Ltd.
          </Button>
          <div className="w-full text-left px-3 py-2 text-xs text-muted-foreground border border-border rounded-md">
            Another Company Inc.
          </div>
          <p className="text-[10px] text-muted-foreground pt-1">If you only have one company, this step is skipped automatically</p>
        </div>
      </div>
    </div>
  );
}

function TutorialStep4({ onAction }: { onAction: () => void }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-green-50 border border-green-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <BarChart3 className="w-8 h-8 text-green-600" />
      </div>
      <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">You're Redirected Back</h3>
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
        After authorizing, QuickBooks will <strong className="text-foreground">redirect you back here automatically</strong>. You'll see a confirmation that QuickBooks is connected, then you can generate your health report.
      </p>
      <div className="bg-muted/50 rounded-xl p-5 border border-border">
        <p className="text-xs text-muted-foreground mb-3">You'll be brought back to this screen:</p>
        <div className="bg-white rounded-lg border border-border p-4 space-y-3">
          <div className="flex items-center justify-center gap-2 py-3">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
            <span className="text-sm font-medium text-green-700">QuickBooks Connected</span>
          </div>
          <Button
            size="sm"
            className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-dark text-xs font-bold"
            onClick={onAction}
            data-testid="qb-tutorial-action-4"
          >
            <MousePointerClick className="w-3.5 h-3.5 mr-1.5" />
            Click: Generate Health Report
          </Button>
        </div>
      </div>
    </div>
  );
}

function TutorialStep5({ onFinish }: { onFinish: () => void }) {
  return (
    <div className="text-center py-4">
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle2 className="w-10 h-10 text-green-600" />
      </div>
      <h3 className="font-heading font-bold text-2xl text-brand-dark mb-3">You're Ready.</h3>
      <p className="text-muted-foreground mb-8 leading-relaxed">
        You now know exactly what to expect. The whole process takes under a minute — just sign in, authorize, and you're done.
      </p>
      <Button
        size="lg"
        className="w-full h-14 text-lg rounded-xl bg-[#2ca01c] hover:bg-[#238016] text-white font-bold"
        onClick={onFinish}
        data-testid="qb-tutorial-action-finish"
      >
        Go Connect QuickBooks
      </Button>
    </div>
  );
}

const TOTAL_STEPS = 5;

export default function QBTutorial({ onClose }: QBTutorialProps) {
  const [step, setStep] = useState(1);
  const [canAdvance, setCanAdvance] = useState(false);

  const handleAction = () => {
    setCanAdvance(true);
  };

  const goNext = () => {
    if (step < TOTAL_STEPS) {
      setStep(s => s + 1);
      setCanAdvance(false);
    }
  };

  const goBack = () => {
    if (step > 1) {
      setStep(s => s - 1);
      setCanAdvance(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative bg-background rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-background border-b border-border px-5 py-4 flex items-center justify-between rounded-t-2xl z-10">
          <div>
            <p className="text-xs text-muted-foreground">Guided Tutorial</p>
            <p className="text-sm font-bold text-brand-dark">Step {step} of {TOTAL_STEPS}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i + 1 <= step ? "bg-[#2ca01c]" : "bg-muted"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
              data-testid="qb-tutorial-exit"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        <div className="px-5 py-6">
          {step === 1 && <TutorialStep1 onAction={handleAction} />}
          {step === 2 && <TutorialStep2 onAction={handleAction} />}
          {step === 3 && <TutorialStep3 onAction={handleAction} />}
          {step === 4 && <TutorialStep4 onAction={handleAction} />}
          {step === 5 && <TutorialStep5 onFinish={onClose} />}
        </div>

        {step < TOTAL_STEPS && (
          <div className="sticky bottom-0 bg-background border-t border-border px-5 py-4 flex items-center justify-between rounded-b-2xl">
            <Button
              variant="ghost"
              size="sm"
              onClick={goBack}
              disabled={step === 1}
              className="text-muted-foreground"
              data-testid="qb-tutorial-back"
            >
              <ArrowLeft className="w-4 h-4 mr-1" /> Back
            </Button>
            <Button
              size="sm"
              onClick={goNext}
              disabled={!canAdvance}
              className="bg-[#2ca01c] hover:bg-[#238016] text-white font-bold"
              data-testid="qb-tutorial-next"
            >
              Next <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
