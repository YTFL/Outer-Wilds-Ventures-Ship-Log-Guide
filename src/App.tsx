import { useCallback, useMemo, useState } from 'react';
import { ConsentModal } from './components/ConsentModal';
import { FloatingControls } from './components/FloatingControls';
import { LogDetailPanel } from './components/LogDetailPanel';
import { ShipLogGraph } from './components/ShipLogGraph';
import { RUMOR_EDGES, SHIP_LOG_NODES } from './data/shipLogData';
import type { CategoryId, SelectedDetail } from './types/shipLog';

const INITIAL_CATEGORIES: Record<CategoryId, boolean> = {
  green: true,
  purple: true,
  red: true,
  orange: true,
  blue: true,
  grey: true,
};

const MIN_SCALE = 0.12;
const MAX_SCALE = 1.6;
const DEFAULT_SCALE = 0.25;
const DEFAULT_TX = 200;
const DEFAULT_TY = 18;

export function App() {
  const [consentDismissed, setConsentDismissed] = useState(false);
  const [visibleCategories, setVisibleCategories] =
    useState<Record<CategoryId, boolean>>(INITIAL_CATEGORIES);
  const [showLogCounts, setShowLogCounts] = useState(false);
  const [spoilerFreeMode, setSpoilerFreeMode] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState<SelectedDetail | null>(
    null
  );

  const [transform, setTransform] = useState({
    scale: DEFAULT_SCALE,
    tx: DEFAULT_TX,
    ty: DEFAULT_TY,
  });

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

  const handleToggleCategory = (id: CategoryId) => {
    setVisibleCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleResetAll = () => {
    setVisibleCategories(INITIAL_CATEGORIES);
    setShowLogCounts(false);
    setSpoilerFreeMode(false);
    setSelectedDetail(null);
    setTransform({
      scale: DEFAULT_SCALE,
      tx: DEFAULT_TX,
      ty: DEFAULT_TY,
    });
  };

  return (
    <>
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
          visibleCategories={visibleCategories}
          showLogCounts={showLogCounts}
          spoilerFreeMode={spoilerFreeMode}
          onToggleCategory={handleToggleCategory}
          onToggleLogCounts={() => setShowLogCounts((v) => !v)}
          onToggleSpoilerFree={() => setSpoilerFreeMode((v) => !v)}
          onResetAll={handleResetAll}
        />

        <ShipLogGraph
          nodes={visibleNodes}
          edges={visibleEdges}
          scale={transform.scale}
          tx={transform.tx}
          ty={transform.ty}
          showLogCounts={showLogCounts}
          spoilerFreeMode={spoilerFreeMode}
          selectedDetail={selectedDetail}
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
          onClose={() => setSelectedDetail(null)}
        />
      </main>
    </>
  );
}

export default App;
