import React, { useState } from 'react';
import { CATEGORIES } from '../data/shipLogData';
import type { CategoryId } from '../types/shipLog';

interface FloatingControlsProps {
  visibleCategories: Record<CategoryId, boolean>;
  showLogCounts: boolean;
  spoilerFreeMode: boolean;
  onToggleCategory: (id: CategoryId) => void;
  onToggleLogCounts: () => void;
  onToggleSpoilerFree: () => void;
  onResetAll: () => void;
}

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  visibleCategories,
  showLogCounts,
  spoilerFreeMode,
  onToggleCategory,
  onToggleLogCounts,
  onToggleSpoilerFree,
  onResetAll,
}) => {
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const activeCategoryCount = CATEGORIES.filter(
    (c) => visibleCategories[c.id]
  ).length;

  return (
    <div className="fixed top-4 left-4 right-4 z-[999] flex flex-wrap items-start justify-between gap-3 pointer-events-none font-space-mono text-xs">
      {/* Left: Floating Ship Log Categories */}
      <div className="relative pointer-events-auto">
        <button
          type="button"
          onClick={() => setCategoriesOpen((v) => !v)}
          aria-expanded={categoriesOpen}
          className="flex items-center gap-2 px-3 py-2 bg-log-bg/95 border-2 border-lightblue text-white hover:border-orange cursor-pointer transition-colors shadow-lg"
        >
          <span className="w-2.5 h-2.5 bg-orange inline-block" />
          <span className="font-serif uppercase tracking-wider text-xs">
            Ship Log Categories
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

      {/* Right: Floating Layer Controls */}
      <div className="flex flex-wrap items-center gap-2 pointer-events-auto">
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

        <button
          type="button"
          onClick={onResetAll}
          className="flex items-center gap-2 px-3 py-2 bg-log-bg/95 border-2 border-lightblue text-log-text hover:text-white hover:border-card-red cursor-pointer transition-colors shadow-lg"
        >
          <span className="w-3 h-3 rounded-full bg-card-red inline-block flex-shrink-0" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};
