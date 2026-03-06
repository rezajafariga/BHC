import { Button } from "@/components/ui/button";
import { X, ArrowLeft, ArrowRight, CheckCircle2, MousePointerClick, Search, FileText, Shield } from "lucide-react";
import { useState } from "react";

interface CRATutorialProps {
  onClose: () => void;
}

function TutorialStep1({ onAction }: { onAction: () => void }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <FileText className="w-8 h-8 text-red-500" />
      </div>
      <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">Open CRA My Business Account</h3>
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
        First, you'll go to the CRA website and open the <strong className="text-foreground">My Business Account</strong> login page. This is where you manage your business taxes with the government.
      </p>
      <div className="bg-muted/50 rounded-xl p-5 border border-border">
        <p className="text-xs text-muted-foreground mb-3">You will see a page like this:</p>
        <div className="bg-white rounded-lg border border-border p-4 space-y-3">
          <div className="h-3 w-32 bg-red-200 rounded mx-auto" />
          <div className="h-2 w-48 bg-muted rounded mx-auto" />
          <div className="h-2 w-40 bg-muted rounded mx-auto" />
          <Button
            size="sm"
            className="bg-red-600 hover:bg-red-700 text-white text-xs mt-2"
            onClick={onAction}
            data-testid="tutorial-action-1"
          >
            <MousePointerClick className="w-3.5 h-3.5 mr-1.5" />
            Click: Sign in to My Business Account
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
      <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">Log In to Your Account</h3>
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
        Sign in using <strong className="text-foreground">"Sign in with a Sign-In Partner"</strong> and choose your bank. This is the same secure login you use for online banking.
      </p>
      <div className="bg-muted/50 rounded-xl p-5 border border-border">
        <p className="text-xs text-muted-foreground mb-3">You will see sign-in options like this:</p>
        <div className="bg-white rounded-lg border border-border p-4 space-y-2">
          <div className="h-2.5 w-36 bg-muted rounded mx-auto mb-3" />
          <div className="border border-border rounded-lg p-2.5 text-xs text-muted-foreground">CRA user ID and password</div>
          <Button
            variant="outline"
            size="sm"
            className="w-full border-blue-300 text-blue-700 hover:bg-blue-50 text-xs"
            onClick={onAction}
            data-testid="tutorial-action-2"
          >
            <MousePointerClick className="w-3.5 h-3.5 mr-1.5" />
            Click: Sign in with a Sign-In Partner
          </Button>
          <p className="text-[10px] text-muted-foreground pt-1">Then select your bank and log in as usual</p>
        </div>
      </div>
    </div>
  );
}

function TutorialStep3({ onAction }: { onAction: () => void }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-amber-50 border border-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <Search className="w-8 h-8 text-amber-500" />
      </div>
      <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">Find "Authorize a Representative"</h3>
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
        Once logged in, look in the menu for <strong className="text-foreground">"Authorize a Representative"</strong>. It's usually under the Profile section.
      </p>
      <div className="bg-muted/50 rounded-xl p-5 border border-border">
        <p className="text-xs text-muted-foreground mb-3">Your dashboard will look something like this:</p>
        <div className="bg-white rounded-lg border border-border p-4 text-left space-y-1.5">
          <div className="h-2.5 w-28 bg-red-200 rounded mb-3" />
          <div className="text-xs text-muted-foreground py-1.5 px-2 rounded hover:bg-muted/50">Account Summary</div>
          <div className="text-xs text-muted-foreground py-1.5 px-2 rounded hover:bg-muted/50">Returns and Payments</div>
          <div className="text-xs font-medium py-1.5 px-2 rounded bg-muted/30">Profile</div>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start text-xs text-blue-700 hover:bg-blue-50 pl-6 h-8"
            onClick={onAction}
            data-testid="tutorial-action-3"
          >
            <MousePointerClick className="w-3.5 h-3.5 mr-1.5" />
            Click: Authorize a Representative
          </Button>
        </div>
      </div>
    </div>
  );
}

