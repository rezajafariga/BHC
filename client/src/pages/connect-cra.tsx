import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import StepIndicator from "@/components/StepIndicator";
import { ExternalLink, Info, Check } from "lucide-react";
import { useState } from "react";

export default function ConnectCRA() {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const handleConnect = () => {
    setIsConnecting(true);
    // Simulate connection delay
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col pb-24">
      <header className="px-6 py-6 flex items-center justify-center border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <h2 className="font-heading font-bold text-lg">Connect CRA</h2>
      </header>

      <main className="flex-1 flex flex-col px-6 pt-8 max-w-md mx-auto w-full">
        <StepIndicator currentStep={1} className="mb-8" />

        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 font-bold text-2xl">
            CRA
          </div>
          <h1 className="text-2xl font-bold mb-2">Authorize CRA Access</h1>
          <p className="text-muted-foreground text-sm">
            We need read-only access to your CRA account to analyze your tax standings and find potential deductions.
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-8 flex gap-3 text-blue-800">
          <Info className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-sm">
            You will be redirected to the CRA website to sign in. Once authorized, you will be sent back here automatically.
          </p>
        </div>

        {/* Mockup Steps */}
        <div className="space-y-6 mb-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-primary bg-background text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 font-bold z-10">
              1
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-card shadow-sm">
              <p className="text-sm font-medium">Click "Sign in with a Sign-In Partner"</p>
            </div>
          </div>
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-primary bg-background text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 font-bold z-10">
              2
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-card shadow-sm">
              <p className="text-sm font-medium">Log in using your bank credentials</p>
            </div>
          </div>
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-primary bg-background text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 font-bold z-10">
              3
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-card shadow-sm">
              <p className="text-sm font-medium">Click "I Agree" to authorize HealthCheck</p>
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
            >
              <Check className="mr-2 w-5 h-5" /> Access Granted
            </Button>
          )}

          <Link href="/connect-qb">
            <Button 
              size="lg" 
              className="w-full h-14 text-lg rounded-xl shadow-soft"
              disabled={!isConnected}
            >
              Continue after access is granted
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
