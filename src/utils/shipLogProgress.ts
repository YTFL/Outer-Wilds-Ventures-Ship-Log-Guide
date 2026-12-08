import { SHIP_LOG_NODES } from '../data/shipLogData';
import {
  BASE_GAME_PROGRESSION,
  DLC_PROGRESSION,
} from '../data/progressionData';
import type {
  ProgressionStep,
  ProgressionTab,
  ShipLogNode,
  UnlockedBulletsMap,
} from '../types/shipLog';

export type NodeCompletionStatus = 'undiscovered' | 'partial' | 'complete';

export interface NodeProgressSummary {
  unlockedCount: number;
  totalCount: number;
  status: NodeCompletionStatus;
}

export interface TabProgressSummary {
  completedSteps: number;
  totalSteps: number;
  completedBullets: number;
  totalBullets: number;
  completedNodes: number;
  unlockedNodes: number;
  totalNodes: number;
}

const NODE_MAP: Record<string, ShipLogNode> = Object.fromEntries(
  SHIP_LOG_NODES.map((n) => [n.id, n])
);

export function normalizeBullets(
  indices: number[],
  totalEntries: number
): number[] {
  const valid = new Set<number>();
  for (const idx of indices) {
    if (Number.isInteger(idx) && idx >= 0 && idx < totalEntries) {
      valid.add(idx);
    }
  }
  return Array.from(valid).sort((a, b) => a - b);
}

export function sanitizeUnlockedMap(raw: unknown): UnlockedBulletsMap {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }
  const result: UnlockedBulletsMap = {};
  for (const [nodeId, val] of Object.entries(raw as Record<string, unknown>)) {
    const node = NODE_MAP[nodeId];
    if (!node || !Array.isArray(val)) continue;
    const normalized = normalizeBullets(
      val.filter((item): item is number => typeof item === 'number'),
      node.entries.length
    );
    if (normalized.length > 0) {
      result[nodeId] = normalized;
    }
  }
  return result;
}

export function getNodeProgress(
  node: ShipLogNode,
  unlockedBullets: UnlockedBulletsMap
): NodeProgressSummary {
  const totalCount = node.entries.length;
  const unlockedCount = (unlockedBullets[node.id] ?? []).length;
  let status: NodeCompletionStatus = 'undiscovered';
  if (unlockedCount >= totalCount && totalCount > 0) {
    status = 'complete';
  } else if (unlockedCount > 0) {
    status = 'partial';
  }
  return { unlockedCount, totalCount, status };
}

export function isStepCompleted(
  step: ProgressionStep,
  unlockedBullets: UnlockedBulletsMap
): boolean {
  const unlocked = new Set(unlockedBullets[step.nodeId] ?? []);
  return (
    step.specificBulletsUnlocked.length > 0 &&
    step.specificBulletsUnlocked.every((idx) => unlocked.has(idx))
  );
}

export function getStepUnlockedCount(
  step: ProgressionStep,
  unlockedBullets: UnlockedBulletsMap
): number {
  const unlocked = new Set(unlockedBullets[step.nodeId] ?? []);
  return step.specificBulletsUnlocked.filter((idx) => unlocked.has(idx)).length;
}

export function toggleSingleBullet(
  prev: UnlockedBulletsMap,
  nodeId: string,
  bulletIndex: number
): UnlockedBulletsMap {
  const node = NODE_MAP[nodeId];
  if (!node || bulletIndex < 0 || bulletIndex >= node.entries.length) {
    return prev;
  }
  const current = new Set(prev[nodeId] ?? []);
  if (current.has(bulletIndex)) {
    current.delete(bulletIndex);
  } else {
    current.add(bulletIndex);
  }
  const nextArr = normalizeBullets(Array.from(current), node.entries.length);
  const next = { ...prev };
  if (nextArr.length === 0) {
    delete next[nodeId];
  } else {
    next[nodeId] = nextArr;
  }
  return next;
}

export function toggleStepCompletion(
  prev: UnlockedBulletsMap,
  step: ProgressionStep
): UnlockedBulletsMap {
  const node = NODE_MAP[step.nodeId];
  if (!node) return prev;
  const current = new Set(prev[step.nodeId] ?? []);
  const alreadyDone = isStepCompleted(step, prev);

  if (alreadyDone) {
    // Only clear this visit's bullets so other visits on the same node remain intact
    for (const idx of step.specificBulletsUnlocked) {
      current.delete(idx);
    }
  } else {
    for (const idx of step.specificBulletsUnlocked) {
      current.add(idx);
    }
  }

  const nextArr = normalizeBullets(Array.from(current), node.entries.length);
  const next = { ...prev };
  if (nextArr.length === 0) {
    delete next[step.nodeId];
  } else {
    next[step.nodeId] = nextArr;
  }
  return next;
}

export function setNodeCompletion(
  prev: UnlockedBulletsMap,
  nodeId: string,
  unlockAll: boolean
): UnlockedBulletsMap {
  const node = NODE_MAP[nodeId];
  if (!node) return prev;
  const next = { ...prev };
  if (unlockAll) {
    next[nodeId] = node.entries.map((_, i) => i);
  } else {
    delete next[nodeId];
  }
  return next;
}

export function getTabProgressSummary(
  tab: ProgressionTab,
  unlockedBullets: UnlockedBulletsMap
): TabProgressSummary {
  const steps = tab === 'base' ? BASE_GAME_PROGRESSION : DLC_PROGRESSION;
  const tabNodes = SHIP_LOG_NODES.filter((n) =>
    tab === 'dlc' ? n.category === 'blue' : n.category !== 'blue'
  );

  let completedSteps = 0;
  let completedBullets = 0;
  let totalBullets = 0;

  for (const step of steps) {
    if (isStepCompleted(step, unlockedBullets)) {
      completedSteps += 1;
    }
  }

  let completedNodes = 0;
  let unlockedNodes = 0;
  for (const node of tabNodes) {
    totalBullets += node.entries.length;
    const summary = getNodeProgress(node, unlockedBullets);
    completedBullets += summary.unlockedCount;
    if (summary.status === 'complete') completedNodes += 1;
    if (summary.status !== 'undiscovered') unlockedNodes += 1;
  }

  return {
    completedSteps,
    totalSteps: steps.length,
    completedBullets,
    totalBullets,
    completedNodes,
    unlockedNodes,
    totalNodes: tabNodes.length,
  };
}
