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
      <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto scrollbar-off bg-log-bg border-2 border-lightblue text-log-text p-6 font-space-mono">
        <h2
          id="consent-title"
          className="font-serif text-lg uppercase text-white mb-3 tracking-wide"
        >
          A Note Before You Explore
        </h2>

        <p className="text-xs leading-relaxed mb-3 text-white font-bold">
          Outer Wilds is best experienced on your own.
        </p>

        <p className="text-xs leading-relaxed mb-3">
          The joy of this game comes from exploration, curiosity, discovery, and
          connecting the dots yourself. If you&apos;re just starting your
          journey, I strongly encourage you to play without guides and
          experience the mysteries firsthand.
        </p>

        <p className="text-xs leading-relaxed mb-3">
          This guide is intended to help when you&apos;re stuck, not to dictate
          how you should play.
        </p>

        <ul className="text-xs leading-relaxed mb-3 space-y-1.5 list-disc pl-5">
          <li>
            Use the <span className="text-white">Rumor Map</span> to keep track
            of discoveries and connections.
          </li>
          <li>
            Refer to the <span className="text-white">Progression Guide</span>{' '}
            only when you need a hint or aren&apos;t sure where to go next.
          </li>
          <li className="text-white font-bold">
            You do not need to follow the guide&apos;s order.{' '}
            <span className="font-normal text-log-text">
              Explore wherever your curiosity takes you.
            </span>
          </li>
          <li>
            Avoid looking up information you haven&apos;t discovered yet unless
            you genuinely need help.
          </li>
        </ul>

        <p className="text-xs leading-relaxed mb-3">
          There is no single correct order to explore the solar system. Your
          journey should be your own.
        </p>

        <p className="text-xs leading-relaxed mb-4 text-white font-bold">
          Stay curious. Explore at your own pace. And above all, enjoy your
          journey.
        </p>

        <p className="text-[11px] leading-relaxed mb-5 text-log-text/85 border-t border-lightblue/30 pt-3">
          <span className="text-orange font-bold">Spoiler Warning:</span>{' '}
          Contains full Ship Log entries for{' '}
          <span className="text-white">Outer Wilds</span> and{' '}
          <span className="text-white">Echoes of the Eye</span>. Launch in{' '}
          <span className="text-white">Spoiler-Free Mode</span> to redact
          undiscovered titles and log entries until you check them off.
        </p>

        <div className="flex flex-wrap gap-3 mb-5">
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
            src="/assets/consent.svg"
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
