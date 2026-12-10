import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BASE_LOCATION_GROUPS,
  DLC_LOCATION_GROUPS,
  getLocationGroupForNode,
} from '../data/locationGroups';
import {
  BASE_GAME_PROGRESSION,
  DLC_PROGRESSION,
} from '../data/progressionData';
import { CATEGORIES, CATEGORY_MAP, SHIP_LOG_NODES } from '../data/shipLogData';
import type {
  GuideOrderMode,
  ProgressionStep,
  ProgressionTab,
  ShipLogNode,
  UnlockedBulletsMap,
} from '../types/shipLog';
import {
  getStepUnlockedCount,
  getTabProgressSummary,
  isStepCompleted,
} from '../utils/shipLogProgress';

function highlightText(text: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  if (parts.length === 1) return text;
  const lowerQ = q.toLowerCase();
  return parts.map((part, i) =>
    part.toLowerCase() === lowerQ ? (
      <mark
        key={i}
        className="bg-orange/30 text-orange font-bold px-0.5 rounded-[2px]"
      >
        {part}
      </mark>
    ) : (
      part
    )
  );
}

interface ProgressionGuideProps {
  tab: ProgressionTab;
  orderMode: GuideOrderMode;
  unlockedBullets: UnlockedBulletsMap;
  spoilerFreeMode: boolean;
  focusedNodeId: string | null;
  collapsedSections: Record<string, boolean>;
  expandedEntries: Record<string, boolean>;
  onChangeCollapsedSections: (
    updater:
      | Record<string, boolean>
      | ((prev: Record<string, boolean>) => Record<string, boolean>)
  ) => void;
  onChangeExpandedEntries: (
    updater:
      | Record<string, boolean>
      | ((prev: Record<string, boolean>) => Record<string, boolean>)
  ) => void;
  onChangeOrderMode: (mode: GuideOrderMode) => void;
  onClearFocusedNode: () => void;
  onToggleStep: (step: ProgressionStep) => void;
  onToggleBullet: (nodeId: string, bulletIndex: number) => void;
  onShowOnMap: (nodeId: string) => void;
  onResetTabProgress: (tab: ProgressionTab) => void;
}

type StepFilter = 'all' | 'remaining' | 'completed';

const ORDER_MODE_OPTIONS: { id: GuideOrderMode; label: string }[] = [
  { id: 'acts', label: 'Guided (Acts)' },
  { id: 'location', label: 'By Location' },
  { id: 'category', label: 'By Mystery' },
];

