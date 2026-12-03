// PokeMath game data

// The original 151, as "Name:type1/type2"
const DEX_RAW = `Bulbasaur:grass/poison,Ivysaur:grass/poison,Venusaur:grass/poison,Charmander:fire,Charmeleon:fire,Charizard:fire/flying,Squirtle:water,Wartortle:water,Blastoise:water,Caterpie:bug,Metapod:bug,Butterfree:bug/flying,Weedle:bug/poison,Kakuna:bug/poison,Beedrill:bug/poison,Pidgey:normal/flying,Pidgeotto:normal/flying,Pidgeot:normal/flying,Rattata:normal,Raticate:normal,Spearow:normal/flying,Fearow:normal/flying,Ekans:poison,Arbok:poison,Pikachu:electric,Raichu:electric,Sandshrew:ground,Sandslash:ground,Nidoran♀:poison,Nidorina:poison,Nidoqueen:poison/ground,Nidoran♂:poison,Nidorino:poison,Nidoking:poison/ground,Clefairy:normal,Clefable:normal,Vulpix:fire,Ninetales:fire,Jigglypuff:normal,Wigglytuff:normal,Zubat:poison/flying,Golbat:poison/flying,Oddish:grass/poison,Gloom:grass/poison,Vileplume:grass/poison,Paras:bug/grass,Parasect:bug/grass,Venonat:bug/poison,Venomoth:bug/poison,Diglett:ground,Dugtrio:ground,Meowth:normal,Persian:normal,Psyduck:water,Golduck:water,Mankey:fighting,Primeape:fighting,Growlithe:fire,Arcanine:fire,Poliwag:water,Poliwhirl:water,Poliwrath:water/fighting,Abra:psychic,Kadabra:psychic,Alakazam:psychic,Machop:fighting,Machoke:fighting,Machamp:fighting,Bellsprout:grass/poison,Weepinbell:grass/poison,Victreebel:grass/poison,Tentacool:water/poison,Tentacruel:water/poison,Geodude:rock/ground,Graveler:rock/ground,Golem:rock/ground,Ponyta:fire,Rapidash:fire,Slowpoke:water/psychic,Slowbro:water/psychic,Magnemite:electric,Magneton:electric,Farfetch'd:normal/flying,Doduo:normal/flying,Dodrio:normal/flying,Seel:water,Dewgong:water/ice,Grimer:poison,Muk:poison,Shellder:water,Cloyster:water/ice,Gastly:ghost/poison,Haunter:ghost/poison,Gengar:ghost/poison,Onix:rock/ground,Drowzee:psychic,Hypno:psychic,Krabby:water,Kingler:water,Voltorb:electric,Electrode:electric,Exeggcute:grass/psychic,Exeggutor:grass/psychic,Cubone:ground,Marowak:ground,Hitmonlee:fighting,Hitmonchan:fighting,Lickitung:normal,Koffing:poison,Weezing:poison,Rhyhorn:ground/rock,Rhydon:ground/rock,Chansey:normal,Tangela:grass,Kangaskhan:normal,Horsea:water,Seadra:water,Goldeen:water,Seaking:water,Staryu:water,Starmie:water/psychic,Mr. Mime:psychic,Scyther:bug/flying,Jynx:ice/psychic,Electabuzz:electric,Magmar:fire,Pinsir:bug,Tauros:normal,Magikarp:water,Gyarados:water/flying,Lapras:water/ice,Ditto:normal,Eevee:normal,Vaporeon:water,Jolteon:electric,Flareon:fire,Porygon:normal,Omanyte:rock/water,Omastar:rock/water,Kabuto:rock/water,Kabutops:rock/water,Aerodactyl:rock/flying,Snorlax:normal,Articuno:ice/flying,Zapdos:electric/flying,Moltres:fire/flying,Dratini:dragon,Dragonair:dragon,Dragonite:dragon/flying,Mewtwo:psychic,Mew:psychic`;

const DEX = {};
DEX_RAW.split(',').forEach((entry, i) => {
  const [name, types] = entry.split(':');
  DEX[i + 1] = { id: i + 1, name, types: types.split('/') };
});
const DEX_COUNT = 151;
// Three original legendaries (not from the 151), won in PokeRead tournaments 4–6.
DEX[152] = { id: 152, name: 'Tidalon', types: ['water'], original: true };
DEX[153] = { id: 153, name: 'Magmor', types: ['ground', 'fire'], original: true };
DEX[154] = { id: 154, name: 'Skyvern', types: ['dragon', 'flying'], original: true };
// Level 5 (PokeMath): 24 partner Pokémon from later regions, ids 155–178.
'Chikorita:grass,Cyndaquil:fire,Totodile:water,Treecko:grass,Torchic:fire,Mudkip:water,Turtwig:grass,Chimchar:fire,Piplup:water,Snivy:grass,Tepig:fire,Oshawott:water,Chespin:grass,Fennekin:fire,Froakie:water,Rowlet:grass/flying,Litten:fire,Popplio:water,Grookey:grass,Scorbunny:fire,Sobble:water,Sprigatito:grass,Fuecoco:fire,Quaxly:water'
  .split(',').forEach((entry, i) => {
    const [name, types] = entry.split(':');
    DEX[155 + i] = { id: 155 + i, name, types: types.split('/') };
  });
