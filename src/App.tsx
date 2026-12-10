import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { ConsentModal } from './components/ConsentModal';
import { FloatingControls } from './components/FloatingControls';
import { LogDetailPanel } from './components/LogDetailPanel';
import { MobileNotice } from './components/MobileNotice';
import { ProgressionGuide } from './components/ProgressionGuide';
import { ShipLogGraph } from './components/ShipLogGraph';
import { RUMOR_EDGES, SHIP_LOG_NODES } from './data/shipLogData';
import { useShipLogState } from './hooks/useShipLogState';
import type { ProgressionTab, SelectedDetail } from './types/shipLog';
import { preloadShipLogImages } from './utils/preloadImages';
import { getTabProgressSummary } from './utils/shipLogProgress';

preloadShipLogImages();

const MIN_SCALE = 0.12;
const MAX_SCALE = 1.6;
const DEFAULT_SCALE = 0.25;
const DEFAULT_TX = 200;
const DEFAULT_TY = 18;

export function App() {
  const {
    consentDismissed,
    activeTab,
    guideOrderMode,
    visibleCategories,
    showLogCounts,
    spoilerFreeMode,
    animatePathUnlocks,
    collapsedSections,
    expandedEntries,
    unlockedBullets,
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
  } = useShipLogState();

  const [selectedDetail, setSelectedDetail] = useState<SelectedDetail | null>(
    null
  );
  const [focusedGuideNodeId, setFocusedGuideNodeId] = useState<string | null>(
    null
  );

  const nodeMap = useMemo(
    () => Object.fromEntries(SHIP_LOG_NODES.map((n) => [n.id, n])),
    []
  );

  const [transform, setTransform] = useState({
    scale: DEFAULT_SCALE,
    tx: DEFAULT_TX,
    ty: DEFAULT_TY,
  });
  const [isCameraAnimating, setIsCameraAnimating] = useState(false);

  const focusWorldPoint = useCallback(
    (wx: number, wy: number, targetScale: number) => {
      setTransform({
        scale: targetScale,
        tx: window.innerWidth / 2 - wx * targetScale,
        ty: window.innerHeight / 2 - wy * targetScale,
      });
    },
    []
  );

  const targetDiscoveredNodeIds = useMemo(() => {
    const ids = new Set<string>();
    for (const [nodeId, bullets] of Object.entries(unlockedBullets)) {
      if (bullets && bullets.length > 0) {
        ids.add(nodeId);
      }
    }
    return ids;
  }, [unlockedBullets]);

  const [revealedNodeIds, setRevealedNodeIds] = useState<Set<string>>(
    () => new Set(targetDiscoveredNodeIds)
  );
  const [revealedEdgeIds, setRevealedEdgeIds] = useState<Set<string>>(() => {
    const edges = new Set<string>();
    for (const edge of RUMOR_EDGES) {
      if (targetDiscoveredNodeIds.has(edge.to)) {
        edges.add(edge.id);
      }
    }
    return edges;
  });
  const [revealedEndNodeIds, setRevealedEndNodeIds] = useState<Set<string>>(
    () => {
      const ends = new Set<string>();
      for (const edge of RUMOR_EDGES) {
        if (targetDiscoveredNodeIds.has(edge.to)) {
          ends.add(edge.from);
        }
      }
      return ends;
    }
  );

  const prevAnimatePathUnlocksRef = useRef(animatePathUnlocks);
  useLayoutEffect(() => {
    const wasEnabled = prevAnimatePathUnlocksRef.current;
    prevAnimatePathUnlocksRef.current = animatePathUnlocks;

    // When toggling Path Unlocks ON, sync immediately to current progress
    if (!wasEnabled && animatePathUnlocks) {
      setRevealedNodeIds(new Set(targetDiscoveredNodeIds));
      const edges = new Set<string>();
      const ends = new Set<string>();
      for (const edge of RUMOR_EDGES) {
        if (targetDiscoveredNodeIds.has(edge.to)) {
          edges.add(edge.id);
          ends.add(edge.from);
        }
      }
      setRevealedEdgeIds(edges);
      setRevealedEndNodeIds(ends);
    }
  }, [animatePathUnlocks, targetDiscoveredNodeIds]);

  // Prune revealed nodes/edges if user resets or unchecks bullets
  useEffect(() => {
    setRevealedNodeIds((prev) => {
      let changed = false;
      const next = new Set<string>();
      for (const id of prev) {
        if (targetDiscoveredNodeIds.has(id)) {
          next.add(id);
        } else {
          changed = true;
        }
      }
      return changed ? next : prev;
    });
    setRevealedEdgeIds((prev) => {
      let changed = false;
      const next = new Set<string>();
      for (const edge of RUMOR_EDGES) {
        if (prev.has(edge.id) && targetDiscoveredNodeIds.has(edge.to)) {
          next.add(edge.id);
        } else if (prev.has(edge.id)) {
          changed = true;
        }
      }
      return changed ? next : prev;
    });
    setRevealedEndNodeIds((prev) => {
      let changed = false;
      const validEnds = new Set<string>();
      for (const edge of RUMOR_EDGES) {
        if (targetDiscoveredNodeIds.has(edge.to)) {
          validEnds.add(edge.from);
        }
      }
      const next = new Set<string>();
      for (const id of prev) {
        if (validEnds.has(id)) {
          next.add(id);
        } else {
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [targetDiscoveredNodeIds]);

  // Track the exact order nodes were checked by the user
  const unlockOrderRef = useRef<string[]>([]);
  useEffect(() => {
    for (const id of targetDiscoveredNodeIds) {
      if (!unlockOrderRef.current.includes(id)) {
        unlockOrderRef.current.push(id);
      }
    }
    unlockOrderRef.current = unlockOrderRef.current.filter((id) =>
      targetDiscoveredNodeIds.has(id)
    );
  }, [targetDiscoveredNodeIds]);

  // Play queued: 1) zoom to node & pop, 2) for each outgoing arrow one-by-one: pan with arrow draw -> pop '?' card, 3) zoom out & move to next node
  const revealedStateRef = useRef({
    nodes: revealedNodeIds,
    edges: revealedEdgeIds,
    ends: revealedEndNodeIds,
  });
  revealedStateRef.current = {
    nodes: revealedNodeIds,
    edges: revealedEdgeIds,
    ends: revealedEndNodeIds,
  };

  useEffect(() => {
    if (!animatePathUnlocks || activeTab !== 'map') {
      setIsCameraAnimating(false);
      return;
    }

    let cancelled = false;
    const sleep = (ms: number) =>
      new Promise<void>((resolve) => window.setTimeout(resolve, ms));

    const runQueue = async () => {
      const orderedIds = unlockOrderRef.current.filter((id) =>
        targetDiscoveredNodeIds.has(id)
      );
      for (const id of targetDiscoveredNodeIds) {
        if (!orderedIds.includes(id)) orderedIds.push(id);
      }

      const pendingNodes = orderedIds.filter(
        (id) => !revealedStateRef.current.nodes.has(id)
      );

      if (pendingNodes.length === 0) return;

      const pendingNodesSet = new Set(pendingNodes);
      const visitedInBatch = new Set<string>();

      setIsCameraAnimating(true);

      const processNode = async (nodeId: string, shouldFocus: boolean) => {
        if (cancelled || visitedInBatch.has(nodeId)) return;
        const node = nodeMap[nodeId];
        if (!node) return;
        visitedInBatch.add(nodeId);

        if (shouldFocus) {
          const nodeCx = node.x + (node.foWidth * node.cardScale) / 2;
          const nodeCy = node.y + (node.foHeight * node.cardScale) / 2;
          focusWorldPoint(nodeCx, nodeCy, 1.15);
          await sleep(650);
          if (cancelled) return;
        }

        setRevealedNodeIds((prev) => {
          const next = new Set(prev);
          next.add(nodeId);
          return next;
        });
        await sleep(450);
        if (cancelled) return;

        // Draw each outgoing arrow one by one, panning the camera with it
        const outgoingEdges = RUMOR_EDGES.filter(
          (edge) => edge.to === nodeId
        );
        for (const edge of outgoingEdges) {
          if (cancelled) return;

          focusWorldPoint(edge.x1, edge.y1, 1.15);
          setRevealedEdgeIds((prev) => {
            const next = new Set(prev);
            next.add(edge.id);
            return next;
          });

          await sleep(900);
          if (cancelled) return;

          // DFS: if target node is also queued to unlock as a photo, recurse into it immediately
          if (
            pendingNodesSet.has(edge.from) &&
            !visitedInBatch.has(edge.from)
          ) {
            await processNode(edge.from, false);
            if (cancelled) return;
          } else if (
            !pendingNodesSet.has(edge.from) &&
            !revealedStateRef.current.nodes.has(edge.from)
          ) {
            setRevealedEndNodeIds((prev) => {
              const next = new Set(prev);
              next.add(edge.from);
              return next;
            });
            await sleep(480);
            if (cancelled) return;
          }
        }
      };

      for (const nextNodeId of pendingNodes) {
        if (cancelled) return;
        if (!visitedInBatch.has(nextNodeId)) {
          await processNode(nextNodeId, true);
        }
      }

      if (!cancelled) {
        // Zoom out to fit all unlocked & rumored nodes on screen
        const allVisibleIds = new Set<string>([
          ...revealedStateRef.current.nodes,
          ...revealedStateRef.current.ends,
          ...pendingNodes,
        ]);
        for (const id of pendingNodes) {
          for (const edge of RUMOR_EDGES) {
            if (edge.to === id) allVisibleIds.add(edge.from);
          }
        }

        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;
        for (const id of allVisibleIds) {
          const n = nodeMap[id];
          if (!n) continue;
          const w = n.foWidth * n.cardScale;
          const h = n.foHeight * n.cardScale;
          minX = Math.min(minX, n.x);
          minY = Math.min(minY, n.y);
          maxX = Math.max(maxX, n.x + w);
          maxY = Math.max(maxY, n.y + h);
        }

        if (minX < Infinity) {
          const pad = 160;
          const boxW = maxX - minX + pad * 2;
          const boxH = maxY - minY + pad * 2;
          const fitScale = Math.max(
            DEFAULT_SCALE,
            Math.min(
              0.85,
              window.innerWidth / boxW,
              window.innerHeight / boxH
            )
          );
          focusWorldPoint((minX + maxX) / 2, (minY + maxY) / 2, fitScale);
          await sleep(550);
        }

        if (!cancelled) {
          setIsCameraAnimating(false);
        }
      }
    };

    void runQueue();

    return () => {
      cancelled = true;
      setIsCameraAnimating(false);
    };
  }, [animatePathUnlocks, activeTab, targetDiscoveredNodeIds, nodeMap, focusWorldPoint]);

  const visibleNodes = useMemo(
    () => SHIP_LOG_NODES.filter((n) => visibleCategories[n.category]),
    [visibleCategories]
  );

  const visibleNodeIds = useMemo(
    () => new Set(visibleNodes.map((n) => n.id)),
    [visibleNodes]
  );

  const visibleEdges = useMemo(
    () =>
      RUMOR_EDGES.filter(
        (edge) => visibleNodeIds.has(edge.from) && visibleNodeIds.has(edge.to)
      ),
    [visibleNodeIds]
  );

  const baseSummary = useMemo(
    () => getTabProgressSummary('base', unlockedBullets),
    [unlockedBullets]
  );

  const dlcSummary = useMemo(
    () => getTabProgressSummary('dlc', unlockedBullets),
    [unlockedBullets]
  );

  const minZoomScale = useMemo(() => {
    const targetNodes = animatePathUnlocks
      ? visibleNodes.filter(
          (n) => revealedNodeIds.has(n.id) || revealedEndNodeIds.has(n.id)
        )
      : visibleNodes;
    const nodesToFit = targetNodes.length > 0 ? targetNodes : visibleNodes;
    if (nodesToFit.length === 0) return MIN_SCALE;

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const n of nodesToFit) {
      const w = n.foWidth * n.cardScale;
      const h = n.foHeight * n.cardScale;
      minX = Math.min(minX, n.x);
      minY = Math.min(minY, n.y);
      maxX = Math.max(maxX, n.x + w);
      maxY = Math.max(maxY, n.y + h);
    }

    const pad = 160;
    const boxW = maxX - minX + pad * 2;
    const boxH = maxY - minY + pad * 2;
    const fitScale = Math.min(
      animatePathUnlocks ? 0.95 : 1,
      window.innerWidth / boxW,
      window.innerHeight / boxH
    );
    return Math.max(MIN_SCALE, fitScale);
  }, [animatePathUnlocks, visibleNodes, revealedNodeIds, revealedEndNodeIds]);

  const clampScale = useCallback(
    (s: number) => Math.min(MAX_SCALE, Math.max(minZoomScale, s)),
    [minZoomScale]
  );

  const handleWheelZoom = useCallback(
    (deltaY: number, clientX: number, clientY: number, rect: DOMRect) => {
      setTransform((prev) => {
        const factor = deltaY < 0 ? 1.1 : 0.9;
        const nextScale = clampScale(prev.scale * factor);
        if (nextScale === prev.scale) return prev;
        const pointerX = clientX - rect.left;
        const pointerY = clientY - rect.top;
        const worldX = (pointerX - prev.tx) / prev.scale;
        const worldY = (pointerY - prev.ty) / prev.scale;
        return {
          scale: nextScale,
          tx: pointerX - worldX * nextScale,
          ty: pointerY - worldY * nextScale,
        };
      });
    },
    [clampScale]
  );

  const handleResetView = () => {
    resetMapControls();
    setSelectedDetail(null);
    setTransform({
      scale: DEFAULT_SCALE,
      tx: DEFAULT_TX,
      ty: DEFAULT_TY,
    });
  };

  const handleShowOnMap = useCallback(
    (nodeId: string) => {
      const node = nodeMap[nodeId];
      if (!node) return;
      ensureCategoryVisible(node.category);
      const focusScale = 0.55;
      const centerX = node.x + node.width / 2;
      const centerY = node.y + node.height / 2;
      const viewportW = typeof window !== 'undefined' ? window.innerWidth : 1280;
      const viewportH = typeof window !== 'undefined' ? window.innerHeight : 800;

      setTransform({
        scale: focusScale,
        tx: viewportW / 2 - centerX * focusScale,
        ty: viewportH * 0.42 - centerY * focusScale,
      });
      setSelectedDetail({ kind: 'node', node });
      setActiveTab('map');
    },
    [nodeMap, ensureCategoryVisible, setActiveTab]
  );

  const handleOpenInGuide = useCallback(
    (nodeId: string, tab: ProgressionTab) => {
      setFocusedGuideNodeId(nodeId);
      setActiveTab(tab);
    },
    [setActiveTab]
  );

  const clearFocusedNode = useCallback(() => {
    setFocusedGuideNodeId(null);
  }, []);

  return (
    <>
      <MobileNotice />
      {!consentDismissed && (
        <ConsentModal
          onLaunchNormal={() => {
            setSpoilerFreeMode(false);
            setConsentDismissed(true);
          }}
          onLaunchSpoilerFree={() => {
            setSpoilerFreeMode(true);
            setConsentDismissed(true);
          }}
        />
      )}

      <main className="relative w-full h-screen overflow-hidden bg-page-bg scrollbar-off">
        <FloatingControls
          activeTab={activeTab}
          baseSummary={baseSummary}
          dlcSummary={dlcSummary}
          visibleCategories={visibleCategories}
          showLogCounts={showLogCounts}
          spoilerFreeMode={spoilerFreeMode}
          animatePathUnlocks={animatePathUnlocks}
          onSelectTab={setActiveTab}
          onToggleCategory={toggleCategory}
          onToggleLogCounts={toggleLogCounts}
          onToggleSpoilerFree={toggleSpoilerFreeMode}
          onToggleAnimatePathUnlocks={toggleAnimatePathUnlocks}
          onResetAll={handleResetView}
        />

        {activeTab === 'map' ? (
          <>
            <ShipLogGraph
              nodes={visibleNodes}
              edges={visibleEdges}
              scale={transform.scale}
              tx={transform.tx}
              ty={transform.ty}
              showLogCounts={showLogCounts}
              spoilerFreeMode={spoilerFreeMode}
              animatePathUnlocks={animatePathUnlocks}
              isCameraAnimating={isCameraAnimating}
              revealedNodeIds={revealedNodeIds}
              revealedEdgeIds={revealedEdgeIds}
              revealedEndNodeIds={revealedEndNodeIds}
              selectedDetail={selectedDetail}
              unlockedBullets={unlockedBullets}
              onPan={(nextTx, nextTy) =>
                setTransform((prev) => ({ ...prev, tx: nextTx, ty: nextTy }))
              }
              onWheelZoom={handleWheelZoom}
              onSelectNode={(node) => setSelectedDetail({ kind: 'node', node })}
              onSelectRumor={(edge, fromTitle, toTitle) =>
                setSelectedDetail({ kind: 'rumor', edge, fromTitle, toTitle })
              }
            />

            <LogDetailPanel
              detail={selectedDetail}
              spoilerFreeMode={spoilerFreeMode}
              unlockedBullets={unlockedBullets}
              onToggleBullet={handleToggleBullet}
              onSetNodeComplete={handleSetNodeComplete}
              onOpenInGuide={handleOpenInGuide}
              onClose={() => setSelectedDetail(null)}
            />
          </>
        ) : (
          <ProgressionGuide
            tab={activeTab}
            orderMode={guideOrderMode}
            unlockedBullets={unlockedBullets}
            spoilerFreeMode={spoilerFreeMode}
            focusedNodeId={focusedGuideNodeId}
            collapsedSections={collapsedSections}
            expandedEntries={expandedEntries}
            onChangeCollapsedSections={setCollapsedSections}
            onChangeExpandedEntries={setExpandedEntries}
            onChangeOrderMode={setGuideOrderMode}
            onClearFocusedNode={clearFocusedNode}
            onToggleStep={handleToggleStep}
            onToggleBullet={handleToggleBullet}
            onShowOnMap={handleShowOnMap}
            onResetTabProgress={resetProgressForTab}
          />
        )}
      </main>
    </>
  );
}

export default App;
