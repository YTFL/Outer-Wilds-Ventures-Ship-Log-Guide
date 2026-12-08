import React from 'react';

interface ConsentModalProps {
  onLaunchNormal: () => void;
  onLaunchSpoilerFree: () => void;
}

export const ConsentModal: React.FC<ConsentModalProps> = ({
  onLaunchNormal,
  onLaunchSpoilerFree,
}) => {
  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-4 backdrop-blur-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consent-title"
    >
      <div className="relative w-full max-w-lg bg-log-bg border-2 border-lightblue text-log-text p-6 font-space-mono">
        <h2
          id="consent-title"
          className="font-serif text-lg uppercase text-white mb-3 tracking-wide"
        >
          Spoiler Warning — Ship Log
        </h2>
        <p className="text-xs leading-relaxed mb-4">
          This interactive Archaeologist Guide contains full Ship Log entries,
          locations, and rumor connections for{' '}
          <span className="text-white">Outer Wilds</span> and{' '}
          <span className="text-white">Echoes of the Eye</span>.
        </p>
        <p className="text-xs leading-relaxed mb-6">
          If you have not yet completed your expedition, you can launch in{' '}
          <span className="text-white">Spoiler-Free Mode</span> to redact all
          titles and log entries.
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          <button
            type="button"
            onClick={onLaunchNormal}
            className="px-4 py-2 bg-card-green hover:bg-card-green-hover text-card-green-text font-bold text-xs cursor-pointer transition-colors"
          >
            Launch --|-..|-.
          </button>
          <button
            type="button"
            onClick={onLaunchSpoilerFree}
            className="px-4 py-2 bg-card-grey hover:bg-card-grey-hover text-card-grey-text font-bold text-xs cursor-pointer transition-colors"
          >
            Hide Spoilers
          </button>
        </div>

        <div className="flex items-end justify-between gap-4 border-t border-lightblue/30 pt-4">
          <img
            src="/assets/consent-xYUHOZ_V.svg"
            alt="Outer Wilds Logs Mascot"
            className="w-20 h-20 flex-shrink-0 object-contain"
          />
          <p className="text-[11px] leading-snug text-log-text/80">
            Fair Use Notice: Fan-made interactive reference recreating the
            Ship Log UI layout for exploration and study.
          </p>
        </div>
      </div>
    </div>
  );
};