export const ProgressionGuide: React.FC<ProgressionGuideProps> = ({
  tab,
  orderMode,
  unlockedBullets,
  spoilerFreeMode,
  focusedNodeId,
  collapsedSections,
  expandedEntries,
  onChangeCollapsedSections: setCollapsedSections,
  onChangeExpandedEntries: setExpandedEntries,
  onChangeOrderMode,
  onClearFocusedNode,
  onToggleStep,
  onToggleBullet,
  onShowOnMap,
  onResetTabProgress,
}) => {
  const [filter, setFilter] = useState<StepFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [highlightedStepId, setHighlightedStepId] = useState<string | null>(
    null
  );
  const [showTopButton, setShowTopButton] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Record<string, HTMLElement | null>>({});

  const steps = tab === 'base' ? BASE_GAME_PROGRESSION : DLC_PROGRESSION;

  const nodeMap = useMemo(
    () => Object.fromEntries(SHIP_LOG_NODES.map((n) => [n.id, n])) as Record<string, ShipLogNode>,
    []
  );

  const stepMap = useMemo(
    () => Object.fromEntries(steps.map((s) => [s.stepId, s])) as Record<string, ProgressionStep>,
    [steps]
  );

  const stepIndexMap = useMemo(
    () => Object.fromEntries(steps.map((s, idx) => [s.stepId, idx + 1])),
    [steps]
  );

  const visitCountByNode = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const s of steps) {
      counts[s.nodeId] = (counts[s.nodeId] ?? 0) + 1;
    }
    return counts;
  }, [steps]);

  const summary = useMemo(
    () => getTabProgressSummary(tab, unlockedBullets),
    [tab, unlockedBullets]
  );

  const getSectionKey = React.useCallback(
    (step: ProgressionStep): string => {
      if (orderMode === 'location') {
        return `${tab}-loc-${getLocationGroupForNode(tab, step.nodeId).id}`;
      }
      if (orderMode === 'category') {
        const node = nodeMap[step.nodeId];
        return `${tab}-cat-${node?.category ?? 'grey'}`;
      }
      return `${tab}-act-${step.act}`;
    },
    [orderMode, tab, nodeMap]
  );

  // Reset transient filters/confirm when switching between Base Game & DLC tabs
  useEffect(() => {
    setConfirmReset(false);
    setSearchQuery('');
    setFilter('all');
    setShowTopButton(false);
  }, [tab]);

  // Scroll to focused node when jumping from Rumor Map ("Open in Guide")
  useEffect(() => {
    if (!focusedNodeId) return;
    const match = steps.find((s) => s.nodeId === focusedNodeId);
    if (!match) return;
    setFilter('all');
    setSearchQuery('');
    setCollapsedSections((prev) => ({ ...prev, [getSectionKey(match)]: false }));
    setExpandedEntries((prev) => ({ ...prev, [match.stepId]: true }));
    setHighlightedStepId(match.stepId);

    const timer = window.setTimeout(() => {
      const el = stepRefs.current[match.stepId];
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocusedNode();
    }, 60);

    return () => window.clearTimeout(timer);
  }, [focusedNodeId, steps, onClearFocusedNode, getSectionKey]);

  // Clear highlight ring after a short delay
  useEffect(() => {
    if (!highlightedStepId) return;
    const timer = window.setTimeout(() => setHighlightedStepId(null), 2400);
    return () => window.clearTimeout(timer);
  }, [highlightedStepId]);

  const scrollToStep = (stepId: string) => {
    const target = stepMap[stepId];
    if (target) {
      setCollapsedSections((prev) => ({
        ...prev,
        [getSectionKey(target)]: false,
      }));
    }
    setFilter('all');
    setSearchQuery('');
    setHighlightedStepId(stepId);
    window.setTimeout(() => {
      stepRefs.current[stepId]?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 40);
  };

  const toggleSection = (sectionKey: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  };

  const scrollToTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const isScrolled = e.currentTarget.scrollTop > 120;
    if (isScrolled !== showTopButton) {
      setShowTopButton(isScrolled);
    }
  };

  const filteredSteps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return steps.filter((step) => {
      const done = isStepCompleted(step, unlockedBullets);
      if (filter === 'remaining' && done) return false;
      if (filter === 'completed' && !done) return false;
      if (!q) return true;

      const node = nodeMap[step.nodeId];
      const bulletText = step.specificBulletsUnlocked
        .map((i) => node?.entries[i] ?? '')
        .join(' ')
        .toLowerCase();
      return (
        step.stepTitle.toLowerCase().includes(q) ||
        step.actTitle.toLowerCase().includes(q) ||
        (step.timingTag?.toLowerCase().includes(q) ?? false) ||
        step.actionableInstructions.toLowerCase().includes(q) ||
        (node?.title.toLowerCase().includes(q) ?? false) ||
        bulletText.includes(q)
      );
    });
  }, [steps, unlockedBullets, filter, searchQuery, nodeMap]);

  interface SectionGroup {
    key: string;
    badge: string;
    badgeColor?: string;
    shortLabel: string;
    title: string;
    allSteps: ProgressionStep[];
    steps: ProgressionStep[];
  }

  const allSections = useMemo((): Omit<SectionGroup, 'steps'>[] => {
    if (orderMode === 'location') {
      const defs = tab === 'dlc' ? DLC_LOCATION_GROUPS : BASE_LOCATION_GROUPS;
      const groups: Omit<SectionGroup, 'steps'>[] = defs.map((def) => ({
        key: `loc-${def.id}`,
        badge: 'LOCATION',
        shortLabel: def.shortLabel,
        title: def.label,
        allSteps: steps.filter(
          (s) => getLocationGroupForNode(tab, s.nodeId).id === def.id
        ),
      }));
      return groups.filter((g) => g.allSteps.length > 0);
    }

    if (orderMode === 'category') {
      return CATEGORIES.map((cat) => ({
        key: `cat-${cat.id}`,
        badge: 'MYSTERY',
        badgeColor: cat.baseColor,
        shortLabel: cat.label,
        title: cat.label,
        allSteps: steps.filter((s) => nodeMap[s.nodeId]?.category === cat.id),
      })).filter((g) => g.allSteps.length > 0);
    }

    const seen = new Map<number, string>();
    for (const s of steps) {
      if (!seen.has(s.act)) seen.set(s.act, s.actTitle);
    }
    return Array.from(seen.entries()).map(([act, actTitle]) => ({
      key: `act-${act}`,
      badge: `ACT ${act}`,
      shortLabel: `Act ${act}`,
      title: actTitle,
      allSteps: steps.filter((s) => s.act === act),
    }));
  }, [orderMode, tab, steps, nodeMap]);

  const visibleSections = useMemo((): SectionGroup[] => {
    const filteredSet = new Set(filteredSteps.map((s) => s.stepId));
    return allSections
      .map((sec) => ({
        ...sec,
        steps: sec.allSteps.filter((s) => filteredSet.has(s.stepId)),
      }))
      .filter((sec) => sec.steps.length > 0);
  }, [allSections, filteredSteps]);

  const progressPct =
    summary.totalBullets > 0
      ? Math.round((summary.completedBullets / summary.totalBullets) * 100)
      : 0;

  const isDlc = tab === 'dlc';
  const accentHex = isDlc ? '#3280ff' : '#388a5d';

  const allSectionsCollapsed =
    allSections.length > 0 &&
    allSections.every((sec) => Boolean(collapsedSections[sec.key]));

  const handleToggleAllSections = () => {
    if (allSectionsCollapsed) {
      setCollapsedSections({});
    } else {
      const next: Record<string, boolean> = {};
      for (const sec of allSections) next[sec.key] = true;
      setCollapsedSections(next);
    }
  };

  return (
    <div
      ref={scrollContainerRef}
      onScroll={handleScroll}
      className="h-full w-full overflow-y-auto scrollbar-off bg-page-bg text-log-text font-space-mono"
    >
      <div className="max-w-5xl mx-auto px-4 md:px-8 pt-24 pb-20">
        {/* Header & Progress Card */}
        <section className="bg-log-bg border-2 border-lightblue p-5 md:p-6 mb-6 shadow-xl">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <span
                  className="w-3 h-3 inline-block flex-shrink-0"
                  style={{ backgroundColor: accentHex }}
                />
                <span className="text-[11px] uppercase tracking-widest text-lightblue">
                  {isDlc ? 'Echoes of the Eye' : 'Base Expedition'}
                </span>
              </div>
              <h1 className="font-serif text-xl md:text-2xl uppercase tracking-wide text-white">
                {isDlc
                  ? 'The Stranger — Progression Guide'
                  : 'Outer Wilds — Progression Guide'}
              </h1>
              <p className="text-xs text-log-text/85 mt-1 max-w-2xl leading-relaxed">
                {orderMode === 'acts'
                  ? 'Ordered by narrative-investigative discovery with multi-visit revisits for prerequisite-gated bullets. Checking off any step or bullet syncs directly with the Rumor Map.'
                  : orderMode === 'location'
                    ? 'Grouped by planet and region so you can explore in any order you like. Checking off any step or bullet syncs directly with the Rumor Map.'
                    : 'Grouped by Ship Log mystery thread to help you trace connected rumors at your own pace. Checking off any step or bullet syncs directly with the Rumor Map.'}
              </p>
            </div>

            <div className="flex items-center gap-2">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  disabled={summary.completedBullets === 0}
                  className="px-3 py-1.5 border border-lightblue/60 text-xs text-log-text hover:text-white hover:border-card-red disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  Reset Tab Progress
                </button>
              ) : (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onResetTabProgress(tab);
                      setConfirmReset(false);
                    }}
                    className="px-2.5 py-1.5 bg-card-red text-white font-bold text-xs cursor-pointer hover:bg-card-red-hover hover:text-page-bg transition-colors"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2.5 py-1.5 border border-lightblue text-xs text-log-text hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Progress Bar & Counters */}
          <div className="mb-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
              <span className="text-white font-bold">
                {summary.completedSteps}/{summary.totalSteps} Steps •{' '}
                {summary.completedNodes}/{summary.totalNodes} Nodes Complete •{' '}
                {summary.completedBullets}/{summary.totalBullets} Ship Log Entries
              </span>
              <span className="text-orange font-bold">{progressPct}%</span>
            </div>
            <div className="w-full h-2.5 bg-page-bg border border-lightblue/50 overflow-hidden">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: accentHex,
                }}
              />
            </div>
          </div>

          {/* Filter, Order Switcher, Search & Jump Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-lightblue/30">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', 'remaining', 'completed'] as StepFilter[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    className={`px-2.5 py-1 text-xs border cursor-pointer capitalize transition-colors ${
                      filter === f
                        ? 'bg-darkblue border-orange text-white font-bold'
                        : 'bg-page-bg border-lightblue/50 text-log-text hover:text-white'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div
                className="flex flex-wrap items-center gap-1 border-l border-lightblue/30 pl-3"
                role="group"
                aria-label="Guide order"
              >
                <span className="text-[11px] text-lightblue uppercase mr-1">
                  Order:
                </span>
                {ORDER_MODE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeOrderMode(opt.id)}
                    aria-pressed={orderMode === opt.id}
                    className={`px-2.5 py-1 text-xs border cursor-pointer transition-colors ${
                      orderMode === opt.id
                        ? 'bg-darkblue border-orange text-white font-bold'
                        : 'bg-page-bg border-lightblue/50 text-log-text hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter steps, planets, timings, or log entries..."
              aria-label="Filter progression steps"
              className="flex-1 min-w-[220px] max-w-sm px-3 py-1.5 bg-page-bg border border-lightblue/60 text-white placeholder-log-text/50 text-xs focus:outline-none focus:border-orange"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 mt-3">
            <span className="text-[11px] text-lightblue uppercase mr-1">
              Jump to:
            </span>
            {allSections.map((sec) => (
              <a
                key={sec.key}
                href={`#guide-sec-${tab}-${sec.key}`}
                onClick={() =>
                  setCollapsedSections((prev) => ({
                    ...prev,
                    [sec.key]: false,
                  }))
                }
                className="px-2 py-0.5 text-[11px] bg-page-bg border border-lightblue/40 hover:border-orange text-log-text hover:text-white transition-colors"
              >
                {sec.shortLabel}
              </a>
            ))}
            <button
              type="button"
              onClick={handleToggleAllSections}
              className="ml-auto px-2.5 py-0.5 text-[11px] bg-page-bg border border-lightblue/60 hover:border-orange text-lightblue hover:text-white cursor-pointer transition-colors"
            >
              {allSectionsCollapsed ? 'Expand All' : 'Collapse All'}
            </button>
          </div>
        </section>

        {/* Empty State */}
        {visibleSections.length === 0 && (
          <div className="bg-log-bg border-2 border-lightblue/60 p-8 text-center text-sm text-log-text">
            No steps match your current filter.
          </div>
        )}

        {/* Sections & Steps */}
        <div className="space-y-8">
          {visibleSections.map((group) => {
            const groupDoneCount = group.allSteps.filter((s) =>
              isStepCompleted(s, unlockedBullets)
            ).length;
            const isCollapsed = Boolean(collapsedSections[group.key]);

            return (
              <section
                key={group.key}
                id={`guide-sec-${tab}-${group.key}`}
                className="scroll-mt-24"
              >
                <button
                  type="button"
                  onClick={() => toggleSection(group.key)}
                  aria-expanded={!isCollapsed}
                  className="w-full flex flex-wrap items-center justify-between gap-2 bg-darkblue/90 hover:bg-darkblue border-2 border-lightblue hover:border-orange px-4 py-2.5 mb-3 cursor-pointer transition-colors text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-orange text-sm font-bold w-4 inline-block text-center">
                      {isCollapsed ? '▸' : '▾'}
                    </span>
                    <span
                      className="px-2 py-0.5 font-bold text-xs"
                      style={{
                        backgroundColor: group.badgeColor ?? '#ff7d24',
                        color: group.badgeColor ? '#ffffff' : '#02101b',
                      }}
                    >
                      {group.badge}
                    </span>
                    <h2 className="font-serif text-base md:text-lg uppercase text-white tracking-wide">
                      {group.title}
                    </h2>
                  </div>
                  <span className="text-xs text-lightblue font-bold">
                    {groupDoneCount}/{group.allSteps.length} steps
                  </span>
                </button>

                {!isCollapsed && (
                <div className="space-y-3">
                  {group.steps.map((step) => {
                    const node = nodeMap[step.nodeId];
                    if (!node) return null;

                    const cat = CATEGORY_MAP[node.category];
                    const stepNum = stepIndexMap[step.stepId] ?? 0;
                    const done = isStepCompleted(step, unlockedBullets);
                    const stepUnlocked = getStepUnlockedCount(
                      step,
                      unlockedBullets
                    );
                    const totalInStep = step.specificBulletsUnlocked.length;
                    const isMultiVisit = (visitCountByNode[step.nodeId] ?? 0) > 1;
                    const isHighlighted = highlightedStepId === step.stepId;
                    const unlockedSet = new Set(
                      unlockedBullets[step.nodeId] ?? []
                    );

                    const stepRevealed = !spoilerFreeMode || done;
                    const displayBadgeColor = stepRevealed
                      ? cat.baseColor
                      : '#7f807a';

                    return (
                      <article
                        key={step.stepId}
                        ref={(el) => {
                          stepRefs.current[step.stepId] = el;
                        }}
                        data-step-id={step.stepId}
                        data-node-id={step.nodeId}
                        data-completed={done}
                        onClick={() => onToggleStep(step)}
                        className={`bg-log-bg border-2 p-4 transition-colors cursor-pointer ${
                          isHighlighted
                            ? 'border-orange shadow-lg shadow-orange/20'
                            : done
                              ? 'border-card-green/70 opacity-90'
                              : 'border-lightblue/60 hover:border-lightblue'
                        }`}
                      >
                        {/* Top Row: Checkbox + Step Title + Badges + Show on Map */}
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-2.5">
                          <div className="flex items-start gap-3 min-w-0 flex-1">
                            <button
                              type="button"
                              role="checkbox"
                              aria-checked={done}
                              aria-label={`Mark ${step.stepTitle} complete`}
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleStep(step);
                              }}
                              className="mt-0.5 w-5 h-5 flex items-center justify-center flex-shrink-0 border-2 cursor-pointer transition-colors text-xs font-bold"
                              style={{
                                backgroundColor: done
                                  ? displayBadgeColor
                                  : 'transparent',
                                borderColor: done
                                  ? displayBadgeColor
                                  : '#5878b6',
                                color: '#ffffff',
                              }}
                            >
                              {done ? '✓' : ''}
                            </button>

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-bold text-orange">
                                  #{String(stepNum).padStart(2, '0')}
                                </span>
                                <h3
                                  className={`text-sm md:text-base font-bold text-white font-space-mono ${
                                    done ? 'line-through decoration-white/40' : ''
                                  }`}
                                >
                                  {highlightText(step.stepTitle, searchQuery)}
                                </h3>
                              </div>

                              <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                                <span
                                  className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] text-white ${
                                    !stepRevealed ? 'font-flow-block' : ''
                                  }`}
                                  style={{ backgroundColor: displayBadgeColor }}
                                >
                                  {highlightText(node.title, searchQuery)}
                                </span>

                                {isMultiVisit && (
                                  <span className="px-2 py-0.5 text-[11px] border border-orange/70 text-orange bg-orange/10">
                                    Multi-Visit
                                  </span>
                                )}

                                {step.timingTag && (
                                  <span className="px-2 py-0.5 text-[11px] border border-lightblue/60 text-lightblue bg-page-bg">
                                    ⏱ {highlightText(step.timingTag, searchQuery)}
                                  </span>
                                )}

                                <span className="px-2 py-0.5 text-[11px] border border-lightblue/30 text-log-text/80">
                                  {stepUnlocked}/{totalInStep} bullets
                                </span>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onShowOnMap(step.nodeId);
                            }}
                            className="px-2.5 py-1 border border-lightblue/70 hover:border-orange text-xs text-white bg-page-bg cursor-pointer transition-colors flex-shrink-0"
                          >
                            Show on Map
                          </button>
                        </div>

                        {/* Prerequisites */}
                        {step.prerequisites.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 mb-2.5 pl-8">
                            <span className="text-[11px] text-lightblue uppercase">
                              Leads from:
                            </span>
                            {step.prerequisites.map((prereqId) => {
                              const prereq = stepMap[prereqId];
                              if (!prereq) return null;
                              const prereqDone = isStepCompleted(
                                prereq,
                                unlockedBullets
                              );
                              return (
                                <button
                                  key={prereqId}
                                  type="button"
                                  onClick={() => scrollToStep(prereqId)}
                                  className={`px-2 py-0.5 text-[11px] border cursor-pointer transition-colors ${
                                    prereqDone
                                      ? 'border-white/70 text-white font-bold bg-white/10 hover:border-orange'
                                      : 'border-card-grey/50 text-card-grey hover:border-orange hover:text-white'
                                  }`}
                                >
                                  #{stepIndexMap[prereqId]} {prereq.stepTitle}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Actionable Instructions */}
                        <p
                          className={`text-xs md:text-sm leading-relaxed text-log-text mb-3 pl-8 ${
                            !stepRevealed ? 'font-flow-block' : ''
                          }`}
                        >
                          {highlightText(step.actionableInstructions, searchQuery)}
                        </p>

                        {/* Specific Bullets Unlocked in This Step */}
                        <div className="ml-8 bg-page-bg/80 border border-lightblue/30">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedEntries((prev) => ({
                                ...prev,
                                [step.stepId]: !prev[step.stepId],
                              }));
                            }}
                            aria-expanded={Boolean(expandedEntries[step.stepId])}
                            className="w-full flex items-center justify-between px-3 py-2 text-[11px] uppercase tracking-wider text-lightblue hover:text-white cursor-pointer transition-colors"
                          >
                            <span>
                              Ship Log Entries Unlocked ({stepUnlocked}/
                              {totalInStep})
                            </span>
                            <span className="text-orange font-bold">
                              {expandedEntries[step.stepId] ? '▾' : '▸'}
                            </span>
                          </button>

                          {expandedEntries[step.stepId] && (
                            <div className="space-y-1.5 px-3 pb-3 pt-1 border-t border-lightblue/20">
                              {step.specificBulletsUnlocked.map((bulletIdx) => {
                                const bulletText = node.entries[bulletIdx];
                                const checked = unlockedSet.has(bulletIdx);
                                return (
                                  <button
                                    key={bulletIdx}
                                    type="button"
                                    role="checkbox"
                                    aria-checked={checked}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onToggleBullet(step.nodeId, bulletIdx);
                                    }}
                                    className={`w-full text-left flex items-start gap-2.5 cursor-pointer select-none text-xs leading-snug p-1 -mx-1 hover:bg-darkblue/40 transition-colors ${
                                      spoilerFreeMode && !checked
                                        ? 'font-flow-block'
                                        : ''
                                    } ${checked ? 'text-white' : 'text-log-text/85'}`}
                                  >
                                    <span
                                      className="mt-0.5 w-3.5 h-3.5 flex items-center justify-center flex-shrink-0 border text-[10px] font-bold transition-colors"
                                      style={{
                                        backgroundColor: checked
                                          ? displayBadgeColor
                                          : 'transparent',
                                        borderColor: checked
                                          ? displayBadgeColor
                                          : '#5878b6',
                                        color: '#ffffff',
                                      }}
                                    >
                                      {checked ? '✓' : ''}
                                    </span>
                                    <span>
                                      <span className="text-lightblue mr-1.5">
                                        [{bulletIdx + 1}]
                                      </span>
                                      {highlightText(bulletText, searchQuery)}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
                )}
              </section>
            );
          })}
        </div>
      </div>

      {/* Floating Back to Top Button (only visible when scrolled down) */}
      {showTopButton && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-1.5 px-3 py-2 bg-log-bg/95 border-2 border-lightblue hover:border-orange text-white font-space-mono text-xs shadow-xl cursor-pointer transition-colors"
        >
          <span className="text-orange font-bold">↑</span>
          <span>Top</span>
        </button>
      )}
    </div>
  );
};
