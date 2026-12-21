export const ENCOUNTERS = [
  {
    id: 'mossy-split',
    tag: 'TUNNEL CHOICE',
    icon: '🕳️',
    title: 'The Mossy Split',
    story: 'The tunnel divides. One side is tight and damp, covered in glowing moss. The other echoes with the sound of running water — and something else breathing.',
    choices: [
      {
        label: 'Squeeze through the mossy crack',
        hint: 'Narrow, but quiet. Moss means moisture — and maybe old fungus.',
        risk: 'risky',
        outcome: {
          title: 'You scrape through',
          text: 'The crack scrapes your pack, but the moss glows brighter as you pass. It smells strange, but you make it through without waking whatever waits deeper.',
          depth: 24, hp: -1, light: 0, gear: 0, treasure: 0, quality: 'good'
        }
      },
      {
        label: 'Follow the echoing water',
        hint: 'Faster route. Unknown presence.',
        risk: 'danger',
        outcome: {
          title: 'Something moves in the dark',
          text: 'You splash forward. A pale shape darts past your torch — teeth, then silence. You scramble down a slippery slope and escape, shaken but deeper.',
          depth: 34, hp: -3, light: -1, gear: 0, treasure: 1, quality: 'bad'
        }
      },
      {
        label: 'Stop and listen',
        hint: 'Use time to identify the sound before moving.',
        risk: 'safe',
        outcome: {
          title: 'Just a dripping stream',
          text: 'You wait. The breathing turns out to be water dripping into a hollow pocket. Cautious steps carry you down safely — slower, but unharmed.',
          depth: 16, hp: 0, light: -1, gear: 0, treasure: 0, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'rope-bridge',
    tag: 'HAZARD',
    icon: '🪢',
    title: 'The Rope Bridge',
    story: 'A rotting rope bridge spans a black chasm. The planks are soaked, and one side is already frayed. You could cross quickly — or reinforce it first.',
    choices: [
      {
        label: 'Cross quickly',
        hint: 'Fast descent, but the bridge may not hold.',
        risk: 'danger',
        outcome: {
          title: 'The bridge groans',
          text: 'Halfway across, a rope snaps. You swing wildly, slam into the far wall, and drop into the next chamber. Painful — but you made it.',
          depth: 30, hp: -3, light: 0, gear: -1, treasure: 0, quality: 'bad'
        }
      },
      {
        label: 'Reinforce with gear',
        hint: 'Spend gear for a safer crossing.',
        risk: 'safe',
        outcome: {
          title: 'Steady crossing',
          text: 'You tie your spare straps around the main ropes and cross carefully. The chasm passes beneath you without incident.',
          depth: 20, hp: 0, light: -1, gear: -1, treasure: 0, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'crystal-vault',
    tag: 'DISCOVERY',
    icon: '💎',
    title: 'The Crystal Vault',
    story: 'A narrow chamber glitters with blue crystals. Each one hums faintly when your torch light touches it. The floor is covered in fragile shards.',
    choices: [
      {
        label: 'Carefully collect crystals',
        hint: 'High treasure reward, slow and delicate.',
        risk: 'risky',
        outcome: {
          title: 'A handful of blue fire',
          text: 'You choose the cleanest crystals and slip them into your pack. Their glow lights the way for a while, and your treasure haul grows.',
          depth: 14, hp: 0, light: 2, gear: 0, treasure: 2, quality: 'good'
        }
      },
      {
        label: 'Take a shortcut through the shards',
        hint: 'Deeper, faster, but the crystals cut hard.',
        risk: 'danger',
        outcome: {
          title: 'Shards bite deep',
          text: 'You push through the crystal curtain. It cuts your arms and pack, but opens a steep slide into the next chamber.',
          depth: 34, hp: -3, light: 0, gear: -1, treasure: 1, quality: 'bad'
        }
      },
      {
        label: 'Admire and move on',
        hint: 'No risk, no reward.',
        risk: 'safe',
        outcome: {
          title: 'You leave the vault intact',
          text: 'The crystals fade behind you. Safe, but you cannot help wondering what deeper vaults hold.',
          depth: 18, hp: 0, light: -1, gear: 0, treasure: 0, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'waterfall-descent',
    tag: 'DESCENT',
    icon: '🌊',
    title: 'The Whispering Waterfall',
    story: 'A waterfall pours into a hole in the floor. The roar nearly drowns out your thoughts. A slick rock ledge offers a way down beside it.',
    choices: [
      {
        label: 'Rappel down the wet ledge',
        hint: 'Use gear to control the descent.',
        risk: 'risky',
        outcome: {
          title: 'Controlled descent',
          text: 'Your rope holds. Cold spray stings your face, but you land on a safe shelf below the falls.',
          depth: 28, hp: -1, light: -1, gear: -1, treasure: 0, quality: 'good'
        }
      },
      {
        label: 'Jump into the pool',
        hint: 'Fast and thrilling. Who knows what is in the water.',
        risk: 'danger',
        outcome: {
          title: 'Cold shock',
          text: 'You hit the water hard. It is deeper than expected, and something long and pale brushes your leg before you scramble out.',
          depth: 40, hp: -3, light: -1, gear: 0, treasure: 0, quality: 'bad'
        }
      }
    ]
  },
  {
    id: 'old-camp',
    tag: 'RUINS',
    icon: '🏕️',
    title: 'The Abandoned Camp',
    story: 'A collapsed tent, a cold fire ring, and a checksum carved into the wall: “DAY 41. STILL DOWN.” A tin box sits half-open near the ashes.',
    choices: [
      {
        label: 'Search the camp',
        hint: 'Supplies may remain — or may be trapped.',
        risk: 'risky',
        outcome: {
          title: 'Old supplies',
          text: 'You find a dented torch cartridge and a coin purse. The writing in the journal gets shakier near the end, but the supplies still work.',
          depth: 18, hp: 0, light: 3, gear: 1, treasure: 1, quality: 'good'
        }
      },
      {
        label: 'Read the wall marks',
        hint: 'Learning may help you avoid danger ahead.',
        risk: 'safe',
        outcome: {
          title: 'A warning in the stone',
          text: 'The marks describe a “hungry dark” below where sound goes to die. You take note and choose a quieter path.',
          depth: 22, hp: 0, light: -1, gear: 0, treasure: 0, quality: 'good'
        }
      },
      {
        label: 'Leave immediately',
        hint: 'Do not disturb whatever stayed here.',
        risk: 'safe',
        outcome: {
          title: 'You move on',
          text: 'Something about the camp feels too fresh. You keep your distance and descend quickly.',
          depth: 20, hp: 0, light: -1, gear: 0, treasure: 0, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'echo-chamber',
    tag: 'UNKNOWN',
    icon: '🔊',
    title: 'The Echo Chamber',
    story: 'Your footsteps return a half-second late — with extra footsteps mixed in. The chamber walls are smooth, scratched by many hands.',
    choices: [
      {
        label: 'Shout to locate the source',
        hint: 'Bold. The echo may answer.',
        risk: 'danger',
        outcome: {
          title: 'The echo answers back',
          text: 'Something imitates your shout, then laughter. You back away quickly, but not before a stone slab crashes down inches behind you.',
          depth: 26, hp: -2, light: -1, gear: 0, treasure: 0, quality: 'bad'
        }
      },
      {
        label: 'Stay silent and follow the scratches',
        hint: 'Someone else found a way through.',
        risk: 'risky',
        outcome: {
          title: 'The old route',
          text: 'The scratches lead to a hidden crack. It is narrow, but it bypasses the chamber and descends steeply.',
          depth: 30, hp: 0, light: -1, gear: 0, treasure: 1, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'bat-swarm',
    tag: 'WILDLIFE',
    icon: '🦇',
    title: 'The Ceiling Swarm',
    story: 'Thousands of bats hang from the ceiling like a living curtain. Your torch flashes make them stir. One wrong move could fill the chamber with wings.',
    choices: [
      {
        label: 'Cover the torch and pass quietly',
        hint: 'Slower, but calm.',
        risk: 'safe',
        outcome: {
          title: 'Silent passage',
          text: 'You dim the torch and move by touch. The bats never wake. Safe, but you spend precious time in darkness.',
          depth: 18, hp: 0, light: -2, gear: 0, treasure: 0, quality: 'good'
        }
      },
      {
        label: 'Run beneath them',
        hint: 'Fast, loud, and very risky.',
        risk: 'danger',
        outcome: {
          title: 'A storm of wings',
          text: 'The swarm erupts. Bats knock your torch aside and claw at your pack as you sprint down the passage.',
          depth: 34, hp: -2, light: -1, gear: -1, treasure: 0, quality: 'bad'
        }
      },
      {
        label: 'Use gear to make a shelter',
        hint: 'Spend gear to shield yourself.',
        risk: 'risky',
        outcome: {
          title: 'Under cover',
          text: 'You wrap your pack in a emergency blanket and move beneath it. The bats swirl above, confused, and you slip past mostly unharmed.',
          depth: 26, hp: -1, light: -1, gear: -1, treasure: 1, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'mud-chute',
    tag: 'DESCENT',
    icon: '🟤',
    title: 'The Mud Chute',
    story: 'A slope of slick mud drops into darkness. A rope trail runs along the wall, but it is frayed in places. Going down fast might be fun — right up until it isn’t.',
    choices: [
      {
        label: 'Slide down',
        hint: 'Very fast. Mud hides what waits below.',
        risk: 'danger',
        outcome: {
          title: 'You land in a heap',
          text: 'The slide is exhilarating for three seconds, then you hit a buried rock. You are bruised, covered in mud, and much deeper.',
          depth: 42, hp: -2, light: -1, gear: -1, treasure: 0, quality: 'bad'
        }
      },
      {
        label: 'Use the rope trail',
        hint: 'Slower, but controlled.',
        risk: 'safe',
        outcome: {
          title: 'Careful descent',
          text: 'You test each knot before trusting it. The rope holds, and you reach the bottom with only muddy boots.',
          depth: 24, hp: 0, light: -1, gear: 0, treasure: 0, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'fossil-wall',
    tag: 'DISCOVERY',
    icon: '🦴',
    title: 'The Fossil Wall',
    story: 'Bones spiral through the stone in impossible patterns, as if something enormous died folding into the rock. A glowing amber bead rests in a crevice.',
    choices: [
      {
        label: 'Take the amber bead',
        hint: 'A rare find, wedged tightly.',
        risk: 'risky',
        outcome: {
          title: 'Amber treasure',
          text: 'You pry the bead loose. Inside it, a tiny ancient wing seems frozen in gold. Treasure secured.',
          depth: 16, hp: 0, light: 1, gear: 0, treasure: 2, quality: 'good'
        }
      },
      {
        label: 'Study the fossils',
        hint: 'Knowledge may reveal a safer route.',
        risk: 'safe',
        outcome: {
          title: 'The pattern is a map',
          text: 'The bone spiral matches the tunnel layout. You follow its curve and avoid a collapsing section entirely.',
          depth: 26, hp: 0, light: -1, gear: 0, treasure: 0, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'narrow-ledge',
    tag: 'HAZARD',
    icon: '🧗',
    title: 'The Narrow Ledge',
    story: 'A ledge no wider than your hand runs along a deep fissure. Your torch light falls away into blackness. The far side is only a few metres away.',
    choices: [
      {
        label: 'Edge along the ledge',
        hint: 'No gear needed. One slip could be fatal.',
        risk: 'danger',
        outcome: {
          title: 'Heart in your throat',
          text: 'You press your palms flat against the wall and shuffle sideways. Halfway, a loose stone breaks under your boot — but you catch yourself.',
          depth: 28, hp: -2, light: -1, gear: 0, treasure: 0, quality: 'bad'
        }
      },
      {
        label: 'Anchor with gear',
        hint: 'Spend gear for a safe crossing.',
        risk: 'safe',
        outcome: {
          title: 'Anchored crossing',
          text: 'You clip your line to a solid bolt and move across with both hands free. The fissure drops away harmlessly beneath you.',
          depth: 20, hp: 0, light: -1, gear: -1, treasure: 0, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'buried-door',
    tag: 'RUINS',
    icon: '🚪',
    title: 'The Buried Door',
    story: 'A stone door is half-buried in silt. Strange symbols circle its handle. It seems ancient — and deliberately sealed.',
    choices: [
      {
        label: 'Open the door',
        hint: 'Something was hidden here for a reason.',
        risk: 'danger',
        outcome: {
          title: 'The seal breaks',
          text: 'The door grinds open. Inside is a chamber of empty pedestals and one gold mask. The air smells of ozone, and you feel watched.',
          depth: 22, hp: -1, light: -1, gear: 0, treasure: 2, quality: 'good'
        }
      },
      {
        label: 'Take a rubbing of the symbols',
        hint: 'Leave the door sealed. Gain insight instead.',
        risk: 'safe',
        outcome: {
          title: 'Symbols of descent',
          text: 'The symbols record old expeditions and the depths they reached. One marking points to a hidden passage just below the silt.',
          depth: 30, hp: 0, light: -1, gear: 0, treasure: 1, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'silent-lake',
    tag: 'UNKNOWN',
    icon: '🌑',
    title: 'The Silent Lake',
    story: 'An underground lake stretches into darkness. The surface is perfectly still. No reflections — not even yours. A half-sunken boat waits at the shore.',
    choices: [
      {
        label: 'Cross in the boat',
        hint: 'Fast, but the lake feels wrong.',
        risk: 'danger',
        outcome: {
          title: 'No reflection',
          text: 'You push off. Halfway across, something taps the hull from below. You paddle hard and reach the far bank without looking down.',
          depth: 38, hp: -2, light: -1, gear: 0, treasure: 1, quality: 'bad'
        }
      },
      {
        label: 'Follow the shoreline',
        hint: 'Longer route, but solid ground.',
        risk: 'safe',
        outcome: {
          title: 'Along the black water',
          text: 'The shore is rocky but passable. You keep your torch low and hear nothing but your own breathing.',
          depth: 24, hp: 0, light: -2, gear: 0, treasure: 0, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'old-miner',
    tag: 'STRANGER',
    icon: '🧔',
    title: 'The Old Miner',
    story: 'A bowed figure sits on a crate, chewing something unidentifiable. “Going down?” he rasps. “Then take my advice. Don’t trust the warm passages.”',
    choices: [
      {
        label: 'Trade supplies for advice',
        hint: 'Spend gear to learn a safe route.',
        risk: 'risky',
        outcome: {
          title: 'A map in grease pencil',
          text: 'He sketches a route on your pack. “Warm means something is breathing,” he says. The detour saves you from a steaming vent.',
          depth: 28, hp: 0, light: 0, gear: -1, treasure: 0, quality: 'good'
        }
      },
      {
        label: 'Ignore him and press on',
        hint: 'No cost. Take your chances.',
        risk: 'risky',
        outcome: {
          title: 'The warm passage',
          text: 'You take the direct route. It is indeed warm — unbearably so. You sprint through a steam vent, coughing but deeper.',
          depth: 36, hp: -2, light: -1, gear: 0, treasure: 0, quality: 'bad'
        }
      },
      {
        label: 'Give him a light',
        hint: 'Kindness might be rewarded.',
        risk: 'safe',
        outcome: {
          title: 'A gift returned',
          text: 'The old miner smiles crookedly and presses a small coin into your hand. “For luck, runner.”',
          depth: 18, hp: 0, light: -1, gear: 0, treasure: 1, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'steam-vent',
    tag: 'HAZARD',
    icon: '♨️',
    title: 'The Steam Vent',
    story: 'A crack in the floor blasts superheated steam across the passage. The metal grate nearby is scorching. You could wait, dash, or climb around.',
    choices: [
      {
        label: 'Dash through the steam',
        hint: 'Fast, painful.',
        risk: 'danger',
        outcome: {
          title: 'Scalding run',
          text: 'You sprint through the jet. The heat sears your arms, but the vent drops you into a lower chamber.',
          depth: 34, hp: -3, light: -1, gear: 0, treasure: 0, quality: 'bad'
        }
      },
      {
        label: 'Climb around the vent',
        hint: 'Slower, but safe if your gear holds.',
        risk: 'risky',
        outcome: {
          title: 'Around the heat',
          text: 'You wedge your gear into the rock and climb above the steam. It takes time, but you avoid the worst of it.',
          depth: 20, hp: -1, light: -1, gear: -1, treasure: 0, quality: 'good'
        }
      },
      {
        label: 'Wait for the vent to cycle',
        hint: 'Patience costs light.',
        risk: 'safe',
        outcome: {
          title: 'The rhythm of steam',
          text: 'The blast is regular. You wait for the pause and slip through easily.',
          depth: 16, hp: 0, light: -2, gear: 0, treasure: 0, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'bone-pit',
    tag: 'DANGER',
    icon: '💀',
    title: 'The Bone Pit',
    story: 'A pit lined with bones blocks the way. They shift slightly as your torch light hits them — not falling, but settling. Something beneath them is alive.',
    choices: [
      {
        label: 'Cross the bones quickly',
        hint: 'Do not wake what sleeps below.',
        risk: 'danger',
        outcome: {
          title: 'The pit stirs',
          text: 'Bones snap under your boots. A hand — too long, too many fingers — reaches up, but you leap clear and keep descending.',
          depth: 32, hp: -3, light: -1, gear: 0, treasure: 0, quality: 'bad'
        }
      },
      {
        label: 'Throw a stone to test it',
        hint: 'Learn what moves before you step.',
        risk: 'risky',
        outcome: {
          title: 'A slow reply',
          text: 'The stone lands. The bones part slowly, revealing a deep hollow — and a glint of old coins at the bottom.',
          depth: 20, hp: 0, light: -1, gear: 0, treasure: 2, quality: 'good'
        }
      },
      {
        label: 'Take the side tunnel',
        hint: 'Avoid the pit entirely.',
        risk: 'safe',
        outcome: {
          title: 'Around the pit',
          text: 'The side tunnel is cramped and smells of dust, but it avoids the bones completely.',
          depth: 18, hp: 0, light: -1, gear: 0, treasure: 0, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'flooded-stairs',
    tag: 'DESCENT',
    icon: '🪜',
    title: 'The Flooded Stairs',
    story: 'A staircase vanishes into black water. The steps are slick and uneven. Somewhere below, water drips in a steady, patient rhythm.',
    choices: [
      {
        label: 'Descend into the water',
        hint: 'Direct route. Cold and uncertain.',
        risk: 'risky',
        outcome: {
          title: 'Cold to the waist',
          text: 'The water is freezing, but the stairs hold. You push forward and emerge shivering on a dry ledge.',
          depth: 30, hp: -2, light: -1, gear: 0, treasure: 0, quality: 'bad'
        }
      },
      {
        label: 'Use gear to bridge the gap',
        hint: 'Spend gear to stay dry.',
        risk: 'safe',
        outcome: {
          title: 'A dry crossing',
          text: 'You lash a plank across the flooded section and keep your boots — and spirits — dry.',
          depth: 22, hp: 0, light: -1, gear: -1, treasure: 0, quality: 'good'
        }
      }
    ]
  },
  {
    id: 'glowing-doorway',
    tag: 'THE DEEP',
    icon: '🚪',
    title: 'The Glowing Doorway',
    story: 'At last, a doorway cut from black stone glows with amber light. Warm air breathes from within, carrying the scent of metal and old paper. This could be the way out — or the deepest trap.',
    choices: [
      {
        label: 'Enter the doorway',
        hint: 'Face whatever waits beyond.',
        risk: 'danger',
        outcome: {
          title: 'The chamber of maps',
          text: 'Inside, a table holds maps of endless caves — and a final ladder upward. You have reached the bottom of the runner’s route.',
          depth: 48, hp: -1, light: 0, gear: 0, treasure: 3, quality: 'good', final: true
        }
      },
      {
        label: 'Avoid it and find another tunnel',
        hint: 'Trust the warnings. Keep descending.',
        risk: 'risky',
        outcome: {
          title: 'You pass it by',
          text: 'The warm doorway fades behind you. The descents continue — deeper, darker, and less certain.',
          depth: 36, hp: 0, light: -1, gear: 0, treasure: 0, quality: 'good'
        }
      }
    ]
  }
];

export function getEncounter(id) {
  return ENCOUNTERS.find(e => e.id === id);
}
