import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocation } from "wouter";
import { ArrowRight, Eye, Shield, Clock, Mail } from "lucide-react";
import StepIndicator from "@/components/StepIndicator";
import { getSessionId, updateUserDetails, clearSession } from "@/lib/api";
import { useState } from "react";
import logoUrl from "@assets/Logo_1772800787455.png";

export default function Intro() {
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [businessNumber, setBusinessNumber] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const sessionId = getSessionId();
    if (!sessionId) {
      setLocation("/");
      return;
    }

    if (!name.trim() || !phone.trim() || !businessNumber.trim() || !companyName.trim()) {
      setError("All fields are required.");
      return;
    }

    setLoading(true);
    try {
      await updateUserDetails(sessionId, {
        name: name.trim(),
        phone: phone.trim(),
        businessNumber: businessNumber.trim(),
        companyName: companyName.trim(),
      });
      setLocation("/connect-cra");
    } catch {
      clearSession();
      setLocation("/");
    } finally {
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
        <StepIndicator currentStep={0} />

        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mt-8 mb-6 flex items-start gap-3">
          <Mail className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
          <p className="text-sm text-green-700">We've sent you an email with your login credentials so you can check your report progress anytime.</p>
        </div>

        <div className="mb-6 text-center">
          <h1 className="text-2xl font-heading font-bold mb-3 text-brand-dark" data-testid="text-intro-title">Tell Us About Your Business</h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            We need a few details so we can set up your Business Health Check and match it to your CRA and bookkeeping accounts.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mb-8">
          <div className="space-y-2">
            <Label htmlFor="name">Your Full Name</Label>
            <Input
              id="name"
              placeholder="John Smith"
              value={name}
              onChange={e => setName(e.target.value)}
              className="h-12 rounded-xl"
              data-testid="input-name"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="(416) 555-1234"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="h-12 rounded-xl"
              data-testid="input-phone"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="businessNumber">CRA Business Number</Label>
            <Input
              id="businessNumber"
              placeholder="123456789 RT0001"
              value={businessNumber}
              onChange={e => setBusinessNumber(e.target.value)}
              className="h-12 rounded-xl"
              data-testid="input-business-number"
            />
            <p className="text-xs text-muted-foreground">Found on your CRA correspondence or Notice of Assessment.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="companyName">Business Name</Label>
            <Input
              id="companyName"
              placeholder="Smith Plumbing Ltd."
              value={companyName}
              onChange={e => setCompanyName(e.target.value)}
              className="h-12 rounded-xl"
              data-testid="input-company"
            />
          </div>

          {error && <p className="text-sm text-destructive" data-testid="text-error">{error}</p>}

          <Button
            type="submit"
            size="lg"
            className="w-full h-14 text-lg rounded-xl shadow-soft group bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold"
            disabled={loading}
            data-testid="button-continue-intro"
          >
            {loading ? "Saving..." : "Continue to CRA Authorization"}
            {!loading && <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />}
          </Button>
        </form>

        <div className="bg-brand-dark/5 border border-border rounded-xl p-4">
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
      </main>
    </div>
  );
}
