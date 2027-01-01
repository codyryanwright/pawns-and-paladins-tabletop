export type TabletopCardCategory = 'Strike' | 'Guard' | 'Tactic' | 'Counter' | 'Biome Hazard';

export interface TabletopDuelCard {
  id: string;
  number: number;
  name: string;
  category: TabletopCardCategory;
  modifier: number;
  timing: 'Before Roll' | 'After Flip' | 'On Nat 15+' | 'Defender Only' | 'Any Duel';
  effect: string;
  flavor: string;
  balanceNote: string;
  pieceSynergy: string;
}

export interface TabletopSku {
  id: string;
  skuCode: string;
  name: string;
  tier: string;
  price: string;
  pillar: 'Card Packs' | 'Custom Boards' | 'Custom Pieces' | 'Starter Bundle';
  image: string;
  summary: string;
  chessCompatibility: string;
  contents: string[];
}

export interface PiecePowerSpec {
  piece: string;
  symbol: string;
  basePower: number;
  specialRule: string;
}

export interface ViabilityPillar {
  id: string;
  area: 'Gameplay' | 'Market';
  title: string;
  problem: string;
  solution: string;
  impact: string;
}

export const PIECE_POWER_SPECS: PiecePowerSpec[] = [
  {
    piece: 'Pawn',
    symbol: '♟',
    basePower: 1,
    specialRule: 'Vanguard Ambush: +2 if another friendly Pawn threatens the target square.'
  },
  {
    piece: 'Knight',
    symbol: '♞',
    basePower: 3,
    specialRule: 'Flank Charge: +2 Attack when leaping over any piece to initiate a duel.'
  },
  {
    piece: 'Bishop',
    symbol: '♝',
    basePower: 3,
    specialRule: 'Long Sight: +1 when attacking from 4+ squares away.'
  },
  {
    piece: 'Rook',
    symbol: '♜',
    basePower: 4,
    specialRule: 'Siege Bastion: +2 Defense while defending on its starting rank or file.'
  },
  {
    piece: 'Queen',
    symbol: '♛',
    basePower: 6,
    specialRule: 'Royal Wrath: Reroll a Nat 1 once per match.'
  },
  {
    piece: 'King',
    symbol: '♚',
    basePower: 5,
    specialRule: 'Royal Bastion: +2 Defense per adjacent friendly piece (max +4).'
  }
];

export const VIABILITY_PILLARS: ViabilityPillar[] = [
  {
    id: 'stalemate-grind',
    area: 'Gameplay',
    title: 'Preventing "Repel Grind" (30–45 Min Pacing)',
    problem:
      'If failed captures simply bounce the attacker back with no consequence, games can stall into endless 2-hour attritional loops.',
    solution:
      'Every time a Defender survives a duel, it receives a Fatigued (-2) marker until the end of its owner’s next turn. A second coordinated attack (classic chess double-attack or fork) hits into a weakened target.',
    impact:
      'Makes chess tactics (forks, batteries, discovered attacks) twice as lethal and keeps average match time around 35 minutes.'
  },
  {
    id: 'queen-snipe',
    area: 'Gameplay',
    title: 'Protecting High-Value Pieces From Lucky Pawn Snipes',
    problem:
      'If a Natural 20 is an unconditional auto-win, players will recklessly throw Pawns at Queens hoping for a 5% lottery ticket.',
    solution:
      'Natural 20 grants a +5 Critical Bonus instead of an automatic win, and Natural 1 suffers a -4 Fumble Penalty. A supported Queen (+6 Base, +4 Support) still beats a lone Pawn (+1 Base) unless the Pawn brings real support and a strong card.',
    impact:
      'Preserves chess piece value and positional protection while keeping D20 rolls dramatic.'
  },
  {
    id: 'check-regicide',
    area: 'Gameplay',
    title: 'Clean Check & Regicide Edge Cases',
    problem:
      'Traditional chess forbids moving into check because capture is 100% certain. Probabilistic duels break that assumption.',
    solution:
      'Dual Victory Condition: Win by Regicide (winning a Capture Duel against the enemy King) OR classic Checkmate (if a player has zero legal moves to escape a threat). Kings can fight back in duels using Royal Bastion (+2 per adjacent ally).',
    impact:
      'Zero ambiguous rules disputes—endgames stay tense and decisive.'
  },
  {
    id: 'hand-tempo',
    area: 'Gameplay',
    title: 'Hand Management & Card Economy',
    problem:
      'If players draw back to 3 cards immediately after every duel, defending multiple attacks in one round has no cost.',
    solution:
      'Players only refill their hand to 3 cards at the end of their own turn. Forcing an opponent to defend two or three threats in a row drains their hand for your final strike.',
    impact:
      'Turns card play into a real resource-management duel rather than blind top-decking.'
  },
  {
    id: 'impulse-sku',
    area: 'Market',
    title: 'Zero-Barrier $19.99 Impulse Entry SKU',
    problem:
      'Convincing casual buyers to spend $60+ on a brand-new chess variant box is a tough retail sell.',
    solution:
      'Lead with the $19.99 Duel Kit (2 decks + 2 D20s + reference cards) in a 6-pack counter display that sits right next to standard chess sets. Anyone who already owns a chessboard can play immediately.',
    impact:
      'Dramatically lowers customer acquisition friction at FLGS, bookstores, and mass retail.'
  },
  {
    id: 'dual-use-hardware',
    area: 'Market',
    title: 'Dual-Use Hardware Doubles the Addressable Market',
    problem:
      'Proprietary boards and weird abstract pieces only sell to players of that specific game.',
    solution:
      'Neoprene Biome Playmats feature crisp tournament coordinates (a–h, 1–8), and D&D-style miniatures sit on heavy Staunton-proportioned chess bases. Both work 100% for regular chess.',
    impact:
      'Chess clubs, RPG fans, and board gamers all have a reason to buy the hardware.'
  }
];