const DEX_IDS = Object.keys(DEX).map(Number).sort((a, b) => a - b);

const LEGENDARY = new Set([144, 145, 146, 150, 151]);
// Fully evolved Pokémon show up a bit less often than first forms.
const FINAL_FORMS = new Set([3, 6, 9, 12, 15, 18, 20, 22, 24, 26, 28, 31, 34, 36, 38, 40, 42, 45, 47, 49, 51, 53, 55, 57, 59, 62, 65, 68, 71, 73, 76, 78, 80, 82, 85, 87, 89, 91, 94, 97, 99, 101, 103, 105, 110, 112, 117, 119, 121, 130, 134, 135, 136, 139, 141, 149]);

// ---------- Levels: math difficulty + which Pokémon can be found ----------
// add/sub: numbers 1..max for + and − (answers never below zero)
// mul: numbers 1..max for ×
const MATH_LEVELS = {
  1: { addSub: 10, mul: 0, label: '+ and − with numbers 1 to 10' },
  2: { addSub: 20, mul: 0, label: '+ and − with numbers 1 to 20' },
  3: { addSub: 0, mul: 5, label: '× with numbers 1 to 5' },
  // Level 4: whole times tables (1–5), each table ×1 to ×10 shown at once and answered in order
  4: { addSub: 0, mul: 0, tables: [1, 2, 3, 4, 5], label: 'Times tables 1 to 5 (whole tables)' },
  // Level 5: each attack is either 3-number + − sums (numbers 1–10, e.g. 4 + 7 − 2) or a whole table of 6–10
  5: { addSub: 0, mul: 0, three: 10, tables: [6, 7, 8, 9, 10], mix: true, label: '3-number + − and times tables 6 to 10' },
};
// Which LEVEL_POKEMON group each math level uses (groups 5 and 6 are taken by legendaries and eggs)
const MATH_GROUP = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 7 };
const MATH_LEVEL_IDS = [1, 2, 3, 4, 5];
const LEVEL_POKEMON = {
  // 55: first forms (incl. the four partners) + Ditto
  1: [1, 4, 7, 25, 10, 13, 16, 19, 21, 23, 27, 29, 32, 41, 43, 46, 48, 50, 52, 56, 58, 60, 63, 66, 69, 72, 74, 77, 79, 81, 84, 86, 88, 90, 92, 96, 98, 100, 102, 104, 109, 111, 116, 118, 120, 129, 138, 140, 132],
  // 50: middle evolutions, one-of-a-kind Pokémon, easier final forms
  2: [2, 5, 8, 11, 14, 17, 30, 33, 44, 61, 64, 67, 70, 75, 93, 148, 83, 95, 106, 107, 108, 114, 115, 122, 124, 125, 126, 127, 128, 137, 142, 12, 15, 20, 22, 24, 28, 36, 40, 42, 47, 49, 51, 53, 57, 85, 119],
  // 30: tougher final forms + legendary birds
  3: [18, 38, 45, 55, 62, 71, 73, 78, 80, 82, 87, 89, 91, 97, 99, 101, 103, 105, 110, 112, 117, 121, 136, 139, 141],
  // 16: Mew, Mewtwo and the strongest final evolutions
  4: [151, 150, 3, 6, 9, 149, 130, 65, 94, 68, 76, 59, 26, 34, 31],
  // Legendary Pokémon: only won in PokeRead tournaments (not catchable in PokeMath)
  5: [145, 146, 144, 152, 153, 154],
  // PokeSpell: only hatched from eggs in the PokeSpell lab (egg 1 → 12, in this order)
  6: [133, 37, 54, 35, 39, 147, 113, 131, 123, 134, 135, 143],
  // Math Level 5: the 24 partner Pokémon from later regions
  7: Array.from({ length: 24 }, (_, i) => 155 + i),
};
const LEGENDARY_GROUP = 5;
const SPELL_GROUP = 6;
const LEVEL_OF = {};
for (const [lv, ids] of Object.entries(LEVEL_POKEMON)) ids.forEach((id) => (LEVEL_OF[id] = +lv));

