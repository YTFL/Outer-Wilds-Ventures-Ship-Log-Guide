import React from 'react';
import { CATEGORIES } from '../data/shipLogData';
import type { CategoryId } from '../types/shipLog';
import {
  CloseIcon,
  DiscordIcon,
  OuterWildsWordmark,
} from './Icons';

interface SidebarProps {
  visibleCategories: Record<CategoryId, boolean>;
  showLogCounts: boolean;
  spoilerFreeMode: boolean;
  onToggleCategory: (id: CategoryId) => void;
  onToggleLogCounts: () => void;
  onToggleSpoilerFree: () => void;
  onResetAll: () => void;
  onCloseSidebar: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  visibleCategories,
  showLogCounts,
  spoilerFreeMode,
  onToggleCategory,
  onToggleLogCounts,
  onToggleSpoilerFree,
  onResetAll,
  onCloseSidebar,
}) => {
  return (
    <aside className="flex md:w-80 flex-col w-full flex-shrink-0 text-page-bg">
      <div className="bg-paper h-full overflow-y-auto flex flex-col scrollbar-off">
        {/* Top Header Row */}
        <div className="px-8 py-2 flex flex-row items-center justify-center relative">
          <div className="absolute top-4 left-4">
            <button
              type="button"
              onClick={onCloseSidebar}
              aria-label="Collapse sidebar"
              className="w-6 h-6 flex items-center justify-center rounded-lg text-darkblue hover:bg-darkblue/10 cursor-pointer transition-colors"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onResetAll();
            }}
            className="block"
          >
            <img
              src="/assets/menu_logo-C6rCu2OD.png"
              alt="Website logo"
              width={96}
              height={77}
              className="block"
            />
          </a>
        </div>

        {/* Middle Content */}
        <div className="mx-4 flex-row">
          <div className="font-space-mono text-xs">
            {/* Title Banner */}
            <div className="bg-darkblue text-white text-center px-4 py-2 font-serif mt-4 mb-6 text-base">
              <h1 className="uppercase">OUTER WILDS LOGS</h1>
              <h2>Archaeologist Guide</h2>
            </div>

            {/* Intro Note */}
            <div className="mb-8">
              <ul className="list-disc ml-4">
                <li>
                  Links (rumours) indicate Log sources, which may be found at
                  either side and are not required for Archaeologist
                </li>
              </ul>
            </div>

            {/* Section 1: Ship Log Categories */}
            <div className="bg-orange text-white text-center px-4 py-2 font-serif my-6 text-base">
              <h3>Ship Log Categories</h3>
            </div>

            <div className="mb-8">
              <ul className="space-y-1">
                {CATEGORIES.map((category) => {
                  const isChecked = visibleCategories[category.id];
                  const inputId = `toggle-${category.id}`;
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
                        className="flex items-center gap-2 cursor-pointer select-none py-0.5 hover:opacity-80"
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

            {/* Section 2: Layer Controls */}
            <div className="bg-orange text-white text-center px-4 py-2 font-serif my-6 text-base">
              <h3>Layer Controls</h3>
            </div>

            <div className="mb-8">
              <ul className="space-y-1">
                <li>
                  <input
                    id="toggle-show-log-counts"
                    type="checkbox"
                    checked={showLogCounts}
                    onChange={onToggleLogCounts}
                    className="hidden"
                  />
                  <label
                    htmlFor="toggle-show-log-counts"
                    className="flex items-center gap-2 cursor-pointer select-none py-0.5 hover:opacity-80"
                  >
                    <span
                      className="w-4 h-4 inline-block flex-shrink-0 transition-colors"
                      style={{
                        backgroundColor: showLogCounts
                          ? '#292c54'
                          : 'transparent',
                        border: '2px solid #292c54',
                      }}
                    />
                    <span>Show Log entry counts</span>
                  </label>
                </li>

                <li>
                  <input
                    id="toggle-spoiler-free-mode"
                    type="checkbox"
                    checked={spoilerFreeMode}
                    onChange={onToggleSpoilerFree}
                    className="hidden"
                  />
                  <label
                    htmlFor="toggle-spoiler-free-mode"
                    className="flex items-center gap-2 cursor-pointer select-none py-0.5 hover:opacity-80"
                  >
                    <span
                      className="w-4 h-4 inline-block flex-shrink-0 transition-colors"
                      style={{
                        backgroundColor: spoilerFreeMode
                          ? '#7f807a'
                          : 'transparent',
                        border: '2px solid #7f807a',
                      }}
                    />
                    <span>Spoiler-free mode</span>
                  </label>
                </li>

                <li>
                  <button
                    type="button"
                    onClick={onResetAll}
                    className="flex items-center gap-2 cursor-pointer select-none py-0.5 hover:opacity-80 text-left w-full"
                  >
                    <span className="w-4 h-4 rounded-full bg-card-red inline-block flex-shrink-0" />
                    <span>Reset everything</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Sidebar Footer */}
        <div className="flex-row md:sticky md:bottom-0 mx-auto py-4 flex-1 flex-grow bg-paper flex items-end justify-center gap-6">
          <a
            href="https://discord.gg/csKYR3w"
            target="_blank"
            rel="noreferrer"
            aria-label="Outer Wilds Discord"
            className="text-darkblue hover:text-orange transition-colors"
          >
            <DiscordIcon className="w-6 h-6" />
          </a>
          <a
            href="https://www.mobiusdigitalgames.com/outer-wilds.html"
            target="_blank"
            rel="noreferrer"
            aria-label="Outer Wilds Official Website"
            className="hover:opacity-80 transition-opacity"
          >
            <OuterWildsWordmark className="h-6" />
          </a>
        </div>
      </div>
    </aside>
  );
};
