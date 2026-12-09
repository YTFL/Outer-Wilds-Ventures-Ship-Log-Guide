import type { ProgressionTab } from '../types/shipLog';

export interface LocationGroupMeta {
  id: string;
  label: string;
  shortLabel: string;
  nodeIds: string[];
}

export const BASE_LOCATION_GROUPS: LocationGroupMeta[] = [
  {
    id: 'timber-hearth',
    label: 'Timber Hearth',
    shortLabel: 'Timber Hearth',
    nodeIds: [
      'village-18',
      'zero-g-cave-64',
      'quantum-grove-13',
      'dark-bramble-seed-11',
      'nomai-mines-34',
    ],
  },
  {
    id: 'attlerock',
    label: 'The Attlerock',
    shortLabel: 'Attlerock',
    nodeIds: [
      'esker-s-camp-10',
      'lunar-lookout-9',
      'eye-signal-locator-16',
    ],
  },
  {
    id: 'brittle-hollow',
    label: 'Brittle Hollow',
    shortLabel: 'Brittle Hollow',
    nodeIds: [
      'riebeck-s-camp-12',
      'escape-pod-1-44',
      'old-settlement-42',
      'mural-panel-1-72',
      'mural-panel-2-71',
      'mural-panel-3-70',
      'northern-glacier-15',
      'the-hanging-city-41',
      'quantum-shard-63',
      'tower-of-quantum-knowledge-8',
      'gravity-cannon-6',
      'southern-observatory-19',
      'tornado-simulation-65',
      'black-hole-forge-33',
    ],
  },
  {
    id: 'lantern-white-hole',
    label: "Hollow's Lantern & White Hole",
    shortLabel: "Lantern & White Hole",
    nodeIds: ['volcanic-testing-site-35', 'white-hole-station-21'],
  },
  {
    id: 'giants-deep',
    label: "Giant's Deep & Orbital Probe Cannon",
    shortLabel: "Giant's Deep",
    nodeIds: [
      'gabbro-s-island-24',
      'statue-island-25',
      'statue-workshop-67',
      'bramble-island-30',
      'construction-yard-27',
      'tower-of-quantum-trials-7',
      'orbital-probe-cannon-1',
      'control-module-60',
      'launch-module-62',
      'probe-tracking-module-61',
      'ocean-depths-31',
    ],
  },
  {
    id: 'ember-twin',
    label: 'Ember Twin',
    shortLabel: 'Ember Twin',
    nodeIds: [
      'chert-s-camp-36',
      'escape-pod-2-39',
      'the-sunless-city-32',
      'anglerfish-fossil-37',
      'quantum-caves-14',
      'lakebed-cave-20',
      'quantum-moon-locator-17',
      'high-energy-lab-22',
      'ash-twin-tower-designs-66',
      'alignment-angle-diagram-68',
      'gravity-cannon-43',
    ],
  },
  {
    id: 'ash-twin-sun',
    label: 'Ash Twin & Sun Station',
    shortLabel: 'Ash Twin & Sun',
    nodeIds: ['ash-twin-towers-29', 'ash-twin-project-2', 'sun-station-28'],
  },
  {
    id: 'interloper',
    label: 'The Interloper',
    shortLabel: 'Interloper',
    nodeIds: ['frozen-nomai-shuttle-46', 'ruptured-core-4'],
  },
  {
    id: 'dark-bramble',
    label: 'Dark Bramble',
    shortLabel: 'Dark Bramble',
    nodeIds: [
      'feldspar-s-camp-23',
      'frozen-jellyfish-26',
      'escape-pod-3-47',
      'nomai-grave-51',
      'the-vessel-5',
    ],
  },
  {
    id: 'quantum-moon',
    label: 'Quantum Moon',
    shortLabel: 'Quantum Moon',
    nodeIds: [
      'quantum-moon-0',
      'solanum-s-shuttle-58',
      'quantum-shrine-57',
      'sixth-location-59',
    ],
  },
];

export const DLC_LOCATION_GROUPS: LocationGroupMeta[] = [
  {
    id: 'timber-hearth-arrival',
    label: 'Timber Hearth & Arrival',
    shortLabel: 'Arrival',
    nodeIds: ['radio-tower-38', 'the-stranger-3'],
  },
  {
    id: 'ringworld-zones',
    label: 'The Stranger — Ringworld Zones',
    shortLabel: 'Ringworld',
    nodeIds: [
      'river-lowlands-48',
      'burned-slide-reel-77',
      'slide-burning-room-76',
      'map-projection-1-81',
      'cinder-isles-53',
      'burned-slide-reel-85',
      'island-tower-52',
      'symbol-room-83',
      'slide-burning-room-84',
      'map-projection-2-82',
      'hidden-gorge-49',
      'abandoned-temple-50',
      'burned-slide-reel-79',
      'slide-burning-room-78',
      'damaged-laboratory-73',
      'map-projection-3-80',
    ],
  },
  {
    id: 'reservoir-vault',
    label: 'Reservoir & Submerged Structure',
    shortLabel: 'Reservoir',
    nodeIds: [
      'reservoir-40',
      'burned-slide-reel-69',
      'submerged-structure-45',
      'subterranean-lake-74',
    ],
  },
  {
    id: 'dream-world',
    label: 'Dream World & Forbidden Archives',
    shortLabel: 'Dream World',
    nodeIds: [
      'shrouded-woodlands-54',
      'forbidden-archive-86',
      'starlit-cove-56',
      'forbidden-archive-88',
      'endless-canyon-55',
      'forbidden-archive-87',
      'sealed-vault-75',
    ],
  },
];

function buildNodeToGroupMap(
  groups: LocationGroupMeta[]
): Record<string, LocationGroupMeta> {
  const map: Record<string, LocationGroupMeta> = {};
  for (const group of groups) {
    for (const nodeId of group.nodeIds) {
      map[nodeId] = group;
    }
  }
  return map;
}

const BASE_NODE_TO_GROUP = buildNodeToGroupMap(BASE_LOCATION_GROUPS);
const DLC_NODE_TO_GROUP = buildNodeToGroupMap(DLC_LOCATION_GROUPS);

export function getLocationGroupForNode(
  tab: ProgressionTab,
  nodeId: string
): LocationGroupMeta {
  const map = tab === 'dlc' ? DLC_NODE_TO_GROUP : BASE_NODE_TO_GROUP;
  return (
    map[nodeId] ?? {
      id: 'other',
      label: 'Other Locations',
      shortLabel: 'Other',
      nodeIds: [],
    }
  );
}
