import { useCallback, useEffect, useState } from 'react';
import { SHIP_LOG_NODES } from '../data/shipLogData';
import type {
  AppViewTab,
  CategoryId,
  GuideOrderMode,
  ProgressionStep,
  ProgressionTab,
  UnlockedBulletsMap,
} from '../types/shipLog';
import {
  sanitizeUnlockedMap,
  setNodeCompletion,
  toggleSingleBullet,
  toggleStepCompletion,
} from '../utils/shipLogProgress';

export const STORAGE_KEY = 'outer-wilds-ship-log-state-v1';

export const INITIAL_CATEGORIES: Record<CategoryId, boolean> = {
  green: true,
  purple: true,
  red: true,
  orange: true,
  blue: true,
  grey: true,
};

interface PersistedShipLogState {
  consentDismissed: boolean;
  activeTab: AppViewTab;
  guideOrderMode: GuideOrderMode;
  visibleCategories: Record<CategoryId, boolean>;
  showLogCounts: boolean;
  spoilerFreeMode: boolean;
  animatePathUnlocks: boolean;
  collapsedSections: Record<string, boolean>;
  expandedEntries: Record<string, boolean>;
  unlockedBullets: UnlockedBulletsMap;
}

const VALID_TABS = new Set<AppViewTab>(['map', 'base', 'dlc']);
const VALID_ORDER_MODES = new Set<GuideOrderMode>(['acts', 'location', 'category']);
const CATEGORY_IDS: CategoryId[] = [
  'green',
  'purple',
  'red',
  'orange',
  'blue',
  'grey',
];

function loadInitialState(): PersistedShipLogState {
  const fallback: PersistedShipLogState = {
    consentDismissed: false,
    activeTab: 'map',
    guideOrderMode: 'acts',
    visibleCategories: { ...INITIAL_CATEGORIES },
    showLogCounts: false,
    spoilerFreeMode: false,
    animatePathUnlocks: false,
    collapsedSections: {},
    expandedEntries: {},
    unlockedBullets: {},
  };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedShipLogState>;

    const categories = { ...INITIAL_CATEGORIES };
    if (parsed.visibleCategories && typeof parsed.visibleCategories === 'object') {
      for (const id of CATEGORY_IDS) {
        if (typeof parsed.visibleCategories[id] === 'boolean') {
          categories[id] = parsed.visibleCategories[id];
        }
      }
    }

    return {
      consentDismissed: Boolean(parsed.consentDismissed),
      activeTab:
        parsed.activeTab && VALID_TABS.has(parsed.activeTab)
          ? parsed.activeTab
          : 'map',
      guideOrderMode:
        parsed.guideOrderMode && VALID_ORDER_MODES.has(parsed.guideOrderMode)
          ? parsed.guideOrderMode
          : 'acts',
      visibleCategories: categories,
      showLogCounts: Boolean(parsed.showLogCounts),
      spoilerFreeMode: Boolean(parsed.spoilerFreeMode),
      animatePathUnlocks: Boolean(parsed.animatePathUnlocks),
      collapsedSections:
        parsed.collapsedSections && typeof parsed.collapsedSections === 'object'
          ? parsed.collapsedSections
          : {},
      expandedEntries:
        parsed.expandedEntries && typeof parsed.expandedEntries === 'object'
          ? parsed.expandedEntries
          : {},
      unlockedBullets: sanitizeUnlockedMap(parsed.unlockedBullets),
    };
  } catch {
    return fallback;
  }
}

