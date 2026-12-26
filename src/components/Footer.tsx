import { WrenchLogo } from './Icons';

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-xs text-gray-500 sm:flex-row sm:px-6 sm:text-left">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-brand-600 text-white">
            <WrenchLogo className="h-3.5 w-3.5" />
          </span>
          <span className="font-semibold text-gray-800">Mendora</span>
          <span className="text-gray-300">|</span>
          <span>Repair more, replace less.</span>
        </div>
        <p>Community-powered local repair recommendations.</p>
      </div>
    </footer>
  );
}
