export const PARTS = [
  {
    id: 'heavy-boots',
    name: 'Heavy Boots',
    icon: '🥾',
    tag: 'mass + grip',
    desc: 'Adds weight and traction so you stay grounded.',
    stats: { mass: 2, grip: 2, shield: 0, cooling: 0, oxygen: 0, mobility: 0, energy: 0, water: 0, stealth: 0 }
  },
  {
    id: 'wings',
    name: 'Wings',
    icon: '🪽',
    tag: 'mobility',
    desc: 'Glide and move fast, but light in strong winds.',
    stats: { mass: 0, grip: 0, shield: 0, cooling: 0, oxygen: 0, mobility: 2, energy: 0, water: 0, stealth: 0 }
  },
  {
    id: 'shell-armor',
    name: 'Shell Armor',
    icon: '🛡️',
    tag: 'protection',
    desc: 'A tough shell that blocks hits and corrosion.',
    stats: { mass: 1, grip: 0, shield: 2, cooling: 0, oxygen: 0, mobility: 0, energy: 0, water: 0, stealth: 0 }
  },
  {
    id: 'heat-shield',
    name: 'Heat Shield',
    icon: '🪞',
    tag: 'heat block',
    desc: 'Reflects intense heat away from the body.',
    stats: { mass: 1, grip: 0, shield: 1, cooling: 1, oxygen: 0, mobility: 0, energy: 0, water: 0, stealth: 0 }
  },
  {
    id: 'cooling-fins',
    name: 'Cooling Fins',
    icon: '❄️',
    tag: 'cooling',
    desc: 'Radiates heat and helps you keep water.',
    stats: { mass: 0, grip: 0, shield: 0, cooling: 2, oxygen: 0, mobility: 0, energy: 0, water: 1, stealth: 0 }
  },
  {
    id: 'gills-filter',
    name: 'Gills Filter',
    icon: '🫧',
    tag: 'water breathing',
    desc: 'Pulls oxygen from water and filters it clean.',
    stats: { mass: 0, grip: 0, shield: 0, cooling: 0, oxygen: 1, mobility: 1, energy: 0, water: 2, stealth: 0 }
  },
  {
    id: 'oxygen-tank',
    name: 'Oxygen Tank',
    icon: '🫙',
    tag: 'air supply',
    desc: 'Stores breathable air for thin or toxic places.',
    stats: { mass: 1, grip: 0, shield: 0, cooling: 0, oxygen: 2, mobility: 0, energy: 0, water: 0, stealth: 0 }
  },
  {
    id: 'solar-panel',
    name: 'Solar Panel',
    icon: '🔆',
    tag: 'energy',
    desc: 'Turns sunlight into power for systems and sensors.',
    stats: { mass: 0, grip: 0, shield: 0, cooling: 0, oxygen: 0, mobility: 0, energy: 2, water: 0, stealth: 0 }
  },
  {
    id: 'grip-pads',
    name: 'Grip Pads',
    icon: '🧲',
    tag: 'traction',
    desc: 'Sticky pads that cling to rock and resist sliding.',
    stats: { mass: 0, grip: 2, shield: 0, cooling: 0, oxygen: 0, mobility: 1, energy: 0, water: 0, stealth: 0 }
  },
  {
    id: 'camo-skin',
    name: 'Camo Skin',
    icon: '🦎',
    tag: 'stealth',
    desc: 'Blends into surroundings to avoid predators.',
    stats: { mass: 0, grip: 0, shield: 0, cooling: 0, oxygen: 0, mobility: 1, energy: 0, water: 0, stealth: 2 }
  }
];

export function getPart(id) {
  return PARTS.find(p => p.id === id);
}

export function sumStats(partIds) {
  const totals = { mass: 0, grip: 0, shield: 0, cooling: 0, oxygen: 0, mobility: 0, energy: 0, water: 0, stealth: 0 };
  for (const id of partIds) {
    const p = getPart(id);
    if (!p) continue;
    for (const k of Object.keys(totals)) totals[k] += (p.stats[k] || 0);
  }
  return totals;
}
