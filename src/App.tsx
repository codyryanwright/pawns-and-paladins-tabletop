import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Crown,
  Dices,
  ExternalLink,
  Flame,
  Layers,
  Mail,
  Package,
  Printer,
  RotateCw,
  Shield,
  Sparkles,
  Store,
  Swords
} from 'lucide-react';
import {
  DRAGONS_GORGE_20_CARDS,
  PIECE_POWER_SPECS,
  PLAYTEST_52_CARD_PROXY,
  TABLETOP_SKUS,
  TabletopCardCategory,
  TabletopDuelCard,
  VIABILITY_PILLARS
} from './data/tabletopData';

type StudioTab = 'overview' | 'products' | 'gameplay' | 'cards' | 'rulebook' | 'retail';

const TABS: Array<{ id: StudioTab; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'products', label: 'Products & SKUs' },
  { id: 'gameplay', label: 'Gameplay & Viability' },
  { id: 'cards', label: 'Card Closeup & Pack' },
  { id: 'rulebook', label: 'Print & Play' },
  { id: 'retail', label: 'Retail & Press' }
];

const CATEGORIES: Array<'All' | TabletopCardCategory> = [
  'All',
  'Strike',
  'Guard',
  'Tactic',
  'Counter',
  'Biome Hazard'
];