// Starter order as the player sees it
const STARTERS = [7, 1, 4, 25];

// One new move per level (index 0 = level 1)
const PARTNER_MOVES = {
  152: [
    { name: 'Water Gun', type: 'water', power: 20 },
    { name: 'Bubble Beam', type: 'water', power: 25 },
    { name: 'Aqua Tail', type: 'water', power: 30 },
    { name: 'Whirlpool', type: 'water', power: 35 },
    { name: 'Tidal Wave', type: 'water', power: 45 },
  ],
  153: [
    { name: 'Mud Slap', type: 'ground', power: 20 },
    { name: 'Rock Tomb', type: 'rock', power: 25 },
    { name: 'Lava Plume', type: 'fire', power: 30 },
    { name: 'Earthquake', type: 'ground', power: 35 },
    { name: 'Eruption', type: 'fire', power: 45 },
  ],
  154: [
    { name: 'Twister', type: 'dragon', power: 20 },
    { name: 'Air Slash', type: 'flying', power: 25 },
    { name: 'Dragon Claw', type: 'dragon', power: 30 },
    { name: 'Cloud Dive', type: 'flying', power: 35 },
    { name: 'Sky Beam', type: 'dragon', power: 45 },
  ],
  7: [
    { name: 'Tackle', type: 'normal', power: 20 },
    { name: 'Bubble', type: 'water', power: 25 },
    { name: 'Water Gun', type: 'water', power: 30 },
    { name: 'Bite', type: 'normal', power: 35 },
    { name: 'Hydro Pump', type: 'water', power: 45 },
  ],
  1: [
    { name: 'Tackle', type: 'normal', power: 20 },
    { name: 'Vine Whip', type: 'grass', power: 25 },
    { name: 'Razor Leaf', type: 'grass', power: 30 },
    { name: 'Seed Bomb', type: 'grass', power: 35 },
    { name: 'Solar Beam', type: 'grass', power: 45 },
  ],
  4: [
    { name: 'Scratch', type: 'normal', power: 20 },
    { name: 'Ember', type: 'fire', power: 25 },
    { name: 'Fire Fang', type: 'fire', power: 30 },
    { name: 'Flamethrower', type: 'fire', power: 35 },
    { name: 'Fire Blast', type: 'fire', power: 45 },
  ],
  25: [
    { name: 'Quick Attack', type: 'normal', power: 20 },
    { name: 'Thunder Shock', type: 'electric', power: 25 },
    { name: 'Spark', type: 'electric', power: 30 },
    { name: 'Thunderbolt', type: 'electric', power: 35 },
    { name: 'Thunder', type: 'electric', power: 45 },
  ],
};

// Move lists by type, one per Rank (power 20 → 45).
const TYPE_MOVES = {
  normal: ['Tackle', 'Quick Attack', 'Headbutt', 'Body Slam', 'Hyper Beam'],
  fire: ['Scratch', 'Ember', 'Fire Fang', 'Flamethrower', 'Fire Blast'],
  water: ['Tackle', 'Bubble', 'Water Gun', 'Bubble Beam', 'Hydro Pump'],
  grass: ['Tackle', 'Vine Whip', 'Razor Leaf', 'Seed Bomb', 'Solar Beam'],
  electric: ['Quick Attack', 'Thunder Shock', 'Spark', 'Thunderbolt', 'Thunder'],
  ice: ['Tackle', 'Powder Snow', 'Ice Shard', 'Ice Beam', 'Blizzard'],
  fighting: ['Karate Chop', 'Low Kick', 'Double Kick', 'Submission', 'Close Combat'],
  poison: ['Poison Sting', 'Acid', 'Sludge', 'Poison Jab', 'Sludge Bomb'],
  ground: ['Mud Slap', 'Bulldoze', 'Dig', 'Earth Power', 'Earthquake'],
  flying: ['Peck', 'Gust', 'Wing Attack', 'Drill Peck', 'Sky Attack'],
  psychic: ['Confusion', 'Psybeam', 'Zen Headbutt', 'Psychic', 'Future Sight'],
  bug: ['Bug Bite', 'Fury Cutter', 'Pin Missile', 'X-Scissor', 'Megahorn'],
  rock: ['Rock Throw', 'Rock Tomb', 'Rock Slide', 'Power Gem', 'Stone Edge'],
  ghost: ['Lick', 'Astonish', 'Shadow Sneak', 'Shadow Claw', 'Shadow Ball'],
  dragon: ['Twister', 'Dragon Breath', 'Dragon Tail', 'Dragon Claw', 'Outrage'],
};
const MOVE_POWER = [20, 25, 30, 35, 45];
// The 5 moves a Pokémon learns, one per Rank. Partners keep their hand-picked lists;
// two-type Pokémon mix moves from both types.
const _moveCache = {};
function movesFor(id) {
  if (PARTNER_MOVES[id]) return PARTNER_MOVES[id];
  if (_moveCache[id]) return _moveCache[id];
  const [t1, t2] = DEX[id].types;
  const list = MOVE_POWER.map((power, i) => {
    const type = t2 && (i === 1 || i === 3) ? t2 : t1;
    return { name: TYPE_MOVES[type][i], type, power };
  });
  return (_moveCache[id] = list);
}
// Pokémon from higher Level groups are a bit stronger (HP and hit power).
const GROUP_BONUS = { 1: 1, 2: 1.06, 3: 1.12, 4: 1.2, 5: 1.25, 6: 1.1, 7: 1.22 };

