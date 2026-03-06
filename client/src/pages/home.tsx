import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { PlayCircle, ShieldCheck, ArrowRight, Clock, DollarSign, Search, TrendingUp, Eye, Lock, ChevronRight, Copy, CheckCircle2 } from "lucide-react";
import { createSession, getSessionId, getSession, clearSession } from "@/lib/api";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import logoUrl from "@assets/Logo_1772800787455.png";

export default function Home() {
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [credentials, setCredentials] = useState<{ email: string; password: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleStart = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const existing = getSessionId();
    if (existing) {
      try {
        await getSession(existing);
        setLocation("/intro");
        return;
      } catch {
        clearSession();
      }
    }

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const user = await createSession({ email: email.trim() });
      setCredentials({ email: user.email, password: user.password });
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCredentials = async () => {
    if (!credentials) return;
    try {
      await navigator.clipboard.writeText(`Email: ${credentials.email}\nPassword: ${credentials.password}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const handleContinue = () => {
    setLocation("/intro");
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

      <main className="flex-1">
        {/* Hero */}
        <section className="px-6 pt-12 pb-10 max-w-3xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-bold tracking-tight text-brand-dark mb-5 leading-tight" data-testid="text-headline">
            See How Much Cash You Can Recover From Your Business Numbers
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed mb-10" data-testid="text-subheadline">
            Most trades businesses are leaking cash without knowing it. This review shows where your money is sitting or slipping away.
          </p>

          {/* Video Section */}
          <div className="w-full relative aspect-video bg-brand-dark rounded-2xl overflow-hidden mb-8 shadow-lg group cursor-pointer border border-brand-gold/20" data-testid="video-vsl">
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-brand-dark/60 to-brand-dark/90">
              <div className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform mb-4">
                <PlayCircle className="w-10 h-10 text-brand-dark ml-1" />
              </div>
              <p className="text-white font-heading font-bold text-lg">See How It Works</p>
              <p className="text-white/60 text-sm mt-1">2 minute overview</p>
            </div>
          </div>

          {/* Email CTA */}
          <div className="max-w-sm mx-auto mb-6">
            {!credentials ? (
              <form onSubmit={handleStart} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="h-14 text-base rounded-xl text-center"
                  data-testid="input-email"
                />
                {error && <p className="text-sm text-destructive" data-testid="text-error">{error}</p>}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 text-lg rounded-xl shadow-soft bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold group"
                  disabled={loading}
                  data-testid="button-start"
                >
                  {loading ? "Setting up..." : (
                    <>
                      Start Your Free Business Health Check
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
                <p className="text-sm text-muted-foreground">Takes about 3 minutes to grant view access.</p>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-left">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <h3 className="font-heading font-bold text-green-800">Your account is ready!</h3>
                  </div>
                  <p className="text-sm text-green-700 mb-4">Save these credentials to check your report progress anytime:</p>
                  <div className="bg-white rounded-lg p-4 border border-green-100 space-y-2 font-mono text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Email:</span>
                      <span className="font-medium" data-testid="text-cred-email">{credentials.email}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Password:</span>
                      <span className="font-medium" data-testid="text-cred-password">{credentials.password}</span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 w-full text-green-700 border-green-200 hover:bg-green-50"
                    onClick={handleCopyCredentials}
                    data-testid="button-copy-credentials"
                  >
                    {copied ? <><CheckCircle2 className="w-4 h-4 mr-2" /> Copied!</> : <><Copy className="w-4 h-4 mr-2" /> Copy Credentials</>}
                  </Button>
                </div>
                <Button
                  size="lg"
                  className="w-full h-14 text-lg rounded-xl shadow-soft bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold group"
                  onClick={handleContinue}
                  data-testid="button-continue-to-intro"
                >
                  Continue
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            )}
          </div>

          {/* Trust indicators */}
          {!credentials && (
            <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground mb-16">
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 5 minutes</span>
              <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> Bank-level security</span>
            </div>
          )}
        </section>

        {/* Why We're Doing This */}
        <section className="px-6 py-14 bg-card border-y border-border">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-heading font-bold text-brand-dark mb-6">Why We're Doing This</h2>
            <div className="space-y-4 text-[15px] text-muted-foreground leading-relaxed">
              <p>Trades businesses are the backbone of the economy.</p>
              <p>But most of them are too busy running jobs, crews, and projects to dig through bookkeeping, tax filings, and business systems looking for missed money.</p>
              <p>Meanwhile the world is changing fast.</p>
              <p className="text-foreground font-medium">New tax rules.<br/>New software.<br/>New ways to run a business.</p>
              <p>And most trades owners are left trying to keep up while running the day-to-day work.</p>
              <p>We started <strong className="text-brand-dark">Growth Accountants</strong> to fix that.</p>
              <p>Our goal is simple.</p>
              <p>Help trades businesses <strong className="text-brand-dark">recover cash they've already earned</strong>, and show them where money is leaking so they can run stronger companies.</p>
              <p>When you recover cash, you can reinvest it into better systems, better tools, and a stronger business.</p>
              <p className="text-brand-dark font-medium">That's why this Business Health Check exists.</p>
            </div>
          </div>
        </section>

        {/* What The Health Check Looks For */}
        <section className="px-6 py-14">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-heading font-bold text-brand-dark mb-8 text-center">What The Business Health Check Looks For</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="font-heading font-bold text-brand-dark mb-3">Past cash you may still recover</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" /> Missed tax credits</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" /> Adjustments in past filings</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" /> Overpaid tax or GST</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" /> Unclaimed deductions</li>
                </ul>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                  <Search className="w-5 h-5 text-red-500" />
                </div>
                <h3 className="font-heading font-bold text-brand-dark mb-3">Cash you may be losing right now</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" /> Unused software subscriptions</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" /> Unnecessary business expenses</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" /> Inefficient systems and processes</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" /> Vendor or cost structure issues</li>
                </ul>
              </div>
              <div className="p-6 rounded-2xl bg-card border border-border shadow-sm">
                <div className="w-10 h-10 bg-brand-gold/15 rounded-xl flex items-center justify-center mb-4">
                  <TrendingUp className="w-5 h-5 text-brand-gold" />
                </div>
                <h3 className="font-heading font-bold text-brand-dark mb-3">Future cash opportunities</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" /> Tax planning improvements</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" /> Smarter expense structures</li>
                  <li className="flex items-start gap-2"><ChevronRight className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" /> Operational efficiency gains</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 text-center">
              <p className="text-lg font-heading font-bold text-brand-dark">Find cash that can come back to you.</p>
              <p className="text-lg font-heading font-bold text-brand-dark">And stop cash from leaving your business going forward.</p>
            </div>
          </div>
        </section>

        {/* How The Review Works */}
        <section className="px-6 py-14 bg-card border-y border-border">
          <div className="max-w-md mx-auto">
            <h2 className="text-2xl font-heading font-bold text-brand-dark mb-8 text-center">How The Review Works</h2>
            <div className="space-y-5">
              <div className="flex items-start gap-4 p-5 rounded-xl bg-background border border-border shadow-sm">
                <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center font-bold shrink-0 text-lg">1</div>
                <div>
                  <h3 className="font-bold mb-1">Grant view-only access</h3>
                  <p className="text-sm text-muted-foreground">You give view-only access to your bookkeeping and government account.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 rounded-xl bg-background border border-border shadow-sm">
                <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center font-bold shrink-0 text-lg">2</div>
                <div>
                  <h3 className="font-bold mb-1">We review your numbers</h3>
                  <p className="text-sm text-muted-foreground">We review your numbers from the last few years and analyze your current systems.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 rounded-xl bg-background border border-border shadow-sm">
                <div className="w-10 h-10 rounded-full bg-brand-gold text-brand-dark flex items-center justify-center font-bold shrink-0 text-lg">3</div>
                <div>
                  <h3 className="font-bold mb-1">Receive your Health Report</h3>
                  <p className="text-sm text-muted-foreground">You receive a Business Health Report showing where cash can be recovered or saved.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why The Review Is Free */}
        <section className="px-6 py-14">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-heading font-bold text-brand-dark mb-6 text-center">Why The Review Is Free</h2>
            <div className="space-y-4 text-[15px] text-muted-foreground leading-relaxed max-w-lg mx-auto">
              <p>We believe most trades businesses are sitting on money they never realized was there.</p>
              <p>So we made the first step simple.</p>
              <p className="text-brand-dark font-bold text-lg">The review is free.</p>
              <p>If we find recoverable money and you want us to handle the filings or adjustments, we charge <strong className="text-brand-dark">30% of what we recover</strong>.</p>
              <p>If nothing is found, you pay <strong className="text-brand-dark">nothing</strong>.</p>
            </div>
          </div>
        </section>

        {/* Security And Access */}
        <section className="px-6 py-14 bg-brand-dark text-white">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-heading font-bold mb-8 text-center">Security And Access</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                <Eye className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <p className="text-sm text-white/80">We only request <strong className="text-white">view-only access</strong>.</p>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                <Lock className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                <p className="text-sm text-white/80">Access can be <strong className="text-white">removed anytime</strong>.</p>
              </div>
            </div>
            <div className="text-sm text-white/60 space-y-2 max-w-lg mx-auto">
              <p>We cannot change your records, submit filings, or modify your accounts.</p>
              <p>Nothing gets filed without your approval.</p>
              <p>Your information is confidential and used only for the review.</p>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="px-6 py-16 text-center">
          <div className="max-w-sm mx-auto">
            <h2 className="text-2xl font-heading font-bold text-brand-dark mb-3">Ready to find out?</h2>
            <p className="text-muted-foreground mb-6">See what cash you can recover. It's free.</p>
            <Button
              size="lg"
              className="w-full h-14 text-lg rounded-xl shadow-soft bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-bold group"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              data-testid="button-start-bottom"
            >
              Start Your Free Business Health Check
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <p className="text-sm text-muted-foreground mt-3">Takes about 3 minutes to grant view access.</p>
          </div>
        </section>
      </main>

      <footer className="px-6 py-6 border-t border-border bg-brand-dark text-center text-xs text-white/40">
        <p>Growth Accountants Inc. All rights reserved.</p>
      </footer>
    </div>
  );
}
