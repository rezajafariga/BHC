import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  currentStep: number;
  className?: string;
}

export default function StepIndicator({ currentStep, className }: StepIndicatorProps) {
  const steps = [
    { label: "CRA" },
    { label: "QuickBooks" },
    { label: "Report" }
  ];

  return (
    <div className={cn("w-full px-2", className)}>
      <div className="flex items-center justify-between relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] bg-border z-0"></div>
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-brand-gold z-0 transition-all duration-500"
          style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
        ></div>

        {steps.map((step, index) => {
          const isCompleted = currentStep > index;
          const isActive = currentStep === index;
          
          return (
            <div key={index} className="relative z-10 flex flex-col items-center">
              <div 
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors shadow-sm",
                  isActive ? "border-2 border-brand-gold bg-background text-brand-gold scale-110" : 
                  isCompleted ? "bg-brand-gold text-brand-dark border-none" : 
                  "bg-card text-muted-foreground border-2 border-border"
                )}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : index + 1}
              </div>
              <span className={cn(
                "text-xs font-medium mt-2 absolute -bottom-6 w-max text-center transition-colors",
                isActive ? "text-brand-dark font-bold" : "text-muted-foreground"
              )}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
