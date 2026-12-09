import React from 'react';

export const MobileNotice: React.FC = () => {
  return (
    <div
      className="md:hidden fixed inset-0 z-[2000] flex items-center justify-center p-5 bg-page-bg text-log-text font-space-mono"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="mobile-notice-title"
    >
      <div className="w-full max-w-md bg-log-bg border-2 border-lightblue p-6 shadow-2xl">
        <div className="flex items-center gap-2.5 mb-3">
          <span className="w-2.5 h-2.5 bg-orange inline-block flex-shrink-0" />
          <span className="text-[11px] uppercase tracking-widest text-lightblue">
            Outer Wilds Ventures
          </span>
        </div>

        <h2
          id="mobile-notice-title"
          className="font-serif text-lg uppercase text-white mb-3 tracking-wide"
        >
          Desktop Required
        </h2>

        <p className="text-xs leading-relaxed text-white font-bold mb-2">
          This website is best optimized for desktop usage and must be opened on
          a desktop.
        </p>

        <p className="text-xs leading-relaxed text-log-text/85 mb-5">
          The interactive Ship Log Rumor Map and progression tracker are
          designed for larger screens with mouse pan/zoom controls. Please visit
          this site on a desktop or laptop browser to explore.
        </p>

        <div className="flex items-end justify-between gap-4 border-t border-lightblue/30 pt-4">
          <img
            src="/assets/consent.svg"
            alt="Outer Wilds Logs Mascot"
            className="w-14 h-14 flex-shrink-0 object-contain"
          />
          <span className="text-[11px] text-orange uppercase tracking-wider">
            Open on Desktop
          </span>
        </div>
      </div>
    </div>
  );
};
