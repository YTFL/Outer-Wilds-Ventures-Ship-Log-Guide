import { useCallback, useMemo, useState } from 'react';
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
    unlockedBullets,
    setConsentDismissed,
    setActiveTab,
    setGuideOrderMode,
    toggleCategory,
    ensureCategoryVisible,
    toggleLogCounts,
    setSpoilerFreeMode,
    toggleSpoilerFreeMode,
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

  const [transform, setTransform] = useState({
    scale: DEFAULT_SCALE,
    tx: DEFAULT_TX,
    ty: DEFAULT_TY,
  });

  const nodeMap = useMemo(
    () => Object.fromEntries(SHIP_LOG_NODES.map((n) => [n.id, n])),
    []
  );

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

  const clampScale = (s: number) =>
    Math.min(MAX_SCALE, Math.max(MIN_SCALE, s));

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
    []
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
          onSelectTab={setActiveTab}
          onToggleCategory={toggleCategory}
          onToggleLogCounts={toggleLogCounts}
          onToggleSpoilerFree={toggleSpoilerFreeMode}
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
