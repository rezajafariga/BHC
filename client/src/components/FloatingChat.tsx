import { MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 md:right-6 w-[calc(100vw-2rem)] md:w-80 bg-card border border-border rounded-2xl shadow-xl z-50 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5">
          <div className="bg-primary text-primary-foreground p-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold">AI Assistant</h3>
              <p className="text-xs opacity-90">Online to help you</p>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20 rounded-full" onClick={() => setIsOpen(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          <div className="p-4 h-64 overflow-y-auto flex flex-col gap-4 bg-muted/20">
            <div className="flex gap-3 max-w-[85%]">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4 text-primary" />
              </div>
              <div className="bg-card border border-border p-3 rounded-2xl rounded-tl-sm text-sm shadow-sm">
                Hi! I'm here to help you connect your accounts and generate your health report. Do you need any assistance?
              </div>
            </div>
          </div>
          
          <div className="p-3 border-t border-border bg-card">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Type a message..." 
                className="w-full bg-muted border-none rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-foreground hover:bg-foreground/90 text-background rounded-full shadow-lg flex items-center justify-center z-50 transition-transform hover:scale-105"
        aria-label="Need help?"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        {!isOpen && (
          <span className="absolute right-full mr-4 bg-foreground text-background text-sm font-medium py-1.5 px-3 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 hidden md:block before:absolute before:right-[-6px] before:top-1/2 before:-translate-y-1/2 before:w-3 before:h-3 before:bg-foreground before:rotate-45 before:-z-10">
            Need help?
          </span>
        )}
      </button>
    </>
  );
}
