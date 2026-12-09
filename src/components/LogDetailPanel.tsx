import React from 'react';
import { CATEGORY_MAP } from '../data/shipLogData';
import type {
  ProgressionTab,
  SelectedDetail,
  UnlockedBulletsMap,
} from '../types/shipLog';
import { getNodeProgress } from '../utils/shipLogProgress';
import { CloseIcon } from './Icons';

interface LogDetailPanelProps {
  detail: SelectedDetail | null;
  spoilerFreeMode: boolean;
  unlockedBullets: UnlockedBulletsMap;
  onToggleBullet: (nodeId: string, bulletIndex: number) => void;
  onSetNodeComplete: (nodeId: string, unlockAll: boolean) => void;
  onOpenInGuide: (nodeId: string, tab: ProgressionTab) => void;
  onClose: () => void;
}

export const LogDetailPanel: React.FC<LogDetailPanelProps> = ({
  detail,
  spoilerFreeMode,
  unlockedBullets,
  onToggleBullet,
  onSetNodeComplete,
  onOpenInGuide,
  onClose,
}) => {
  if (!detail) return null;

  const isNode = detail.kind === 'node';
  const title = isNode
    ? detail.node.title
    : `${detail.fromTitle} → ${detail.toTitle}`;

  const entries = isNode ? detail.node.entries : [detail.edge.rumorText];

  const nodeProgress = isNode
    ? getNodeProgress(detail.node, unlockedBullets)
    : null;
  const isNodeRevealed =
    !spoilerFreeMode ||
    (nodeProgress !== null && nodeProgress.status !== 'undiscovered');

  const badgeColor =
    isNode && isNodeRevealed
      ? CATEGORY_MAP[detail.node.category].baseColor
      : '#7f807a';
  const unlockedSet = isNode
    ? new Set(unlockedBullets[detail.node.id] ?? [])
    : new Set<number>();

  const targetGuideTab: ProgressionTab | null = isNode
    ? detail.node.category === 'blue'
      ? 'dlc'
      : 'base'
    : null;

  return (
    <div className="loggo absolute bottom-0 w-full z-30 pointer-events-none">
      <div className="bg-log-bg border-2 text-log-text border-lightblue box-border mx-4 bottom-4 relative pointer-events-auto shadow-lg">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-b border-lightblue/40">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-3 h-3 inline-block flex-shrink-0"
              style={{ backgroundColor: badgeColor }}
            />
            <h4
              className={`text-sm font-bold text-white truncate ${
                isNode ? (isNodeRevealed ? 'font-space-mono' : 'font-flow-block') : spoilerFreeMode ? 'font-flow-block' : 'font-space-mono'
              }`}
            >
              {title}
            </h4>
            {detail.kind === 'rumor' && (
              <span className="text-[11px] font-space-mono text-lightblue uppercase flex-shrink-0">
                Rumor
              </span>
            )}
            {nodeProgress && (
              <span
                className={`text-[11px] font-space-mono px-1.5 py-0.5 border flex-shrink-0 ${
                  nodeProgress.status === 'complete'
                    ? 'border-card-green-hover text-card-green-hover'
                    : nodeProgress.status === 'partial'
                      ? 'border-orange text-orange'
                      : 'border-lightblue/50 text-log-text/70'
                }`}
              >
                {nodeProgress.unlockedCount}/{nodeProgress.totalCount} logged
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 font-space-mono text-[11px]">
            {isNode && nodeProgress && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onSetNodeComplete(
                      detail.node.id,
                      nodeProgress.status !== 'complete'
                    )
                  }
                  className="px-2 py-1 border border-lightblue/60 hover:border-orange text-white cursor-pointer transition-colors"
                >
                  {nodeProgress.status === 'complete'
                    ? 'Clear Node'
                    : 'Unlock All'}
                </button>
                {targetGuideTab && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenInGuide(detail.node.id, targetGuideTab)
                    }
                    className="px-2 py-1 border border-orange/70 bg-orange/10 hover:bg-orange/25 text-orange cursor-pointer transition-colors"
                  >
                    Open in Guide
                  </button>
                )}
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close ship log entry"
              className="text-log-text hover:text-white cursor-pointer p-1 transition-colors"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Entries */}
        <div
          className="overflow-auto scrollbar-off px-4 py-3"
          style={{ maxHeight: '300px' }}
        >
          {isNode ? (
            <div className="space-y-2 text-sm md:text-base font-space-mono">
              {entries.map((entry, idx) => {
                const checked = unlockedSet.has(idx);
                const redactBullet = spoilerFreeMode && !checked;
                const inputId = `detail-bullet-${detail.node.id}-${idx}`;
                return (
                  <label
                    key={idx}
                    htmlFor={inputId}
                    className={`flex items-start gap-3 cursor-pointer select-none p-1.5 -mx-1.5 transition-colors hover:bg-darkblue/40 ${
                      checked ? 'text-white' : 'text-log-text/80'
                    }`}
                  >
                    <input
                      id={inputId}
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleBullet(detail.node.id, idx)}
                      className="sr-only"
                    />
                    <span
                      className="mt-0.5 w-4 h-4 flex items-center justify-center flex-shrink-0 border-2 text-[11px] font-bold transition-colors"
                      style={{
                        backgroundColor: checked ? badgeColor : 'transparent',
                        borderColor: checked ? badgeColor : '#5878b6',
                        color: '#ffffff',
                      }}
                    >
                      {checked ? '✓' : ''}
                    </span>
                    <span
                      className={`leading-snug ${
                        redactBullet ? 'font-flow-block' : ''
                      }`}
                    >
                      {entry}
                    </span>
                  </label>
                );
              })}
            </div>
          ) : (
            <ul
              className={`space-y-2 text-base ${
                spoilerFreeMode ? 'font-flow-block' : 'font-space-mono'
              }`}
            >
              {entries.map((entry, idx) => (
                <li key={idx}>{entry}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