export function useShipLogState() {
  const [state, setState] = useState<PersistedShipLogState>(loadInitialState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private browsing write failures
    }
  }, [state]);

  const setConsentDismissed = useCallback((dismissed: boolean) => {
    setState((prev) => ({ ...prev, consentDismissed: dismissed }));
  }, []);

  const setActiveTab = useCallback((tab: AppViewTab) => {
    setState((prev) => ({ ...prev, activeTab: tab }));
  }, []);

  const setGuideOrderMode = useCallback((mode: GuideOrderMode) => {
    setState((prev) => ({ ...prev, guideOrderMode: mode }));
  }, []);

  const toggleCategory = useCallback((id: CategoryId) => {
    setState((prev) => ({
      ...prev,
      visibleCategories: {
        ...prev.visibleCategories,
        [id]: !prev.visibleCategories[id],
      },
    }));
  }, []);

  const ensureCategoryVisible = useCallback((id: CategoryId) => {
    setState((prev) =>
      prev.visibleCategories[id]
        ? prev
        : {
            ...prev,
            visibleCategories: { ...prev.visibleCategories, [id]: true },
          }
    );
  }, []);

  const toggleLogCounts = useCallback(() => {
    setState((prev) => ({ ...prev, showLogCounts: !prev.showLogCounts }));
  }, []);

  const setSpoilerFreeMode = useCallback((enabled: boolean) => {
    setState((prev) => ({ ...prev, spoilerFreeMode: enabled }));
  }, []);

  const toggleSpoilerFreeMode = useCallback(() => {
    setState((prev) => ({ ...prev, spoilerFreeMode: !prev.spoilerFreeMode }));
  }, []);

  const toggleAnimatePathUnlocks = useCallback(() => {
    setState((prev) => ({
      ...prev,
      animatePathUnlocks: !prev.animatePathUnlocks,
    }));
  }, []);

  const setCollapsedSections = useCallback(
    (
      updater:
        | Record<string, boolean>
        | ((prev: Record<string, boolean>) => Record<string, boolean>)
    ) => {
      setState((prev) => ({
        ...prev,
        collapsedSections:
          typeof updater === 'function'
            ? updater(prev.collapsedSections)
            : updater,
      }));
    },
    []
  );

  const setExpandedEntries = useCallback(
    (
      updater:
        | Record<string, boolean>
        | ((prev: Record<string, boolean>) => Record<string, boolean>)
    ) => {
      setState((prev) => ({
        ...prev,
        expandedEntries:
          typeof updater === 'function'
            ? updater(prev.expandedEntries)
            : updater,
      }));
    },
    []
  );

  const handleToggleBullet = useCallback(
    (nodeId: string, bulletIndex: number) => {
      setState((prev) => ({
        ...prev,
        unlockedBullets: toggleSingleBullet(
          prev.unlockedBullets,
          nodeId,
          bulletIndex
        ),
      }));
    },
    []
  );

  const handleToggleStep = useCallback((step: ProgressionStep) => {
    setState((prev) => ({
      ...prev,
      unlockedBullets: toggleStepCompletion(prev.unlockedBullets, step),
    }));
  }, []);

  const handleSetNodeComplete = useCallback(
    (nodeId: string, unlockAll: boolean) => {
      setState((prev) => ({
        ...prev,
        unlockedBullets: setNodeCompletion(
          prev.unlockedBullets,
          nodeId,
          unlockAll
        ),
      }));
    },
    []
  );

  const resetProgressForTab = useCallback((tab: ProgressionTab) => {
    const idSet = new Set(
      SHIP_LOG_NODES.filter((n) =>
        tab === 'dlc' ? n.category === 'blue' : n.category !== 'blue'
      ).map((n) => n.id)
    );
    setState((prev) => {
      const nextUnlocked: UnlockedBulletsMap = {};
      for (const [id, bullets] of Object.entries(prev.unlockedBullets)) {
        if (!idSet.has(id)) {
          nextUnlocked[id] = bullets;
        }
      }
      return { ...prev, unlockedBullets: nextUnlocked };
    });
  }, []);

  const resetMapControls = useCallback(() => {
    setState((prev) => ({
      ...prev,
      visibleCategories: { ...INITIAL_CATEGORIES },
      showLogCounts: false,
      spoilerFreeMode: false,
      animatePathUnlocks: false,
    }));
  }, []);

  return {
    ...state,
    setConsentDismissed,
    setActiveTab,
    setGuideOrderMode,
    toggleCategory,
    ensureCategoryVisible,
    toggleLogCounts,
    setSpoilerFreeMode,
    toggleSpoilerFreeMode,
    toggleAnimatePathUnlocks,
    setCollapsedSections,
    setExpandedEntries,
    handleToggleBullet,
    handleToggleStep,
    handleSetNodeComplete,
    resetProgressForTab,
    resetMapControls,
  };
}
