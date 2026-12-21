export const PLANETS = [
  {
    id: 'dusty-low-g',
    name: 'Dusty Low-G',
    field: 'Physics',
    fieldClass: 'field-physics',
    orb: 'radial-gradient(circle at 30% 30%, #ffe0a8 0%, #e0a85a 35%, #8a5a3a 70%, #4a2e22 100%)',
    sky: 'linear-gradient(180deg, #5a3a2a 0%, #7a5238 40%, #3a2a24 100%)',
    ground: 'linear-gradient(180deg, #c98b5a 0%, #8a5a3e 100%)',
    botIcon: '🤖',
    rule: 'Low gravity and <strong>strong winds</strong> try to blow light builds away.',
    hint: 'In low gravity there is less downward force, so wind can push light objects around more easily. Mass and grip help you stay put.',
    hazards: [
      { icon: '💨', style: 'top:18%; left:8%; font-size:34px;' },
      { icon: '💨', style: 'top:35%; left:75%; font-size:28px;' },
      { icon: '🪨', style: 'bottom:22%; right:12%; font-size:24px;' }
    ],
    checks: [
      {
        id: 'wind',
        label: 'Wind resistance',
        test: (s) => (s.mass + s.grip) >= 2,
        passText: 'Your build had enough weight or grip to hold against the gusts.',
        failText: 'Your build was too light and got pushed around by the wind.',
        science: 'With lower gravity, objects press down less. That means less friction to resist sideways forces like wind, so adding mass or grip helps you stay in place.'
      },
      {
        id: 'control',
        label: 'Safe movement',
        test: (s) => s.mobility >= 1 || s.grip >= 2,
        passText: 'You could move without tumbling out of control.',
        failText: 'You struggled to move safely and tumbled across the surface.',
        science: 'Mobility systems (like wings or thrusters) help you steer, while grip gives controlled contact. In low gravity, control matters as much as strength.'
      },
      {
        id: 'power',
        label: 'Systems power',
        test: (s) => s.energy >= 1 || (s.mass >= 1 && s.grip >= 1),
        passText: 'Your systems had enough power to keep working.',
        failText: 'Your systems ran out of power during the test.',
        science: 'Even simple machines need energy. Solar panels convert light into electrical power; without power or a stable passive design, systems fail.'
      }
    ]
  },
  {
    id: 'acid-rain-basin',
    name: 'Acid Rain Basin',
    field: 'Chemistry',
    fieldClass: 'field-chemistry',
    orb: 'radial-gradient(circle at 30% 30%, #d8ffa8 0%, #88c85a 35%, #3e7a4a 70%, #1e3a28 100%)',
    sky: 'linear-gradient(180deg, #3a4a2a 0%, #566a38 40%, #263020 100%)',
    ground: 'linear-gradient(180deg, #6a7a4a 0%, #445232 100%)',
    botIcon: '🤖',
    rule: '<strong>Acid rain</strong> falls constantly and corrodes exposed parts.',
    hint: 'Acids react with many materials and can dissolve or weaken them. A barrier (shielding) prevents the reaction from reaching what you want to protect.',
    hazards: [
      { icon: '🌧️', style: 'top:12%; left:20%; font-size:30px;' },
      { icon: '🌧️', style: 'top:20%; left:60%; font-size:26px;' },
      { icon: '⚗️', style: 'bottom:24%; left:15%; font-size:24px;' }
    ],
    checks: [
      {
        id: 'corrosion',
        label: 'Corrosion protection',
        test: (s) => s.shield >= 2,
        passText: 'Your shielding kept the acid from eating through the build.',
        failText: 'Acid rain corroded exposed parts and weakened your build.',
        science: 'Acid corrosion is a chemical reaction. Protective shells and coatings act as a barrier so the acid reacts with the shield instead of the important parts underneath.'
      },
      {
        id: 'mobility',
        label: 'Cross the basin',
        test: (s) => s.mobility >= 1 || s.grip >= 1,
        passText: 'You could move across the slippery basin to reach cover.',
        failText: 'You got stuck in the basin and took too much acid damage.',
        science: 'Reducing exposure time matters in chemistry too. Moving quickly or keeping traction limits how long harmful substances stay in contact with a surface.'
      },
      {
        id: 'energy',
        label: 'Sensor power',
        test: (s) => s.energy >= 1 || s.oxygen >= 1,
        passText: 'Your systems stayed active long enough to navigate safely.',
        failText: 'Your systems shut down, leaving you stranded in the rain.',
        science: 'Sensors and controls need power. An energy source (or a self-contained system) keeps equipment running when conditions are harsh.'
      }
    ]
  },
  {
    id: 'scorch-dunes',
    name: 'Scorch Dunes',
    field: 'Physics / Biology',
    fieldClass: 'field-physics',
    orb: 'radial-gradient(circle at 30% 30%, #fff0a0 0%, #ffb84a 35%, #d06a2a 70%, #6a3018 100%)',
    sky: 'linear-gradient(180deg, #d86a2a 0%, #f0a050 40%, #8a4020 100%)',
    ground: 'linear-gradient(180deg, #f2c46a 0%, #d89a40 100%)',
    botIcon: '🤖',
    rule: 'Extreme <strong>heat</strong> and dry air drain water and overheat systems.',
    hint: 'Heat flows from hotter to cooler places. Reflective shields reduce heat absorbed, and cooling fins increase surface area to release heat faster.',
    hazards: [
      { icon: '☀️', style: 'top:10%; right:15%; font-size:40px;' },
      { icon: '🌡️', style: 'top:30%; left:10%; font-size:26px;' },
      { icon: '🔥', style: 'bottom:24%; right:20%; font-size:24px;' }
    ],
    checks: [
      {
        id: 'heat',
        label: 'Heat protection',
        test: (s) => (s.cooling + s.shield) >= 2,
        passText: 'Your build reflected and released heat before it overheated.',
        failText: 'Heat built up faster than your build could release it.',
        science: 'A heat shield reflects radiant energy, while cooling fins increase surface area so heat can escape. Without these, temperature rises until parts fail.'
      },
      {
        id: 'water',
        label: 'Water retention',
        test: (s) => s.water >= 1 || s.cooling >= 2,
        passText: 'You conserved enough water to keep operating.',
        failText: 'You lost too much water in the dry heat.',
        science: 'Hot, dry air speeds up evaporation. Cooling and sealed systems slow water loss, which is vital for living things and many machines.'
      },
      {
        id: 'move',
        label: 'Cross the dunes',
        test: (s) => s.mobility >= 1 || s.energy >= 1,
        passText: 'You had the mobility or power to cross the dunes.',
        failText: 'You couldn’t make progress across the soft, hot sand.',
        science: 'Movement takes energy. Power systems and efficient movement help you travel farther without overheating or getting stuck.'
      }
    ]
  },
  {
    id: 'deep-current',
    name: 'Deep Current',
    field: 'Biology',
    fieldClass: 'field-biology',
    orb: 'radial-gradient(circle at 30% 30%, #a0e8ff 0%, #3aaed8 35%, #1a5a8a 70%, #0a2845 100%)',
    sky: 'linear-gradient(180deg, #1a5a8a 0%, #0f3f66 40%, #08243e 100%)',
    ground: 'linear-gradient(180deg, #2a6a7a 0%, #154454 100%)',
    botIcon: '🐙',
    rule: 'Strong currents and <strong>low light</strong> make underwater travel hard.',
    hint: 'Underwater, you need a way to get oxygen from water and enough power to push against currents. Streamlined movement helps a lot.',
    hazards: [
      { icon: '🌀', style: 'top:25%; left:12%; font-size:30px;' },
      { icon: '🪸', style: 'bottom:22%; right:10%; font-size:28px;' },
      { icon: '💧', style: 'top:18%; right:25%; font-size:24px;' }
    ],
    checks: [
      {
        id: 'oxygen',
        label: 'Oxygen supply',
        test: (s) => s.oxygen >= 1 || s.water >= 2,
        passText: 'You could get enough oxygen to keep running underwater.',
        failText: 'You ran low on oxygen underwater.',
        science: 'Many aquatic animals use gills to extract dissolved oxygen from water. Without a way to get oxygen, systems (or creatures) can’t function for long.'
      },
      {
        id: 'current',
        label: 'Swim against current',
        test: (s) => s.mobility >= 1 && (s.energy >= 1 || s.mass >= 1),
        passText: 'You had the power and movement to push through the current.',
        failText: 'The current swept your build off course.',
        science: 'Moving against a current requires force. Energy provides that force, and enough mass can keep you from being pushed around as easily.'
      },
      {
        id: 'vision',
        label: 'Navigate in low light',
        test: (s) => s.energy >= 1 || s.mobility >= 2,
        passText: 'You navigated the dark water safely.',
        failText: 'You couldn’t sense obstacles in the low light.',
        science: 'In dark environments, powered sensors (like sonar or lights) help navigation. Extra mobility also helps you react quickly when you detect obstacles.'
      }
    ]
  },
  {
    id: 'thin-air-peak',
    name: 'Thin Air Peak',
    field: 'Chemistry / Biology',
    fieldClass: 'field-chemistry',
    orb: 'radial-gradient(circle at 30% 30%, #eef4ff 0%, #b0c8e8 35%, #6a88b8 70%, #3a4a6a 100%)',
    sky: 'linear-gradient(180deg, #7aa0d8 0%, #b8d0f0 35%, #7a8aaa 100%)',
    ground: 'linear-gradient(180deg, #9aa0aa 0%, #6a707a 100%)',
    botIcon: '🤖',
    rule: 'The air is <strong>thin</strong> (low oxygen) and UV radiation is strong.',
    hint: 'At high altitude there are fewer oxygen molecules in each breath. UV light carries high energy that can damage materials and living tissue, so shielding matters.',
    hazards: [
      { icon: '🏔️', style: 'bottom:28%; left:8%; font-size:30px;' },
      { icon: '☀️', style: 'top:10%; right:18%; font-size:32px;' },
      { icon: '💨', style: 'top:28%; left:70%; font-size:24px;' }
    ],
    checks: [
      {
        id: 'oxygen',
        label: 'Oxygen supply',
        test: (s) => s.oxygen >= 2,
        passText: 'Your oxygen supply kept systems running in thin air.',
        failText: 'There wasn’t enough oxygen to keep going at this altitude.',
        science: 'Air pressure is lower at high altitudes, so each breath contains fewer oxygen molecules. A stored oxygen supply makes up for what the air can’t provide.'
      },
      {
        id: 'uv',
        label: 'UV protection',
        test: (s) => s.shield >= 1 || s.cooling >= 1,
        passText: 'Your build was protected from harsh UV radiation.',
        failText: 'UV radiation damaged exposed parts.',
        science: 'Ultraviolet (UV) light is high-energy radiation. Shielding and reflective surfaces block or reflect it before it can break down materials.'
      },
      {
        id: 'grip',
        label: 'Mountain footing',
        test: (s) => s.grip >= 1 || s.mobility >= 2,
        passText: 'You kept stable footing on the steep, rocky slope.',
        failText: 'You slipped on the steep terrain.',
        science: 'Friction between surfaces prevents slipping. Grip pads increase friction, and good mobility helps you balance and adjust on uneven ground.'
      }
    ]
  },
  {
    id: 'predator-plains',
    name: 'Predator Plains',
    field: 'Biology',
    fieldClass: 'field-biology',
    orb: 'radial-gradient(circle at 30% 30%, #c8f0a0 0%, #7ab85a 35%, #4a7a3a 70%, #2a4422 100%)',
    sky: 'linear-gradient(180deg, #7ac8f0 0%, #b8e0f8 45%, #88a868 100%)',
    ground: 'linear-gradient(180deg, #8ab868 0%, #5a8040 100%)',
    botIcon: '🦊',
    rule: 'Predators are hunting. You need to <strong>avoid or survive</strong> attacks.',
    hint: 'Animals survive using strategies like camouflage, armor, speed, and awareness. Different strategies can work, but you need at least one good defense plan.',
    hazards: [
      { icon: '🦖', style: 'bottom:24%; right:10%; font-size:34px;' },
      { icon: '🌿', style: 'bottom:20%; left:12%; font-size:26px;' },
      { icon: '👁️', style: 'top:20%; right:30%; font-size:22px;' }
    ],
    checks: [
      {
        id: 'detect',
        label: 'Detect danger',
        test: (s) => s.energy >= 1 || s.mobility >= 1,
        passText: 'You sensed danger early and had time to react.',
        failText: 'You didn’t notice the predator until it was too close.',
        science: 'Senses and awareness help animals detect threats. Powered sensors or quick mobility give you time to respond before danger strikes.'
      },
      {
        id: 'defense',
        label: 'Defense strategy',
        test: (s) => s.stealth >= 2 || s.shield >= 2 || s.mobility >= 2,
        passText: 'Your defense strategy worked against the predator.',
        failText: 'You had no strong way to hide, block, or escape.',
        science: 'In nature, survival strategies include camouflage (avoid being seen), armor (resist attacks), and speed (escape). A strong version of any one can work.'
      },
      {
        id: 'endurance',
        label: 'Endurance',
        test: (s) => s.water >= 1 || s.energy >= 1 || s.cooling >= 1,
        passText: 'You had the stamina to keep going after the encounter.',
        failText: 'You ran out of stamina and couldn’t keep going.',
        science: 'Survival also depends on energy and water. Even after escaping danger, an organism needs resources to recover and keep functioning.'
      }
    ]
  }
];

export function getPlanet(id) {
  return PLANETS.find(p => p.id === id);
}