// Type matchups: attacking type → types it is strong / weak against.
// Strong = +10% damage, weak = −10% (never more than that, even for two-type Pokémon).
const TYPE_STRONG = {
  fire: ['grass', 'bug', 'ice'], water: ['fire', 'ground', 'rock'], grass: ['water', 'ground', 'rock'],
  electric: ['water', 'flying'], ice: ['grass', 'ground', 'flying', 'dragon'], fighting: ['normal', 'rock', 'ice'],
  poison: ['grass', 'bug'], ground: ['fire', 'electric', 'poison', 'rock'], flying: ['grass', 'fighting', 'bug'],
  psychic: ['fighting', 'poison'], bug: ['grass', 'psychic', 'poison'], rock: ['fire', 'ice', 'flying', 'bug'],
  ghost: ['ghost', 'psychic'], dragon: ['dragon'],
};
const TYPE_WEAK = {
  normal: ['rock', 'ghost'], fire: ['fire', 'water', 'rock', 'dragon'], water: ['water', 'grass', 'dragon'],
  grass: ['fire', 'grass', 'poison', 'flying', 'bug', 'dragon'], electric: ['electric', 'grass', 'ground', 'dragon'],
  ice: ['water', 'ice'], fighting: ['poison', 'flying', 'psychic', 'bug', 'ghost'], poison: ['poison', 'ground', 'rock', 'ghost'],
  ground: ['grass', 'bug', 'flying'], flying: ['electric', 'rock'], psychic: ['psychic'], bug: ['fire', 'fighting', 'flying', 'ghost'],
  rock: ['fighting', 'ground'], ghost: ['normal'], dragon: [],
};
const TYPE_EDGE = 0.1;
function typeMultiplier(atkType, defTypes) {
  let m = 1;
  for (const d of defTypes) {
    if ((TYPE_STRONG[atkType] || []).includes(d)) m *= 1 + TYPE_EDGE;
    if ((TYPE_WEAK[atkType] || []).includes(d)) m *= 1 - TYPE_EDGE;
  }
  return Math.min(1 + TYPE_EDGE, Math.max(1 - TYPE_EDGE, m));
}

// What wild / trainer Pokémon use when they fight back
const FOE_MOVE = {
  normal: 'Tackle', fire: 'Ember', water: 'Water Gun', grass: 'Vine Whip', electric: 'Thunder Shock',
  ice: 'Ice Shard', fighting: 'Karate Chop', poison: 'Poison Sting', ground: 'Mud Slap', flying: 'Gust',
  psychic: 'Confusion', bug: 'Bug Bite', rock: 'Rock Throw', ghost: 'Lick', dragon: 'Twister',
};

const TYPE_LABEL = {
  normal: 'Normal', fire: 'Fire', water: 'Water', grass: 'Grass', electric: 'Electric', ice: 'Ice',
  fighting: 'Fighting', poison: 'Poison', ground: 'Ground', flying: 'Flying', psychic: 'Psychic',
  bug: 'Bug', rock: 'Rock', ghost: 'Ghost', dragon: 'Dragon',
};

const TRAINER_NAMES = [
  'Bernie', 'Mama', 'Papa', 'GiGi', 'Pop', 'Opa', 'Oma', 'Zander',
  'Henrik', 'Rezza', 'Spancer', 'Ari', 'Bruin', 'Theodore', 'Vaughn', 'Lucy',
];
// How each trainer is drawn: 'dog', 'grey' (grey hair), or default
const TRAINER_STYLE = { Lucy: 'dog', GiGi: 'grey', Pop: 'grey', Opa: 'grey', Oma: 'grey' };

const PRAISE = ['Great!', 'Awesome!', 'Super!', 'You got it!', 'Nice!', 'Correct!', 'Wow!', 'Yes!'];
