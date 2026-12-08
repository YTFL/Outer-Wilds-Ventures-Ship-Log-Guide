export type CategoryId =
  | 'green'
  | 'purple'
  | 'red'
  | 'orange'
  | 'blue'
  | 'grey';

export type NodeGlyphType =
  | 'cannon'
  | 'eye'
  | 'quantum'
  | 'vessel'
  | 'ash-twin'
  | 'stranger'
  | 'planet'
  | 'observatory'
  | 'comet';

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  baseColor: string;
  hoverColor: string;
  textColor: string;
}

export interface ShipLogNode {
  id: string;
  title: string;
  category: CategoryId;
  x: number;
  y: number;
  width: number;
  height: number;
  foWidth: number;
  foHeight: number;
  cardScale: number;
  entryCount: number;
  imageUrl: string;
  glyph: NodeGlyphType;
  entries: string[];
}

export interface RumorEdge {
  id: string;
  from: string;
  to: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  rumorText: string;
}

export type SelectedDetail =
  | { kind: 'node'; node: ShipLogNode }
  | { kind: 'rumor'; edge: RumorEdge; fromTitle: string; toTitle: string };