function TutorialStep4({ onAction, repId }: { onAction: () => void; repId: string }) {
  const [value, setValue] = useState("");
  const isCorrect = value.replace(/\s/g, "") === repId.replace(/\s/g, "");

  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-green-50 border border-green-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
        <FileText className="w-8 h-8 text-green-500" />
      </div>
      <h3 className="font-heading font-bold text-lg text-brand-dark mb-3">Enter Our Rep ID</h3>
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
        On the authorization page, enter Growth Accountants' Business Number below. Then select <strong className="text-foreground">Level 1 (View Only)</strong> access.
      </p>
      <div className="bg-muted/50 rounded-xl p-5 border border-border">
        <p className="text-xs text-muted-foreground mb-3">Practice entering our Rep ID:</p>
        <div className="bg-white rounded-lg border border-border p-4 space-y-3 text-left">
          <div>
            <label className="text-xs font-medium text-foreground block mb-1.5">Representative's Business Number</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder={repId}
                value={value}
                onChange={e => setValue(e.target.value)}
                className="flex-1 px-3 py-2 text-sm border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                data-testid="tutorial-input-repid"
              />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1.5">Our Rep ID: <strong className="text-foreground font-mono">{repId}</strong></p>
          </div>
          <div>
            <label className="text-xs font-medium text-foreground block mb-1.5">Authorization Level</label>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded border border-green-300 bg-green-50">
                <div className="w-3.5 h-3.5 rounded-full border-2 border-green-500 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                </div>
                <span className="text-xs font-medium text-green-700">Level 1 — View Only</span>
              </div>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded border border-border">
                <div className="w-3.5 h-3.5 rounded-full border-2 border-muted-foreground/30" />
                <span className="text-xs text-muted-foreground">Level 2 — View and Update</span>
              </div>
            </div>
          </div>
          <Button
            size="sm"
            className="w-full bg-green-600 hover:bg-green-700 text-white text-xs"
            onClick={onAction}
            disabled={!isCorrect}
            data-testid="tutorial-action-4"
          >
            <MousePointerClick className="w-3.5 h-3.5 mr-1.5" />
            {isCorrect ? "Click: Confirm Authorization" : "Type the Rep ID above first"}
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
        You now know exactly what to do on the CRA website. It should take about 2 minutes.
      </p>
      <Button
        size="lg"
        className="w-full h-14 text-lg rounded-xl bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
        onClick={onFinish}
        data-testid="tutorial-action-finish"
      >
        Go Authorize CRA Access
      </Button>
    </div>
  );
}

const TOTAL_STEPS = 5;
const REP_ID = "BN 123456789";

export default function CRATutorial({ onClose }: CRATutorialProps) {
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
        {/* Header */}
        <div className="sticky top-0 bg-background border-b border-border px-5 py-4 flex items-center justify-between rounded-t-2xl z-10">
          <div>
            <p className="text-xs text-muted-foreground">Guided Tutorial</p>
            <p className="text-sm font-bold text-brand-dark">Step {step} of {TOTAL_STEPS}</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Progress dots */}
            <div className="flex gap-1.5">
              {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i + 1 <= step ? "bg-brand-gold" : "bg-muted"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
              data-testid="tutorial-exit"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-5 py-6">
          {step === 1 && <TutorialStep1 onAction={handleAction} />}
          {step === 2 && <TutorialStep2 onAction={handleAction} />}
          {step === 3 && <TutorialStep3 onAction={handleAction} />}
          {step === 4 && <TutorialStep4 onAction={handleAction} repId={REP_ID} />}
          {step === 5 && <TutorialStep5 onFinish={onClose} />}
        </div>

        {/* Footer navigation */}
        {step < TOTAL_STEPS && (
          <div className="sticky bottom-0 bg-background border-t border-border px-5 py-4 flex items-center justify-between rounded-b-2xl">
            <Button
              variant="ghost"
              size="sm"
              onClick={goBack}
              disabled={step === 1}
              className="text-muted-foreground"
              data-testid="tutorial-back"
            >
              <ArrowLeft className="w-4 h-4 mr-1" /> Back
            </Button>
            <Button
              size="sm"
              onClick={goNext}
              disabled={!canAdvance}
              className="bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
              data-testid="tutorial-next"
            >
              Next <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
