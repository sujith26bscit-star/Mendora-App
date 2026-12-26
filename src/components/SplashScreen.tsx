import { useEffect, useState } from 'react';
import { WrenchLogo } from './Icons';

interface SplashScreenProps {
  onComplete: () => void;
  durationMs?: number;
}

export function SplashScreen({
  onComplete,
  durationMs = 1800,
}: SplashScreenProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setExiting(true);
    }, durationMs);

    return () => {
      window.clearTimeout(fadeTimer);
    };
  }, [durationMs]);

  useEffect(() => {
    if (!exiting) return;

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 300);

    return () => {
      window.clearTimeout(doneTimer);
    };
  }, [exiting, onComplete]);

  const handleDismiss = () => {
    if (!exiting) {
      setExiting(true);
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Mendora — Repair Better, Together."
      onClick={handleDismiss}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-white via-brand-50/50 to-gray-50 px-6 text-center transition-opacity duration-300 motion-reduce:transition-none ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="animate-splash-pop flex flex-col items-center motion-reduce:animate-none">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-600 text-white shadow-lg shadow-brand-600/20 ring-8 ring-brand-100/70 sm:h-24 sm:w-24">
          <WrenchLogo className="h-10 w-10 sm:h-12 sm:w-12" />
        </div>

        <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Mendora
        </h1>
        <p className="mt-2 text-sm font-medium tracking-wide text-brand-700 sm:text-base">
          Repair Better, Together.
        </p>

        <div
          className="mt-8 h-1.5 w-36 overflow-hidden rounded-full bg-gray-200 sm:w-44"
          aria-hidden="true"
        >
          <div className="animate-splash-progress h-full w-full rounded-full bg-brand-600 motion-reduce:animate-none" />
        </div>
      </div>

      <button
        type="button"
        onClick={handleDismiss}
        className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] rounded-full px-4 py-2 text-xs font-medium text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-500/40"
      >
        Tap to continue
      </button>
    </div>
  );
}