interface SimOutcome {
  attackerRoll: number;
  defenderRoll: number;
  attackerCard: TabletopDuelCard;
  defenderCard: TabletopDuelCard;
  attackerTotal: number;
  defenderTotal: number;
  winner: 'attacker' | 'defender' | 'tie';
  summary: string;
}

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<StudioTab>(() => {
    const hash = typeof window !== 'undefined' ? window.location.hash.replace('#', '') : '';
    const match = TABS.find((t) => t.id === hash);
    return match ? match.id : 'overview';
  });

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Card Pack & Closeup state
  const [cardFilter, setCardFilter] = useState<'All' | TabletopCardCategory>('All');
  const [selectedCardId, setSelectedCardId] = useState<string>(DRAGONS_GORGE_20_CARDS[19].id); // #20 Wrath of the Wyrm
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Interactive Duel Simulator state
  const [attackerIdx, setAttackerIdx] = useState(1);
  const [defenderIdx, setDefenderIdx] = useState(3);
  const [atkSup, setAtkSup] = useState(0);
  const [defSup, setDefSup] = useState(2);
  const [defFatigued, setDefFatigued] = useState(false);
  const [simOutcome, setSimOutcome] = useState<SimOutcome | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${activeTab}`);
    }
  }, [activeTab]);

  const switchTab = (tab: StudioTab) => {
    setActiveTab(tab);
    window.scrollTo(0, 0);
  };

  const filteredCards = useMemo(() => {
    if (cardFilter === 'All') return DRAGONS_GORGE_20_CARDS;
    return DRAGONS_GORGE_20_CARDS.filter((c) => c.category === cardFilter);
  }, [cardFilter]);

  const selectedCardIndex = useMemo(() => {
    const idx = DRAGONS_GORGE_20_CARDS.findIndex((c) => c.id === selectedCardId);
    return idx >= 0 ? idx : 0;
  }, [selectedCardId]);

  const selectedCard = DRAGONS_GORGE_20_CARDS[selectedCardIndex];

  const avgModifier = useMemo(() => {
    const sum = DRAGONS_GORGE_20_CARDS.reduce((acc, c) => acc + c.modifier, 0);
    return (sum / DRAGONS_GORGE_20_CARDS.length).toFixed(2);
  }, []);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  const stepCloseupCard = (delta: number) => {
    const nextIdx =
      (selectedCardIndex + delta + DRAGONS_GORGE_20_CARDS.length) %
      DRAGONS_GORGE_20_CARDS.length;
    setSelectedCardId(DRAGONS_GORGE_20_CARDS[nextIdx].id);
    setIsCardFlipped(false);
  };

  const runDuel = () => {
    const atk = PIECE_POWER_SPECS[attackerIdx];
    const def = PIECE_POWER_SPECS[defenderIdx];
    const atkCard =
      DRAGONS_GORGE_20_CARDS[Math.floor(Math.random() * DRAGONS_GORGE_20_CARDS.length)];
    const defCard =
      DRAGONS_GORGE_20_CARDS[Math.floor(Math.random() * DRAGONS_GORGE_20_CARDS.length)];
    const attackerRoll = Math.floor(Math.random() * 20) + 1;
    const defenderRoll = Math.floor(Math.random() * 20) + 1;

    const atkCrit = attackerRoll === 20 ? 5 : attackerRoll === 1 ? -4 : 0;
    const defCrit = defenderRoll === 20 ? 5 : defenderRoll === 1 ? -4 : 0;
    const fatiguePenalty = defFatigued ? -2 : 0;

    const attackerTotal = attackerRoll + atkCrit + atk.basePower + atkCard.modifier + atkSup;
    const defenderTotal =
      defenderRoll + defCrit + def.basePower + defCard.modifier + defSup + fatiguePenalty;

    let winner: SimOutcome['winner'] = 'tie';
    let summary = `Tie (${attackerTotal} vs ${defenderTotal}) — Defender holds! Attacker returns to origin and Defender gains Fatigued (-2).`;

    if (attackerTotal > defenderTotal) {
      winner = 'attacker';
      summary = `${atk.piece} wins (${attackerTotal} vs ${defenderTotal}) and captures ${def.piece}!`;
    } else if (defenderTotal > attackerTotal) {
      winner = 'defender';
      summary = `${def.piece} repels ${atk.piece} (${defenderTotal} vs ${attackerTotal}) and gains a Fatigued (-2) marker!`;
    }

    setSimOutcome({
      attackerRoll,
      defenderRoll,
      attackerCard: atkCard,
      defenderCard: defCard,
      attackerTotal,
      defenderTotal,
      winner,
      summary
    });
  };

  return (
    <div>
      {/* Studio Header with Tabbed Navigation */}
      <header className="studio-header">
        <div className="studio-header-inner">
          <a
            href="#overview"
            className="studio-logo"
            onClick={(e) => {
              e.preventDefault();
              switchTab('overview');
            }}
          >
            <div className="studio-logo-mark">
              <Crown size={18} />
            </div>
            <div className="studio-logo-text">
              <span className="studio-logo-title">CROWN &amp; FORGE GAMES</span>
              <span className="studio-logo-sub">Pawns &amp; Paladins · Tabletop</span>
            </div>
          </a>

          <nav className="studio-nav" aria-label="Studio sections">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`studio-tab-btn ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => switchTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
            <a
              href="https://pawns-and-paladins.cloud.run"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-btn studio-btn-outline"
            >
              Digital Edition <ExternalLink size={13} />
            </a>
          </nav>
        </div>
      </header>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <>
          <section className="studio-hero">
            <div className="studio-wrap studio-hero-grid">
              <div>
                <div className="studio-eyebrow">
                  <Sparkles size={14} />
                  Crown &amp; Forge Games · Physical Tabletop Edition
                </div>
                <h1>Pawns &amp; Paladins: Tabletop Edition</h1>
                <p className="studio-hero-lead">
                  Turn any 8×8 chessboard into a tactical D20 skirmish. Every capture triggers a
                  fast, 15-second duel resolved with themed card packs and a D20 roll—while our
                  neoprene playmats and weighted miniature pieces remain 100% compatible with
                  classic chess.
                </p>
                <div className="studio-hero-specs">
                  <span className="studio-spec-pill">2 Players · 30–45 Min · Ages 10+</span>
                  <span className="studio-spec-pill">Works on Any Chessboard</span>
                  <span className="studio-spec-pill">Fixed Card Packs · No Blind Boosters</span>
                </div>

                {subscribed ? (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '10px 14px',
                      borderRadius: 8,
                      background: 'rgba(32, 125, 82, 0.25)',
                      border: '1px solid #44c486',
                      color: '#c9f3dc',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      marginBottom: 16
                    }}
                  >
                    <CheckCircle2 size={16} />
                    You&apos;re on the launch list! We&apos;ll notify {email} before launch.
                  </div>
                ) : (
                  <form className="studio-notify-form" onSubmit={handleNotifySubmit}>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email for launch &amp; playtest updates..."
                      aria-label="Email for launch notifications"
                    />
                    <button type="submit" className="studio-btn studio-btn-gold">
                      <Mail size={15} />
                      Notify Me at Launch
                    </button>
                  </form>
                )}

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="studio-btn studio-btn-outline"
                    onClick={() => switchTab('products')}
                  >
                    <Package size={15} />
                    Browse 5 Retail SKUs
                  </button>
                  <button
                    type="button"
                    className="studio-btn studio-btn-outline"
                    onClick={() => switchTab('cards')}
                  >
                    <Swords size={15} />
                    Inspect Concept Card Closeup
                  </button>
                  <button
                    type="button"
                    className="studio-btn studio-btn-outline"
                    onClick={() => switchTab('gameplay')}
                  >
                    <Shield size={15} />
                    Gameplay &amp; Market Viability
                  </button>
                </div>
              </div>

              <div className="studio-hero-media">
                <img
                  src="/images/duel-kit.jpg"
                  alt="Pawns and Paladins Tabletop Duel Kit beside a classic chessboard"
                />
                <div className="studio-hero-caption">
                  <strong>$19.99 Duel Kit (CFG-PP-DK01):</strong> Drop it beside any chessboard you
                  already own to play immediately.
                </div>
              </div>
            </div>
          </section>

          <section className="studio-section">
            <div className="studio-wrap">
              <div className="studio-section-head">
                <h2>Three Modular Product Pillars</h2>
                <p>
                  Built to meet chess players at a $19.99 impulse entry point and grow into a full
                  collectible tabletop ecosystem.
                </p>
              </div>

              <div className="studio-steps-grid">
                <div className="studio-step-card">
                  <span className="studio-step-num">Pillar 01 · Card Packs</span>
                  <h3>Fixed Theme &amp; Faction Decks</h3>
                  <p>
                    $9.99 Biome Theme Packs and $19.99 Duel Kits with zero blind-pack gambling.
                    Shuffle in 20-card biome expansions to transform every match.
                  </p>
                </div>
                <div className="studio-step-card">
                  <span className="studio-step-num">Pillar 02 · Custom Boards</span>
                  <h3>Stitched Neoprene Playmats</h3>
                  <p>
                    Double-sided 2.25&quot; tournament-proportioned mats with crisp algebraic
                    coordinates (<code>a–h</code>, <code>1–8</code>) and built-in Duel Deck zones.
                  </p>
                </div>
                <div className="studio-step-card">
                  <span className="studio-step-num">Pillar 03 · Custom Pieces</span>
                  <h3>D&amp;D-Style Minifig Chess Sets</h3>
                  <p>
                    28mm wash-painted miniatures mounted on heavy, felt-bottomed Staunton chess
                    bases—built for D20 duels and regular Sunday chess alike.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* TAB 2: PRODUCTS & SKUS */}
      {activeTab === 'products' && (
        <section className="studio-section">
          <div className="studio-wrap">
            <div className="studio-section-head">
              <h2>2027 Product Lineup &amp; MSRP</h2>
              <p>
                Every SKU is engineered for dual-use compatibility with standard chess while adding
                collectible tabletop depth.
              </p>
            </div>

            <div className="studio-sku-grid">
              {TABLETOP_SKUS.map((sku) => (
                <article key={sku.id} className="studio-sku-card">
                  <div className="studio-sku-img-wrap">
                    <img src={sku.image} alt={sku.name} />
                    <span className="studio-sku-msrp">{sku.price}</span>
                  </div>
                  <div className="studio-sku-body">
                    <div className="studio-sku-meta">
                      <span>{sku.pillar}</span>
                      <span>{sku.skuCode}</span>
                    </div>
                    <h3>{sku.name}</h3>
                    <p className="studio-sku-summary">{sku.summary}</p>
                    <div className="studio-compat-box">
                      <strong>Classic Chess Ready:</strong> {sku.chessCompatibility}
                    </div>
                    <ul className="studio-sku-contents">
                      {sku.contents.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: GAMEPLAY & MARKET VIABILITY */}
      {activeTab === 'gameplay' && (
        <section className="studio-section">
          <div className="studio-wrap">
            <div className="studio-section-head">
              <h2>Gameplay Mechanics &amp; Market Viability</h2>
              <p>
                Turning &ldquo;Chess + Cards + Dice&rdquo; into a tight, 35-minute tabletop game
                requires solving stalemates, lucky Queen snipes, check edge cases, and retail
                adoption hurdles.
              </p>
            </div>

            <div className="viability-grid">
              {VIABILITY_PILLARS.map((item) => (
                <article key={item.id} className="viability-card">
                  <span
                    className={`viability-badge ${
                      item.area === 'Gameplay' ? 'is-gameplay' : 'is-market'
                    }`}
                  >
                    {item.area} Design
                  </span>
                  <h3>{item.title}</h3>
                  <p className="viability-row">
                    <strong>Challenge:</strong> {item.problem}
                  </p>
                  <p className="viability-row">
                    <strong>Solution:</strong> {item.solution}
                  </p>
                  <p className="viability-row">
                    <strong>Result:</strong> {item.impact}
                  </p>
                </article>
              ))}
            </div>

            <div className="studio-sim-card">
              <div className="studio-sim-controls">
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                  Interactive 15-Second Duel Sandbox
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  Test how <strong>Base Power</strong>, <strong>Chess Support</strong>,{' '}
                  <strong>Fatigued (-2)</strong>, and <strong>Nat 20 (+5 Crit)</strong> interact.
                </p>

                <div className="studio-sim-row">
                  <div className="studio-field">
                    <label htmlFor="studio-atk">Attacker</label>
                    <select
                      id="studio-atk"
                      value={attackerIdx}
                      onChange={(e) => setAttackerIdx(Number(e.target.value))}
                    >
                      {PIECE_POWER_SPECS.map((p, i) => (
                        <option key={p.piece} value={i}>
                          {p.symbol} {p.piece} (+{p.basePower})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="studio-field">
                    <label htmlFor="studio-def">Defender</label>
                    <select
                      id="studio-def"
                      value={defenderIdx}
                      onChange={(e) => setDefenderIdx(Number(e.target.value))}
                    >
                      {PIECE_POWER_SPECS.map((p, i) => (
                        <option key={p.piece} value={i}>
                          {p.symbol} {p.piece} (+{p.basePower})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="studio-sim-row">
                  <div className="studio-field">
                    <label htmlFor="studio-atksup">Attacker Support</label>
                    <select
                      id="studio-atksup"
                      value={atkSup}
                      onChange={(e) => setAtkSup(Number(e.target.value))}
                    >
                      <option value={0}>None (+0)</option>
                      <option value={2}>1 Ally (+2)</option>
                      <option value={4}>2+ Allies (+4)</option>
                    </select>
                  </div>
                  <div className="studio-field">
                    <label htmlFor="studio-defsup">Defender Support</label>
                    <select
                      id="studio-defsup"
                      value={defSup}
                      onChange={(e) => setDefSup(Number(e.target.value))}
                    >
                      <option value={0}>None (+0)</option>
                      <option value={2}>1 Defender (+2)</option>
                      <option value={4}>2+ Defenders (+4)</option>
                    </select>
                  </div>
                </div>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: 'var(--ink-primary)',
                    cursor: 'pointer'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={defFatigued}
                    onChange={(e) => setDefFatigued(e.target.checked)}
                  />
                  Defender has Fatigued (-2) marker from an earlier duel this round
                </label>

                <button
                  type="button"
                  className="studio-btn studio-btn-primary"
                  style={{ justifyContent: 'center', padding: '11px 16px' }}
                  onClick={runDuel}
                >
                  <Dices size={16} />
                  Draw Cards &amp; Roll D20s
                </button>
              </div>

              <div className="studio-sim-output">
                {simOutcome ? (
                  <>
                    <div className="studio-sim-vs">
                      <div className="studio-sim-box">
                        <div style={{ fontSize: '0.72rem', color: '#b7c0cf' }}>
                          ATTACKER ({PIECE_POWER_SPECS[attackerIdx].piece})
                        </div>
                        <div className="studio-sim-score">{simOutcome.attackerTotal}</div>
                        <div style={{ fontSize: '0.74rem', color: '#cfd7e3', marginTop: 4 }}>
                          D20 ({simOutcome.attackerRoll}
                          {simOutcome.attackerRoll === 20
                            ? ' +5 Crit'
                            : simOutcome.attackerRoll === 1
                              ? ' -4 Fumble'
                              : ''}
                          ) + Base (+{PIECE_POWER_SPECS[attackerIdx].basePower}) +{' '}
                          {simOutcome.attackerCard.name} (+{simOutcome.attackerCard.modifier}) +
                          Sup (+{atkSup})
                        </div>
                      </div>
                      <div style={{ fontFamily: 'var(--font-display)', color: '#d8ae58' }}>VS</div>
                      <div className="studio-sim-box">
                        <div style={{ fontSize: '0.72rem', color: '#b7c0cf' }}>
                          DEFENDER ({PIECE_POWER_SPECS[defenderIdx].piece})
                        </div>
                        <div className="studio-sim-score">{simOutcome.defenderTotal}</div>
                        <div style={{ fontSize: '0.74rem', color: '#cfd7e3', marginTop: 4 }}>
                          D20 ({simOutcome.defenderRoll}
                          {simOutcome.defenderRoll === 20
                            ? ' +5 Crit'
                            : simOutcome.defenderRoll === 1
                              ? ' -4 Fumble'
                              : ''}
                          ) + Base (+{PIECE_POWER_SPECS[defenderIdx].basePower}) +{' '}
                          {simOutcome.defenderCard.name} (+{simOutcome.defenderCard.modifier}) + Sup
                          (+{defSup}){defFatigued ? ' - Fatigue (-2)' : ''}
                        </div>
                      </div>
                    </div>
                    <p
                      style={{
                        textAlign: 'center',
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        color: '#f5e6c4'
                      }}
                    >
                      {simOutcome.summary}
                    </p>
                  </>
                ) : (
                  <p
                    style={{
                      textAlign: 'center',
                      padding: '24px 8px',
                      color: '#cfd7e3',
                      fontSize: '0.9rem'
                    }}
                  >
                    Click <strong>Draw Cards &amp; Roll D20s</strong> to preview a capture duel.
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: CONCEPT CARD CLOSEUP & 20-CARD PACK */}
      {activeTab === 'cards' && (
        <section className="studio-section">
          <div className="studio-wrap">
            <div className="studio-section-head">
              <h2>Concept Card Closeup &amp; 20-Card Theme Pack</h2>
              <p>
                Inspect the physical 2.5&quot; × 3.5&quot; card layout up close—designed for instant
                tabletop readability at arm&apos;s length—or click any card in{' '}
                <em>The Dragon&apos;s Gorge</em> (+{avgModifier} mean modifier) below to preview it.
              </p>
            </div>

            {/* Physical Card Closeup Inspector */}
            <div className="studio-closeup-panel">
              <div className="physical-card-wrap">
                <div className="physical-card-frame">
                  {!isCardFlipped ? (
                    <div className="physical-card-inner">
                      <div className="physical-card-top">
                        <div className="physical-card-title">{selectedCard.name}</div>
                        <div className="physical-card-mod-badge">
                          {selectedCard.modifier > 0 ? `+${selectedCard.modifier}` : '±0'}
                        </div>
                      </div>

                      <div className="physical-card-artbox">
                        <Flame size={34} color="#d8ae58" />
                        <div
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '0.78rem',
                            letterSpacing: '0.08em',
                            color: '#f5e6c4'
                          }}
                        >
                          THE DRAGON&apos;S GORGE
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#aeb8c9' }}>
                          {selectedCard.pieceSynergy}
                        </div>
                      </div>

                      <div className="physical-card-cat-bar">
                        <span>{selectedCard.category}</span>
                        <span>{selectedCard.timing}</span>
                      </div>

                      <div className="physical-card-rules">
                        <div>{selectedCard.effect}</div>
                        <div className="physical-card-flavor">“{selectedCard.flavor}”</div>
                      </div>

                      <div className="physical-card-footer">
                        <span>CFG-PP-BP01</span>
                        <span>#{String(selectedCard.number).padStart(2, '0')} / 20</span>
                      </div>
                    </div>
                  ) : (
                    <div className="physical-card-back">
                      <Crown size={46} color="#d8ae58" />
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.15rem',
                          fontWeight: 700,
                          letterSpacing: '0.08em'
                        }}
                      >
                        PAWNS &amp; PALADINS
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#b7c0cf', maxWidth: 200 }}>
                        Unified Duel Deck Card Back — allows seamless shuffling between Faction
                        Decks and Biome Theme Packs.
                      </div>
                      <div
                        style={{
                          marginTop: 8,
                          fontSize: '0.7rem',
                          letterSpacing: '0.1em',
                          color: '#d8ae58'
                        }}
                      >
                        CROWN &amp; FORGE GAMES
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <button
                    type="button"
                    className="studio-btn studio-btn-outline"
                    onClick={() => stepCloseupCard(-1)}
                  >
                    <ChevronLeft size={14} /> Prev
                  </button>
                  <button
                    type="button"
                    className="studio-btn studio-btn-primary"
                    onClick={() => setIsCardFlipped((v) => !v)}
                  >
                    <RotateCw size={14} /> Flip Card
                  </button>
                  <button
                    type="button"
                    className="studio-btn studio-btn-outline"
                    onClick={() => stepCloseupCard(1)}
                  >
                    Next <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              <div className="studio-closeup-details">
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--gold-accent)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Card #{String(selectedCard.number).padStart(2, '0')} · Anatomy &amp; Print Specs
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem' }}>
                  {selectedCard.name} ({selectedCard.modifier > 0 ? `+${selectedCard.modifier}` : '±0'})
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                  <strong>Balance Rationale:</strong> {selectedCard.balanceNote}
                </p>

                <div className="studio-anatomy-list">
                  <div className="studio-anatomy-item">
                    <strong>1. Corner Modifier Badge</strong>
                    <span>
                      High-contrast gold badge in top-right ensures players can add{' '}
                      <code>D20 + Base + Mod</code> in under 2 seconds across the table.
                    </span>
                  </div>
                  <div className="studio-anatomy-item">
                    <strong>2. Timing &amp; Category Bar</strong>
                    <span>
                      Explicit timing (<em>{selectedCard.timing}</em>) eliminates rules arguments
                      during simultaneous card flips.
                    </span>
                  </div>
                  <div className="studio-anatomy-item">
                    <strong>3. High-Contrast Rules Box</strong>
                    <span>
                      Dark ink on warm parchment-white background remains legible even in dim
                      kitchen or game-store lighting.
                    </span>
                  </div>
                  <div className="studio-anatomy-item">
                    <strong>4. Universal Card Back</strong>
                    <span>
                      310gsm black-core linen cardstock with unified back so Biome Packs shuffle
                      cleanly into any Faction Deck.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="studio-filter-bar" role="tablist" aria-label="Filter theme cards">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`studio-filter-pill ${cardFilter === cat ? 'is-active' : ''}`}
                  onClick={() => setCardFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="studio-cards-grid">
              {filteredCards.map((card) => {
                const isSelected = card.id === selectedCardId;
                return (
                  <article
                    key={card.id}
                    className="studio-duel-card"
                    onClick={() => {
                      setSelectedCardId(card.id);
                      setIsCardFlipped(false);
                    }}
                    style={{
                      cursor: 'pointer',
                      outline: isSelected ? '2px solid #192130' : 'none',
                      boxShadow: isSelected ? '0 8px 20px rgba(25, 33, 48, 0.14)' : undefined
                    }}
                  >
                    <div className="studio-duel-card-head">
                      <span>
                        #{String(card.number).padStart(2, '0')} · {card.category}
                      </span>
                      <span className="studio-duel-mod">
                        {card.modifier > 0 ? `+${card.modifier}` : '±0'}
                      </span>
                    </div>
                    <h4>{card.name}</h4>
                    <div className="studio-duel-timing">{card.timing}</div>
                    <p className="studio-duel-effect">{card.effect}</p>
                    <p className="studio-duel-flavor">“{card.flavor}”</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* TAB 5: PRINT & PLAY RULEBOOK */}
      {activeTab === 'rulebook' && (
        <section className="studio-section">
          <div className="studio-wrap">
            <div className="studio-section-head studio-no-print">
              <h2>1-Page Printable Rulebook &amp; Playtest Kit</h2>
              <p>
                Print this single sheet and test the game tonight with any chessboard, two D20s, and
                a standard 52-card playing deck.
              </p>
            </div>

            <div className="studio-rulebook">
              <div className="studio-rulebook-head">
                <div>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
                    PAWNS &amp; PALADINS — 1-PAGE TABLETOP RULEBOOK
                  </h2>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                    2 Players · 30–45 Min · Requires: Any 8×8 Chess Set, 2× D20s, 1 Duel Deck (or
                    52-Card Proxy)
                  </p>
                </div>
                <button
                  type="button"
                  className="studio-btn studio-btn-primary studio-no-print"
                  onClick={() => window.print()}
                >
                  <Printer size={15} />
                  Print / Save 1-Page PDF
                </button>
              </div>

              <div className="studio-rulebook-grid">
                <div className="studio-rule-box">
                  <h3>1. Setup &amp; Victory</h3>
                  <ol>
                    <li>
                      Set up any 8×8 chessboard normally. Shuffle the Duel Deck and deal{' '}
                      <strong>3 cards</strong> to each player.
                    </li>
                    <li>
                      <strong>Movement:</strong> Standard FIDE chess movement (Castling &amp;
                      Promotion apply). Non-capturing moves resolve immediately.
                    </li>
                    <li>
                      <strong>Refill:</strong> Draw back up to 3 cards only at the end of{' '}
                      <em>your</em> turn.
                    </li>
                    <li>
                      <strong>Victory:</strong> Win by <strong>Regicide</strong> (winning a Capture
                      Duel against the enemy King) or classic <strong>Checkmate</strong>.
                    </li>
                  </ol>
                </div>

                <div className="studio-rule-box">
                  <h3>2. The 4-Step Capture Duel</h3>
                  <ol>
                    <li>
                      <strong>Declare Clash:</strong> Move onto an occupied enemy square.
                    </li>
                    <li>
                      <strong>Count Support:</strong> Add <strong>+2</strong> per friendly piece
                      defending/threatening the square (max <strong>+4</strong>).
                    </li>
                    <li>
                      <strong>Play 1 Card:</strong> Both players secretly choose 1 card (or pass)
                      and flip simultaneously.
                    </li>
                    <li>
                      <strong>Roll D20:</strong> Total = <code>D20 + Base + Card + Support</code>.
                      Nat 20 = <strong>+5 Crit</strong>; Nat 1 = <strong>-4 Fumble</strong>. If
                      Defender holds or ties, Attacker retreats and Defender gains{' '}
                      <strong>Fatigued (-2)</strong> until its owner&apos;s next turn ends.
                    </li>
                  </ol>
                </div>

                <div className="studio-rule-box">
                  <h3>3. Piece Base Power Reference</h3>
                  <table className="studio-table">
                    <thead>
                      <tr>
                        <th>Piece</th>
                        <th>Base</th>
                        <th>Tactical Trait</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PIECE_POWER_SPECS.map((p) => (
                        <tr key={p.piece}>
                          <td style={{ whiteSpace: 'nowrap' }}>
                            {p.symbol} <strong>{p.piece}</strong>
                          </td>
                          <td style={{ whiteSpace: 'nowrap' }}>+{p.basePower}</td>
                          <td>{p.specialRule}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="studio-rule-box">
                  <h3>4. Play Tonight: 52-Card Proxy Table</h3>
                  <table className="studio-table">
                    <thead>
                      <tr>
                        <th>Rank / Suit</th>
                        <th>Mod</th>
                        <th>Proxy Effect</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PLAYTEST_52_CARD_PROXY.map((row) => (
                        <tr key={row.rank}>
                          <td style={{ whiteSpace: 'nowrap' }}>
                            <strong>{row.rank}</strong>
                          </td>
                          <td style={{ whiteSpace: 'nowrap' }}>{row.mod}</td>
                          <td>{row.role}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 6: RETAIL & PRESS */}
      {activeTab === 'retail' && (
        <section className="studio-section">
          <div className="studio-wrap">
            <div className="studio-section-head">
              <h2>Retailers, Distributors &amp; Press Kit</h2>
              <p>
                Built for hobby game stores, chess clubs, and tabletop media. Standard carton packs
                and retail demo kits planned for launch.
              </p>
            </div>

            <div className="studio-press-grid">
              <div className="studio-press-card">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Store size={18} color="#9b7228" />
                  Retail &amp; FLGS Wholesale
                </h3>
                <p>
                  $19.99 Duel Kits ship in 6-unit counter displays designed to sit right beside
                  standard chess sets. Core Starter Boxes ($49.99) and Neoprene Playmats ($24.99)
                  available in 4-unit master cases.
                </p>
                <a
                  href="mailto:wholesale@crownandforge.example"
                  className="studio-btn studio-btn-outline"
                >
                  <Mail size={14} />
                  Request Retailer Sell Sheet
                </a>
              </div>

              <div className="studio-press-card">
                <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Layers size={18} color="#192130" />
                  Press &amp; Creator Review Copies
                </h3>
                <p>
                  Includes high-res studio product photography, 1-page print-and-play PDF, and
                  digital preview access on{' '}
                  <a
                    href="https://pawns-and-paladins.cloud.run"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#9b7228', fontWeight: 600 }}
                  >
                    pawns-and-paladins.cloud.run
                  </a>
                  .
                </p>
                <a
                  href="mailto:press@crownandforge.example"
                  className="studio-btn studio-btn-outline"
                >
                  <BookOpen size={14} />
                  Request Media Kit
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Studio Footer */}
      <footer className="studio-footer">
        <div className="studio-wrap studio-footer-inner">
          <div>
            <strong>Crown &amp; Forge Games</strong> · Pawns &amp; Paladins: Tabletop Edition
          </div>
          <div>
            <a
              href="https://pawns-and-paladins.cloud.run"
              target="_blank"
              rel="noopener noreferrer"
            >
              Play the Digital Edition →
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
