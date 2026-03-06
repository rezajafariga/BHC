import { MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {isOpen && (
        <div className="fixed bottom-20 right-4 md:right-6 w-[calc(100vw-2rem)] md:w-80 bg-card border border-border rounded-2xl shadow-xl z-50 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
          <div className="bg-brand-dark text-white p-4 flex items-center justify-between">
            <div>
              <h3 className="font-heading font-bold">Need Help?</h3>
              <p className="text-xs text-white/70">Growth Accountants assistant</p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-white hover:bg-white/10 rounded-full" onClick={() => setIsOpen(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          <div className="p-4 h-64 overflow-y-auto flex flex-col gap-4 bg-muted/20">
            <div className="flex gap-3 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-brand-gold/20 flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4 text-brand-gold" />
              </div>
              <div className="bg-card border border-border p-3 rounded-2xl rounded-tl-sm text-sm shadow-sm">
                Hi! I'm here to help you connect your accounts and complete your Business Health Check. What do you need help with?
              </div>
            </div>
          </div>
          
          <div className="p-3 border-t border-border bg-card">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="w-full bg-muted border-none rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold/50"
                data-testid="input-chat"
              />
            </div>
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-brand-dark hover:bg-brand-dark/90 text-brand-gold rounded-full shadow-lg flex items-center justify-center z-50 transition-transform hover:scale-105"
        aria-label="Need help?"
        data-testid="button-chat"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </>
  );
}