export const TABLETOP_SKUS: TabletopSku[] = [
  {
    id: 'duel-kit',
    skuCode: 'CFG-PP-DK01',
    name: 'Pawns & Paladins: Duel Kit',
    tier: 'Entry ("Play on Any Board")',
    price: '$19.99',
    pillar: 'Card Packs',
    image: '/images/duel-kit.jpg',
    summary:
      'The zero-barrier tabletop expansion. Drop it beside any wooden, plastic, or travel chess set to turn standard chess into D20 tactical capture duels.',
    chessCompatibility: 'Works with 100% of existing 8×8 chessboards and piece sets.',
    contents: [
      '2× 30-Card Faction Duel Decks (Order of the Crown & Dread Legion)',
      '2× Custom Translucent Gold & Obsidian D20 Dice',
      '12× Piece Power Reference Cards (6 per player)',
      '6× Fatigued (-2) Acrylic/Cardboard Markers + 1-Page Rulebook'
    ]
  },
  {
    id: 'biome-pack',
    skuCode: 'CFG-PP-BP01',
    name: "Biome Theme Pack: The Dragon's Gorge",
    tier: 'Fixed Expansion Pack',
    price: '$9.99',
    pillar: 'Card Packs',
    image: '/images/duel-kit.jpg',
    summary:
      'Fixed 20-card thematic booster (no blind packs). Shuffle into either Faction Deck or draft from a shared center pile to add Dragonfire hazards and high-variance crits.',
    chessCompatibility: 'Pure card add-on; requires no proprietary board.',
    contents: [
      '20× Fixed Biome Duel Cards (Strikes, Guards, Tactics, Counters, Hazards)',
      '1× Oversized Active Biome Rule Card',
      '1× Gold-Foil Dragonbone Promo Card'
    ]
  },
  {
    id: 'biome-playmat',
    skuCode: 'CFG-PP-PM01',
    name: 'Double-Sided Biome Chess Playmat',
    tier: 'Board Upgrade',
    price: '$24.99',
    pillar: 'Custom Boards',
    image: '/images/biome-board.jpg',
    summary:
      "Stitched-edge 2.25\" tournament-sized neoprene mat featuring The Dragon's Gorge on Side A and Frostpeak Sanctum on Side B, plus a clean side strip for Duel Deck & Discard.",
    chessCompatibility:
      'Full tournament 8×8 proportions with crisp algebraic coordinates (a–h, 1–8) and high-contrast squares for standard FIDE/USCF chess.',
    contents: [
      '1× Double-Sided Stitched Neoprene 8×8 Playmat',
      'Built-in Duel Deck & Discard Zone along the right margin',
      'Roll-up Canvas Travel Tube'
    ]
  },
  {
    id: 'faction-pieces',
    skuCode: 'CFG-PP-MN01',
    name: 'D&D-Style Faction Miniatures (Weighted Chess Bases)',
    tier: 'Collector Upgrade',
    price: '$29.99 / faction',
    pillar: 'Custom Pieces',
    image: '/images/faction-pieces.jpg',
    summary:
      '28mm wash-painted PVC/resin fantasy miniatures for Order of the Crown (Ivory & Gold) and Dread Legion (Charcoal & Crimson), each mounted on a heavy, felt-bottomed Staunton-style chess pedestal.',
    chessCompatibility:
      'Distinct silhouettes and tiered heights (Pawn footmen, mounted Knights, Cleric/Warlock Bishops, Fortress Rooks, King & Queen) keep every piece unmistakable for standard chess.',
    contents: [
      '16× Weighted Miniature Chess Pieces (or 32-piece Full Match Set at $54.99)',
      'Heavy stepped Staunton bases with felt bottoms (3.75" King height)',
      'Embossed Velvet Drawstring Pouch'
    ]
  },
  {
    id: 'starter-box',
    skuCode: 'CFG-PP-SB01',
    name: 'Pawns & Paladins: Core Starter Box',
    tier: 'Flagship Retail Box',
    price: '$49.99',
    pillar: 'Starter Bundle',
    image: '/images/faction-pieces.jpg',
    summary:
      'The complete dark-fantasy tabletop chess experience in one shelf-ready box: custom neoprene playmat, both miniature faction armies, two 40-card decks, and D20 dice.',
    chessCompatibility:
      'Plays full Classic Chess out of the box—just leave the Duel Decks in the tray.',
    contents: [
      '1× Double-Sided Biome Playmat',
      '32× Custom Order of the Crown & Dread Legion Miniatures',
      '2× 40-Card Starter Duel Decks + 2× Branded D20s + Fatigue Tokens',
      'Full Illustrated Rulebook & Biome Lore Guide'
    ]
  }
];

