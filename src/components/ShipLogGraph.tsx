import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CATEGORY_MAP } from '../data/shipLogData';
import type {
  RumorEdge,
  SelectedDetail,
  ShipLogNode,
  UnlockedBulletsMap,
} from '../types/shipLog';
import { getNodeProgress } from '../utils/shipLogProgress';
import { NodeGlyph } from './Icons';

interface ShipLogGraphProps {
  nodes: ShipLogNode[];
  edges: RumorEdge[];
  scale: number;
  tx: number;
  ty: number;
  showLogCounts: boolean;
  spoilerFreeMode: boolean;
  animatePathUnlocks: boolean;
  isCameraAnimating?: boolean;
  revealedNodeIds: Set<string>;
  revealedEdgeIds: Set<string>;
  revealedEndNodeIds: Set<string>;
  selectedDetail: SelectedDetail | null;
  unlockedBullets: UnlockedBulletsMap;
  onPan: (nextTx: number, nextTy: number) => void;
  onWheelZoom: (
    deltaY: number,
    clientX: number,
    clientY: number,
    rect: DOMRect
  ) => void;
  onSelectNode: (node: ShipLogNode) => void;
  onSelectRumor: (edge: RumorEdge, fromTitle: string, toTitle: string) => void;
}

export const ShipLogGraph: React.FC<ShipLogGraphProps> = ({
  nodes,
  edges,
  scale,
  tx,
  ty,
  showLogCounts,
  spoilerFreeMode,
  animatePathUnlocks,
  isCameraAnimating = false,
  revealedNodeIds,
  revealedEdgeIds,
  revealedEndNodeIds,
  selectedDetail,
  unlockedBullets,
  onPan,
  onWheelZoom,
  onSelectNode,
  onSelectRumor,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const transformGroupRef = useRef<SVGGElement>(null);
  const rafRef = useRef<number | null>(null);
  const prevAnimateRef = useRef(animatePathUnlocks);
  const skipPopIdsRef = useRef<Set<string>>(
    new Set([...revealedNodeIds, ...revealedEndNodeIds])
  );
  if (!prevAnimateRef.current && animatePathUnlocks) {
    skipPopIdsRef.current = new Set(nodes.map((n) => n.id));
  } else if (!animatePathUnlocks) {
    skipPopIdsRef.current = new Set();
  }
  prevAnimateRef.current = animatePathUnlocks;
  const liveTransformRef = useRef({ scale, tx, ty });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originTx: number;
    originTy: number;
  }>({ active: false, startX: 0, startY: 0, originTx: 0, originTy: 0 });

  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [isPanning, setIsPanning] = useState(false);

  const nodeMap = useMemo(
    () => new Map(nodes.map((n) => [n.id, n])),
    [nodes]
  );

  useEffect(() => {
    liveTransformRef.current = { scale, tx, ty };
    if (transformGroupRef.current) {
      transformGroupRef.current.setAttribute(
        'transform',
        `matrix(${scale}, 0, 0, ${scale}, ${tx}, ${ty})`
      );
    }
  }, [scale, tx, ty]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      originTx: liveTransformRef.current.tx,
      originTy: liveTransformRef.current.ty,
    };
    setIsPanning(true);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current.active) return;
    const nextTx = dragRef.current.originTx + (e.clientX - dragRef.current.startX);
    const nextTy = dragRef.current.originTy + (e.clientY - dragRef.current.startY);
    liveTransformRef.current.tx = nextTx;
    liveTransformRef.current.ty = nextTy;

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const { scale: s, tx: x, ty: y } = liveTransformRef.current;
        transformGroupRef.current?.setAttribute(
          'transform',
          `matrix(${s}, 0, 0, ${s}, ${x}, ${y})`
        );
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragRef.current.active) {
      dragRef.current.active = false;
      setIsPanning(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      onPan(liveTransformRef.current.tx, liveTransformRef.current.ty);
    }
  };

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    onWheelZoom(e.deltaY, e.clientX, e.clientY, svg.getBoundingClientRect());
  };

  return (
    <div className="visible h-full w-full">
      <svg
        ref={svgRef}
        className={`w-full h-full block ${
          isPanning ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ display: 'block', touchAction: 'none' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
      >
        <defs>
          <pattern
            id="basic-grid"
            x="50%"
            y="50%"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="rgba(88, 120, 182, 0.14)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        {/* Background hit target with basic grid */}
        <rect width="100%" height="100%" fill="#02101b" />
        <rect width="100%" height="100%" fill="url(#basic-grid)" />
        {/* Center screen crosshair (+) */}
        <g pointerEvents="none">
          <line
            x1="0"
            y1="50%"
            x2="100%"
            y2="50%"
            stroke="rgba(88, 120, 182, 0.35)"
            strokeWidth="1.5"
          />
          <line
            x1="50%"
            y1="0"
            x2="50%"
            y2="100%"
            stroke="rgba(88, 120, 182, 0.35)"
            strokeWidth="1.5"
          />
        </g>

        {/* Pan/Zoom Transformed Layer */}
        <g
          ref={transformGroupRef}
          transform={`matrix(${scale}, 0, 0, ${scale}, ${tx}, ${ty})`}
          style={
            isCameraAnimating
              ? { transition: 'transform 700ms cubic-bezier(0.22, 1, 0.36, 1)' }
              : undefined
          }
        >
          {/* Rumor Edges */}
          {edges.map((edge) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;

            const { x1, y1, x2, y2 } = edge;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2;
            const angleDeg =
              (Math.atan2(y1 - y2, x1 - x2) * 180) / Math.PI;
            const lineLength = Math.hypot(x2 - x1, y2 - y1);

            const isPathUnlocked =
              !animatePathUnlocks || revealedEdgeIds.has(edge.id);

            const isSelected =
              selectedDetail?.kind === 'rumor' &&
              selectedDetail.edge.id === edge.id;

            return (
              <g
                key={edge.id}
                className={`stroke-current cursor-pointer transition-colors ${
                  isSelected
                    ? 'text-white'
                    : 'text-card-grey hover:text-white'
                }`}
                style={{
                  opacity: isPathUnlocked ? 1 : 0,
                  pointerEvents: isPathUnlocked ? 'auto' : 'none',
                  transition: 'opacity 300ms ease',
                  transitionDelay: isPathUnlocked ? '0ms' : '600ms',
                }}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectRumor(edge, fromNode.title, toNode.title);
                }}
              >
                {/* Dark cutout halo */}
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#02101b"
                  strokeWidth={10}
                  strokeDasharray={lineLength}
                  strokeDashoffset={isPathUnlocked ? 0 : -lineLength}
                  style={{
                    transition:
                      'stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
                {/* Foreground rumor line */}
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="currentColor"
                  strokeWidth={5}
                  strokeDasharray={lineLength}
                  strokeDashoffset={isPathUnlocked ? 0 : -lineLength}
                  style={{
                    transition:
                      'stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
                {/* Midpoint chevron arrowheads */}
                <g
                  transform={`translate(${mx}, ${my}) rotate(${angleDeg})`}
                  style={{
                    opacity: isPathUnlocked ? 1 : 0,
                    transition: 'opacity 350ms ease',
                    transitionDelay: isPathUnlocked ? '250ms' : '0ms',
                  }}
                >
                  <svg
                    x={-19.5}
                    y={-14.5}
                    width="39"
                    height="29"
                    viewBox="0 0 39 29"
                    className="overflow-visible"
                  >
                    <polyline
                      points="10,4 22,14.5 10,25"
                      fill="none"
                      stroke="#02101b"
                      strokeWidth="9"
                      strokeLinecap="square"
                    />
                    <polyline
                      points="10,4 22,14.5 10,25"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4.5"
                      strokeLinecap="square"
                    />
                  </svg>
                </g>
              </g>
            );
          })}

          {/* Ship Log Cards */}
          {nodes.map((node) => {
            const cat = CATEGORY_MAP[node.category];
            const isSelected =
              selectedDetail?.kind === 'node' &&
              selectedDetail.node.id === node.id;
            const isHovered = hoveredNodeId === node.id;
            const isHighlighted = isSelected || isHovered;
            const progress = getNodeProgress(node, unlockedBullets);
            const hasAnyUnlocked = progress.status !== 'undiscovered';

            const isDiscoveredInPathMode =
              revealedNodeIds.has(node.id) && hasAnyUnlocked;
            const isRumoredInPathMode =
              animatePathUnlocks &&
              !isDiscoveredInPathMode &&
              revealedEndNodeIds.has(node.id);

            const isHiddenInPathMode =
              animatePathUnlocks &&
              !isDiscoveredInPathMode &&
              !isRumoredInPathMode;

            const isRedacted = spoilerFreeMode && !hasAnyUnlocked;

            const bgColor = isRedacted
              ? isHighlighted
                ? '#52534f'
                : '#7f807a'
              : cat.baseColor;

            const statusOutline = '1px solid rgba(255,255,255,0.12)';

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y}) scale(${node.cardScale})`}
                style={{
                  opacity: isHiddenInPathMode ? 0 : 1,
                  pointerEvents: isHiddenInPathMode ? 'none' : 'auto',
                  transition: 'opacity 400ms ease',
                }}
              >
                <foreignObject
                  width={node.foWidth}
                  height={node.foHeight}
                  className="overflow-visible"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    data-node-id={node.id}
                    data-node-status={progress.status}
                    onPointerDown={(e) => e.stopPropagation()}
                    onMouseEnter={() => setHoveredNodeId(node.id)}
                    onMouseLeave={() => setHoveredNodeId(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectNode(node);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectNode(node);
                      }
                    }}
                    className={`relative w-full h-full flex flex-col cursor-pointer select-none text-white ${
                      animatePathUnlocks &&
                      !isHiddenInPathMode &&
                      !skipPopIdsRef.current.has(node.id)
                        ? 'animate-node-pop'
                        : ''
                    } ${
                      isHighlighted
                        ? 'brightness-110'
                        : !hasAnyUnlocked && !animatePathUnlocks
                          ? 'opacity-75'
                          : ''
                    }`}
                    style={{
                      padding: '2px',
                      backgroundColor: bgColor,
                      color: '#ffffff',
                      outline: statusOutline,
                    }}
                  >
                    {animatePathUnlocks && progress.status === 'partial' && (
                      <span
                        title="There's more to explore here"
                        className="absolute -top-2 -right-2 z-20 px-1.5 py-0.5 text-xs font-space-mono font-bold leading-none border border-page-bg shadow bg-orange text-page-bg"
                      >
                        *
                      </span>
                    )}
                    {/* Card Title (top) */}
                    <div className="flex-1 min-h-0 flex items-center justify-center px-1">
                      <h1
                        className={`text-center font-bold leading-tight card-title-render line-clamp-2 ${
                          isRedacted
                            ? 'font-flow-block'
                            : 'font-space-mono'
                        }`}
                        style={
                          node.title.length > 24
                            ? { fontSize: '10.5px', lineHeight: '13px' }
                            : node.title.length > 16
                              ? { fontSize: '12px', lineHeight: '14.5px' }
                              : { fontSize: '14px', lineHeight: '17.5px' }
                        }
                      >
                        {node.title}
                      </h1>
                    </div>

                    {/* 106x106 Image / Badge Square (bottom) */}
                    <div
                      className="relative bg-page-bg shadow-md flex items-center justify-center overflow-hidden flex-shrink-0 card-pixel-art bg-cover bg-center"
                      style={{
                        width: 106,
                        height: 106,
                        backgroundImage:
                          !isRedacted && !isRumoredInPathMode && node.imageUrl
                            ? `url("${node.imageUrl}")`
                            : undefined,
                      }}
                    >
                      {isRumoredInPathMode ? (
                        <span className="font-space-mono text-5xl font-normal text-orange leading-none select-none">
                          ?
                        </span>
                      ) : (
                        !isRedacted &&
                        !node.imageUrl && (
                          <NodeGlyph
                            type={node.glyph}
                            accentColor={
                              isHighlighted ? cat.hoverColor : cat.baseColor
                            }
                          />
                        )
                      )}

                      {showLogCounts && (
                        <span className="absolute inset-0 flex items-center justify-center font-space-mono text-6xl font-bold text-white leading-none card-count-stroke pointer-events-none">
                          {node.entryCount}
                        </span>
                      )}
                    </div>
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
};
