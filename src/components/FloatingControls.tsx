import React, { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '../data/shipLogData';
import type { AppViewTab, CategoryId } from '../types/shipLog';
import type { TabProgressSummary } from '../utils/shipLogProgress';

interface FloatingControlsProps {
  activeTab: AppViewTab;
  baseSummary: TabProgressSummary;
  dlcSummary: TabProgressSummary;
  visibleCategories: Record<CategoryId, boolean>;
  showLogCounts: boolean;
  spoilerFreeMode: boolean;
  animatePathUnlocks: boolean;
  onSelectTab: (tab: AppViewTab) => void;
  onToggleCategory: (id: CategoryId) => void;
  onToggleLogCounts: () => void;
  onToggleSpoilerFree: () => void;
  onToggleAnimatePathUnlocks: () => void;
  onResetAll: () => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  activeTab,
  baseSummary,
  dlcSummary,
  visibleCategories,
  showLogCounts,
  spoilerFreeMode,
  animatePathUnlocks,
  onSelectTab,
  onToggleCategory,
  onToggleLogCounts,
  onToggleSpoilerFree,
  onToggleAnimatePathUnlocks,
  onResetAll,
}) => {
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const categoriesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!categoriesOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        categoriesRef.current &&
        !categoriesRef.current.contains(e.target as Node)
      ) {
        setCategoriesOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCategoriesOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [categoriesOpen]);

  const activeCategoryCount = CATEGORIES.filter(
    (c) => visibleCategories[c.id]
  ).length;

  const tabs: {
    id: AppViewTab;
    label: string;
    badge?: string;
    accentColor: string;
  }[] = [
    { id: 'map', label: 'Rumor Map', accentColor: '#ff7d24' },
    {
      id: 'base',
      label: 'Base Game',
      badge: `${baseSummary.completedSteps}/${baseSummary.totalSteps}`,
      accentColor: '#388a5d',
    },
    {
      id: 'dlc',
      label: 'DLC: The Stranger',
      badge: `${dlcSummary.completedSteps}/${dlcSummary.totalSteps}`,
      accentColor: '#3280ff',
    },
  ];

  const renderLayerControls = () => (
    <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
      {activeTab === 'map' && (
        <button
          type="button"
          onClick={onToggleLogCounts}
          aria-pressed={showLogCounts}
          className={`flex items-center gap-2 px-3 py-2 border-2 cursor-pointer transition-colors shadow-lg ${
            showLogCounts
              ? 'bg-darkblue border-orange text-white'
              : 'bg-log-bg/95 border-lightblue text-log-text hover:text-white hover:border-orange'
          }`}
        >
          <span
            className="w-3 h-3 inline-block flex-shrink-0"
            style={{
              backgroundColor: showLogCounts ? '#ff7d24' : 'transparent',
              border: '2px solid #ff7d24',
            }}
          />
          <span>Entry Counts</span>
        </button>
      )}

      {activeTab === 'map' && (
        <button
          type="button"
          onClick={onToggleAnimatePathUnlocks}
          aria-pressed={animatePathUnlocks}
          className={`flex items-center gap-2 px-3 py-2 border-2 cursor-pointer transition-colors shadow-lg ${
            animatePathUnlocks
              ? 'bg-darkblue border-orange text-white'
              : 'bg-log-bg/95 border-lightblue text-log-text hover:text-white hover:border-orange'
          }`}
        >
          <span
            className="w-3 h-3 inline-block flex-shrink-0"
            style={{
              backgroundColor: animatePathUnlocks ? '#ff7d24' : 'transparent',
              border: '2px solid #ff7d24',
            }}
          />
          <span>Path Unlocks</span>
        </button>
      )}

      <button
        type="button"
        onClick={onToggleSpoilerFree}
        aria-pressed={spoilerFreeMode}
        className={`flex items-center gap-2 px-3 py-2 border-2 cursor-pointer transition-colors shadow-lg ${
          spoilerFreeMode
            ? 'bg-card-grey border-white text-page-bg font-bold'
            : 'bg-log-bg/95 border-lightblue text-log-text hover:text-white hover:border-orange'
        }`}
      >
        <span
          className="w-3 h-3 inline-block flex-shrink-0"
          style={{
            backgroundColor: spoilerFreeMode ? '#ffffff' : 'transparent',
            border: '2px solid #7f807a',
          }}
        />
        <span>Spoiler-Free</span>
      </button>

      {activeTab === 'map' && (
        <button
          type="button"
          onClick={onResetAll}
          className="flex items-center gap-2 px-3 py-2 bg-log-bg/95 border-2 border-lightblue text-log-text hover:text-white hover:border-card-red cursor-pointer transition-colors shadow-lg"
        >
          <span className="w-3 h-3 rounded-full bg-card-red inline-block flex-shrink-0" />
          <span>Reset View</span>
        </button>
      )}
    </div>
  );

  return (
    <>
      <div className="fixed top-4 left-4 right-4 z-[999] flex flex-wrap items-start justify-between gap-2.5 pointer-events-none font-space-mono text-xs">
      {/* Left: View Switcher + Map Categories */}
      <div className="flex flex-wrap items-start gap-2 pointer-events-auto">
        <nav
          aria-label="Ship Log Views"
          className="flex flex-wrap items-center bg-log-bg/95 border-2 border-lightblue shadow-lg"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center gap-2 px-3 py-2 cursor-pointer transition-colors border-r last:border-r-0 border-lightblue/40 ${
                  isActive
                    ? 'bg-darkblue text-white font-bold'
                    : 'text-log-text hover:text-white hover:bg-darkblue/40'
                }`}
              >
                <span
                  className="w-2 h-2 inline-block flex-shrink-0"
                  style={{
                    backgroundColor: isActive ? tab.accentColor : 'transparent',
                    border: `2px solid ${tab.accentColor}`,
                  }}
                />
                <span className="font-serif uppercase tracking-wider text-[11px]">
                  {tab.label}
                </span>
                {tab.badge && (
                  <span
                    className={`text-[11px] font-bold ${
                      isActive ? 'text-orange' : 'text-lightblue'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {activeTab === 'map' && (
          <div ref={categoriesRef} className="relative">
            <button
              type="button"
              onClick={() => setCategoriesOpen((v) => !v)}
              aria-expanded={categoriesOpen}
              className="flex items-center gap-2 px-3 py-2 bg-log-bg/95 border-2 border-lightblue text-white hover:border-orange cursor-pointer transition-colors shadow-lg"
            >
              <span className="w-2.5 h-2.5 bg-orange inline-block" />
              <span className="font-serif uppercase tracking-wider text-xs">
                Categories
              </span>
              <span className="text-lightblue font-bold">
                ({activeCategoryCount}/{CATEGORIES.length})
              </span>
            </button>

            {categoriesOpen && (
              <div className="mt-2 p-3 bg-log-bg/95 border-2 border-lightblue text-log-text shadow-xl min-w-[260px]">
                <ul className="space-y-1.5">
                  {CATEGORIES.map((category) => {
                    const isChecked = visibleCategories[category.id];
                    const inputId = `floating-toggle-${category.id}`;
                    return (
                      <li key={category.id}>
                        <input
                          id={inputId}
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => onToggleCategory(category.id)}
                          className="hidden"
                        />
                        <label
                          htmlFor={inputId}
                          className="flex items-center gap-2.5 cursor-pointer select-none py-1 hover:text-white transition-colors"
                        >
                          <span
                            className="w-4 h-4 inline-block flex-shrink-0 transition-colors"
                            style={{
                              backgroundColor: isChecked
                                ? category.baseColor
                                : 'transparent',
                              border: isChecked
                                ? '2px solid transparent'
                                : `2px solid ${category.baseColor}`,
                            }}
                          />
                          <span>{category.label}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

        {/* Right: Floating Layer Controls (Top on Guide tabs, Bottom on Rumor Map) */}
        {activeTab !== 'map' && renderLayerControls()}
      </div>

      {activeTab === 'map' && (
        <div className="fixed bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-end gap-2 pointer-events-none font-space-mono text-xs">
          {renderLayerControls()}
        </div>
      )}
    </>
  );
};