export const DRAGONS_GORGE_20_CARDS: TabletopDuelCard[] = [
  {
    id: 'dg-01',
    number: 1,
    name: 'Ember Slash',
    category: 'Strike',
    modifier: 3,
    timing: 'Before Roll',
    effect: '+3 to your Duel Roll. If attacking a Pawn or Bishop, gain an extra +1.',
    flavor: 'Steel heated in the gorge-vents bites twice as deep.',
    balanceNote: 'Bread-and-butter offensive burst; lets a Pawn challenge a Knight on ~45% odds.',
    pieceSynergy: 'Best on Pawns & Knights'
  },
  {
    id: 'dg-02',
    number: 2,
    name: 'Obsidian Ward',
    category: 'Guard',
    modifier: 3,
    timing: 'Defender Only',
    effect: '+3 to your Defense Roll. Attacker cannot gain flanking bonuses this duel.',
    flavor: 'Volcanic glass turns the sharpest lance aside.',
    balanceNote: 'Direct answer to Knight Flank Charge (+2) and Vanguard Ambush.',
    pieceSynergy: 'Anti-Knight Defense'
  },
  {
    id: 'dg-03',
    number: 3,
    name: 'Wyrmfire Surge',
    category: 'Strike',
    modifier: 4,
    timing: 'Before Roll',
    effect: '+4 to your Duel Roll. If you lose the duel, discard 1 extra card from your hand.',
    flavor: 'Channel the gorge’s fury—and pray you survive the recoil.',
    balanceNote: 'High-commitment +4 swing balanced by card-advantage risk.',
    pieceSynergy: 'All-In Attackers'
  },
  {
    id: 'dg-04',
    number: 4,
    name: 'Gorge Ambush',
    category: 'Tactic',
    modifier: 2,
    timing: 'Before Roll',
    effect: '+2 to your Duel Roll. If your piece moved 3+ squares to start this duel, draw 1 card.',
    flavor: 'From the ridge mist, blades fall before the horn sounds.',
    balanceNote: 'Rewards Bishop/Rook/Queen long-range tempo with hand cycling.',
    pieceSynergy: 'Bishop / Rook / Queen'
  },
  {
    id: 'dg-05',
    number: 5,
    name: 'Cinder Parry',
    category: 'Counter',
    modifier: 2,
    timing: 'Defender Only',
    effect: '+2 to Defense. If you win the duel by 4 or more, the attacking piece is captured instead of repelled.',
    flavor: 'One misstep on the slag bridge is fatal.',
    balanceNote: 'Creates real tension—makes reckless Queen dives punishable.',
    pieceSynergy: 'High-Power Defenders'
  },
  {
    id: 'dg-06',
    number: 6,
    name: 'Dragonbone Shield',
    category: 'Guard',
    modifier: 4,
    timing: 'Defender Only',
    effect: '+4 to Defense. Your piece cannot be defeated by a non-critical roll if it is on a dark square.',
    flavor: 'Carved from ribs older than the crown.',
    balanceNote: 'Conditional fortress card tied to chessboard square color.',
    pieceSynergy: 'Dark-Square Bishops'
  },
  {
    id: 'dg-07',
    number: 7,
    name: 'Ashcloud Feint',
    category: 'Tactic',
    modifier: 1,
    timing: 'After Flip',
    effect: '+1 to your Duel Roll. Cancel the text effect (not the numeric modifier) of the opponent’s Duel Card.',
    flavor: 'In choking soot, clever tricks vanish.',
    balanceNote: 'Low +1 stat keeps it fair while acting as a tactical tech card.',
    pieceSynergy: 'Universal Tech'
  },
  {
    id: 'dg-08',
    number: 8,
    name: 'Shatter Lance',
    category: 'Strike',
    modifier: 2,
    timing: 'Before Roll',
    effect: '+2 to Attack. Ignore the defender’s Chess Support bonus this duel.',
    flavor: 'Driven straight through the shield-wall’s seam.',
    balanceNote: 'Essential counterplay against +4 defended fortress positions.',
    pieceSynergy: 'Siege Breakers'
  },
  {
    id: 'dg-09',
    number: 9,
    name: 'Molten Footing',
    category: 'Biome Hazard',
    modifier: 0,
    timing: 'Any Duel',
    effect: 'Both players roll 2D20 and take the LOWER result. If you are a Pawn, ignore this penalty.',
    flavor: 'Heavy plate sinks where light boots dart.',
    balanceNote: '0-mod equalizer that lets underdog Pawns upset heavy pieces.',
    pieceSynergy: 'Pawn Equalizer'
  },
  {
    id: 'dg-10',
    number: 10,
    name: 'Paladin’s Oath',
    category: 'Guard',
    modifier: 2,
    timing: 'Any Duel',
    effect: '+2 to your Duel Roll. If you are defending your King or adjacent to your King, +4 instead.',
    flavor: 'Hold the line until the banner falls.',
    balanceNote: 'Reinforces Royal Bastion identity in endgame checks.',
    pieceSynergy: 'King & Royal Guard'
  },
  {
    id: 'dg-11',
    number: 11,
    name: 'Dread Execution',
    category: 'Strike',
    modifier: 3,
    timing: 'On Nat 15+',
    effect: '+3 to Attack. On a natural roll of 15+, draw 1 card after the duel.',
    flavor: 'Fear feeds the legion’s momentum.',
    balanceNote: '30% trigger chance on D20 rewards aggressive captures.',
    pieceSynergy: 'Tempo Attackers'
  },
  {
    id: 'dg-12',
    number: 12,
    name: 'Thermal Updraft',
    category: 'Tactic',
    modifier: 1,
    timing: 'Any Duel',
    effect: '+1 to your Duel Roll. After the duel, if you lost, you may retreat 1 additional square back along your path.',
    flavor: 'Hot wind lifts the wounded from the brink.',
    balanceNote: 'Positional safety valve for overextended pieces.',
    pieceSynergy: 'Rooks & Queens'
  },
  {
    id: 'dg-13',
    number: 13,
    name: 'Gorge Collapse',
    category: 'Biome Hazard',
    modifier: 1,
    timing: 'After Flip',
    effect: '+1 to your Duel Roll. Ties in this duel result in BOTH pieces being removed from the board.',
    flavor: 'The bridge gives way beneath locked blades.',
    balanceNote: 'Spicy trade tool—lets a lower-value piece force a mutual trade on a tie.',
    pieceSynergy: 'Trade Sacrifices'
  },
  {
    id: 'dg-14',
    number: 14,
    name: 'Vanguard Rally',
    category: 'Tactic',
    modifier: 2,
    timing: 'Before Roll',
    effect: '+2 to your Duel Roll, plus +1 for each Pawn you have on the 4th–6th rank (max +4).',
    flavor: 'A wall of spears turns the tide.',
    balanceNote: 'Rewards classical chess center control and pawn structure.',
    pieceSynergy: 'Center Pawn Chains'
  },
  {
    id: 'dg-15',
    number: 15,
    name: 'Sulfur Riposte',
    category: 'Counter',
    modifier: 1,
    timing: 'Defender Only',
    effect: '+1 to Defense. If the attacker rolls a natural 1–3, immediately capture the attacker.',
    flavor: 'Blind swings end in the chasm.',
    balanceNote: '15% punishment window on clumsy attacks; low base mod keeps EV balanced.',
    pieceSynergy: 'Trap Defenders'
  },
  {
    id: 'dg-16',
    number: 16,
    name: 'Dragonheart Courage',
    category: 'Strike',
    modifier: 2,
    timing: 'Before Roll',
    effect: '+2 to your Duel Roll. If your piece has lower Base Power than the enemy, gain +3 instead.',
    flavor: 'Small blades find the gaps in giant scales.',
    balanceNote: 'Underdog scaling (+3 vs stronger pieces, +2 otherwise).',
    pieceSynergy: 'Underdog Clashes'
  },
  {
    id: 'dg-17',
    number: 17,
    name: 'Slag Armor',
    category: 'Guard',
    modifier: 2,
    timing: 'Defender Only',
    effect: '+2 to Defense. Critical hits (Nat 20) against this piece only add +2 instead of +5.',
    flavor: 'Hardened crust dulls even a fatal blow.',
    balanceNote: 'Protects key Queens/Rooks from 5% Nat-20 spikes.',
    pieceSynergy: 'Queen / Rook Protection'
  },
  {
    id: 'dg-18',
    number: 18,
    name: 'Scorched Earth',
    category: 'Biome Hazard',
    modifier: 2,
    timing: 'Any Duel',
    effect: '+2 to your Duel Roll. Neither player may draw a card at the end of this turn.',
    flavor: 'The gorge burns every supply train behind you.',
    balanceNote: 'Resource-denial tactic late in the match.',
    pieceSynergy: 'Endgame Attrition'
  },
  {
    id: 'dg-19',
    number: 19,
    name: 'King’s Decree',
    category: 'Tactic',
    modifier: 3,
    timing: 'Any Duel',
    effect: '+3 to your Duel Roll. You may reroll your D20 once; you must keep the second result.',
    flavor: 'A royal command brooks no hesitation.',
    balanceNote: 'Premier chase card of the 20-card pack; high consistency.',
    pieceSynergy: 'Clutch Duels'
  },
  {
    id: 'dg-20',
    number: 20,
    name: 'Wrath of the Wyrm',
    category: 'Strike',
    modifier: 5,
    timing: 'Before Roll',
    effect: '+5 to your Duel Roll. Single-use per match (remove from game after resolution).',
    flavor: 'The ancient skeleton wakes for a single breath.',
    balanceNote: 'Signature +5 finisher; exiled after use so it cannot loop.',
    pieceSynergy: 'Regicide Finisher'
  }
];

export const PLAYTEST_52_CARD_PROXY = [
  { rank: 'Ace', mod: '+4', role: 'Dragonheart / Wyrmfire (High Burst)' },
  { rank: 'King / Queen', mod: '+3', role: 'Strike / Guard (Premier Clash)' },
  { rank: 'Jack / 10', mod: '+2', role: 'Tactic / Counter (Support Break or Riposte)' },
  { rank: '6 – 9', mod: '+1', role: 'Skirmish Edge (Draw 1 if you win)' },
  { rank: '2 – 5', mod: '+0', role: 'Gorge Hazard (Tie = mutual capture; or Reroll once)' },
  { rank: 'Red vs Black', mod: 'Suit', role: 'Hearts/Diamonds = +1 Attack · Spades/Clubs = +1 Defense' }
];
