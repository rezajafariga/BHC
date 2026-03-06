import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import StepIndicator from "@/components/StepIndicator";
import { ExternalLink, Check } from "lucide-react";
import { useState } from "react";

export default function ConnectQB() {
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
        <h2 className="font-heading font-bold text-lg">Connect QuickBooks</h2>
      </header>

      <main className="flex-1 flex flex-col px-6 pt-8 max-w-md mx-auto w-full">
        <StepIndicator currentStep={2} className="mb-8" />

        <div className="mb-10 text-center">
          <div className="w-16 h-16 bg-green-100 text-green-700 rounded-2xl flex items-center justify-center mx-auto mb-4 font-bold text-3xl">
            qb
          </div>
          <h1 className="text-2xl font-bold mb-2">Link QuickBooks Online</h1>
          <p className="text-muted-foreground text-sm">
            We will securely analyze your bookkeeping data to generate cash flow insights and profitability metrics.
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 mb-8 text-center shadow-sm">
          <h3 className="font-bold mb-2">What we look at:</h3>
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
            >
              <Check className="mr-2 w-5 h-5" /> Connected Successfully
            </Button>
          )}

          <Link href="/report">
            <Button 
              size="lg" 
              className="w-full h-14 text-lg rounded-xl shadow-soft"
              disabled={!isConnected}
            >
              Generate Health Report
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
