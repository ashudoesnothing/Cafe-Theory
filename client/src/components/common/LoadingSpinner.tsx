import { Coffee } from 'lucide-react';

export function LoadingSpinner({ label = 'Brewing...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[240px] gap-4 py-12">
      <div className="w-14 h-14 bg-soft-lavender border-2 border-deep-espresso rounded-xl shadow-brutal-sm flex items-center justify-center animate-bounce">
        <Coffee className="w-7 h-7 text-rich-plum" />
      </div>
      <p className="font-sans text-sm font-semibold text-muted-brown tracking-wide uppercase">
        {label}
      </p>
    </div>
  );
}
