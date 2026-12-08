import React from 'react';
import { CATEGORY_MAP } from '../data/shipLogData';
import type { SelectedDetail } from '../types/shipLog';
import { CloseIcon } from './Icons';

interface LogDetailPanelProps {
  detail: SelectedDetail | null;
  spoilerFreeMode: boolean;
  onClose: () => void;
}

export const LogDetailPanel: React.FC<LogDetailPanelProps> = ({
  detail,
  spoilerFreeMode,
  onClose,
}) => {
  if (!detail) return null;

  const title =
    detail.kind === 'node'
      ? detail.node.title
      : `${detail.fromTitle} → ${detail.toTitle}`;

  const entries =
    detail.kind === 'node' ? detail.node.entries : [detail.edge.rumorText];

  const badgeColor =
    detail.kind === 'node' && !spoilerFreeMode
      ? CATEGORY_MAP[detail.node.category].baseColor
      : '#7f807a';

  return (
    <div className="loggo absolute bottom-0 w-full z-30 pointer-events-none">
      <div className="bg-log-bg border-2 text-log-text border-lightblue box-border mx-4 bottom-4 relative pointer-events-auto shadow-lg">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-lightblue/40">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-3 h-3 inline-block flex-shrink-0"
              style={{ backgroundColor: badgeColor }}
            />
            <h4
              className={`text-sm font-bold text-white truncate ${
                spoilerFreeMode ? 'font-flow-block' : 'font-space-mono'
              }`}
            >
              {title}
            </h4>
            {detail.kind === 'rumor' && (
              <span className="text-[11px] font-space-mono text-lightblue uppercase flex-shrink-0">
                Rumor
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ship log entry"
            className="text-log-text hover:text-white cursor-pointer p-1 transition-colors"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Entries */}
        <div
          className="overflow-auto px-4 py-3"
          style={{ maxHeight: '300px' }}
        >
          <ul
            className={`space-y-2 text-base ${
              spoilerFreeMode ? 'font-flow-block' : 'font-space-mono'
            }`}
          >
            {entries.map((entry, idx) => (
              <li key={idx}>{entry}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
