import React, { useRef, useState } from 'react';
import { CATEGORY_MAP } from '../data/shipLogData';
import type {
  RumorEdge,
  SelectedDetail,
  ShipLogNode,
} from '../types/shipLog';
import { NodeGlyph } from './Icons';

interface ShipLogGraphProps {
  nodes: ShipLogNode[];
  edges: RumorEdge[];
  scale: number;
  tx: number;
  ty: number;
  showLogCounts: boolean;
  spoilerFreeMode: boolean;
  selectedDetail: SelectedDetail | null;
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
  selectedDetail,
  onPan,
  onWheelZoom,
  onSelectNode,
  onSelectRumor,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originTx: number;
    originTy: number;
  }>({ active: false, startX: 0, startY: 0, originTx: 0, originTy: 0 });

  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [isPanning, setIsPanning] = useState(false);

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      originTx: tx,
      originTy: ty,
    };
    setIsPanning(true);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    onPan(dragRef.current.originTx + dx, dragRef.current.originTy + dy);
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragRef.current.active) {
      dragRef.current.active = false;
      setIsPanning(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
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
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="rgba(88, 120, 182, 0.14)"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        {/* Background hit target with basic grid */}
        <rect width="100%" height="100%" fill="#02101b" />
        <rect width="100%" height="100%" fill="url(#basic-grid)" />

        {/* Pan/Zoom Transformed Layer */}
        <g transform={`matrix(${scale}, 0, 0, ${scale}, ${tx}, ${ty})`}>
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
                />
                {/* Foreground rumor line */}
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="currentColor"
                  strokeWidth={5}
                />
                {/* Midpoint chevron arrowheads */}
                <g transform={`translate(${mx}, ${my}) rotate(${angleDeg})`}>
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

            const bgColor = spoilerFreeMode
              ? isHighlighted
                ? '#52534f'
                : '#7f807a'
              : cat.baseColor;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y}) scale(${node.cardScale})`}
              >
                <foreignObject
                  width={node.foWidth}
                  height={node.foHeight}
                  className="overflow-visible"
                >
                  <div
                    role="button"
                    tabIndex={0}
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
                    className={`w-full h-full flex flex-col cursor-pointer select-none transition-all text-white ${
                      isHighlighted ? 'brightness-65' : ''
                    }`}
                    style={{
                      padding: '2px',
                      backgroundColor: bgColor,
                      color: '#ffffff',
                    }}
                  >
                    {/* Card Title (top) */}
                    <div className="flex-1 flex items-center justify-center px-1">
                      <h1
                        className={`text-center font-bold leading-tight card-title-render ${
                          spoilerFreeMode
                            ? 'font-flow-block'
                            : 'font-space-mono'
                        }`}
                        style={{
                          fontSize: '14px',
                          lineHeight: '17.5px',
                        }}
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
                          !spoilerFreeMode && node.imageUrl
                            ? `url("${node.imageUrl}")`
                            : undefined,
                      }}
                    >
                      {!spoilerFreeMode && !node.imageUrl && (
                        <NodeGlyph
                          type={node.glyph}
                          accentColor={
                            isHighlighted ? cat.hoverColor : cat.baseColor
                          }
                        />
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
