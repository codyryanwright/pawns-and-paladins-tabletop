import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Crown,
  Dices,
  ExternalLink,
  Mail,
  Package,
  Printer,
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
  TabletopDuelCard
} from './data/tabletopData';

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
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [cardFilter, setCardFilter] = useState<'All' | TabletopCardCategory>('All');

  const [attackerIdx, setAttackerIdx] = useState(1);
  const [defenderIdx, setDefenderIdx] = useState(3);
  const [atkSup, setAtkSup] = useState(0);
  const [defSup, setDefSup] = useState(2);
  const [simOutcome, setSimOutcome] = useState<SimOutcome | null>(null);

  const filteredCards = useMemo(() => {
    if (cardFilter === 'All') return DRAGONS_GORGE_20_CARDS;
    return DRAGONS_GORGE_20_CARDS.filter((c) => c.category === cardFilter);
  }, [cardFilter]);

  const avgModifier = useMemo(() => {
    const sum = DRAGONS_GORGE_20_CARDS.reduce((acc, c) => acc + c.modifier, 0);
    return (sum / DRAGONS_GORGE_20_CARDS.length).toFixed(2);
  }, []);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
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

    const attackerTotal = attackerRoll + atk.basePower + atkCard.modifier + atkSup;
    const defenderTotal = defenderRoll + def.basePower + defCard.modifier + defSup;

    let winner: SimOutcome['winner'] = 'tie';
    let summary = `Tie (${attackerTotal} vs ${defenderTotal}) — Attacker is repelled back to origin.`;

    if (attackerRoll === 20 && defenderRoll !== 20) {
      winner = 'attacker';
      summary = `NAT 20 CRIT! ${atk.piece} captures ${def.piece} immediately!`;
    } else if (defenderRoll === 20 && attackerRoll !== 20) {
      winner = 'defender';
      summary = `DEFENDER NAT 20! ${def.piece} repels ${atk.piece} back to origin.`;
    } else if (attackerRoll === 1 && defenderRoll !== 1) {
      winner = 'defender';
      summary = `NAT 1 FUMBLE! ${atk.piece} is repelled back to origin.`;
    } else if (attackerTotal > defenderTotal) {
      winner = 'attacker';
      summary = `${atk.piece} wins (${attackerTotal} vs ${defenderTotal}) and captures ${def.piece}!`;
    } else if (defenderTotal > attackerTotal) {
      winner = 'defender';
      summary = `${def.piece} holds (${defenderTotal} vs ${attackerTotal})! ${atk.piece} retreats.`;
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
      {/* Studio Header */}
      <header className="studio-header">
        <div className="studio-header-inner">
          <a href="#top" className="studio-logo">
            <div className="studio-logo-mark">
              <Crown size={18} />
            </div>
            <div className="studio-logo-text">
              <span className="studio-logo-title">CROWN &amp; FORGE GAMES</span>
              <span className="studio-logo-sub">Pawns &amp; Paladins · Tabletop</span>
            </div>
          </a>

          <nav className="studio-nav" aria-label="Primary navigation">
            <a href="#products">Products</a>
            <a href="#how-to-play">How to Play</a>
            <a href="#theme-pack">20-Card Pack</a>
            <a href="#rulebook">Print &amp; Play</a>
            <a href="#retailers">Retail &amp; Press</a>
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

      {/* Hero */}
      <section id="top" className="studio-hero">
        <div className="studio-wrap studio-hero-grid">
          <div>
            <div className="studio-eyebrow">
              <Sparkles size={14} />
              Crown &amp; Forge Games · Upcoming Tabletop Release
            </div>
            <h1>Pawns &amp; Paladins: Tabletop Edition</h1>
            <p className="studio-hero-lead">
              Turn any 8×8 chessboard into a tactical D20 skirmish. Every capture triggers a fast,
              15-second duel resolved with themed card packs and a D20 roll—while our neoprene
              playmats and weighted miniature pieces remain 100% compatible with classic chess.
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
                You&apos;re on the launch list! We&apos;ll notify {email} before Kickstarter/retail
                launch.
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
              <a href="#products" className="studio-btn studio-btn-outline">
                <Package size={15} />
                Browse Product Line
              </a>
              <a href="#rulebook" className="studio-btn studio-btn-outline">
                <BookOpen size={15} />
                1-Page Print &amp; Play
              </a>
            </div>
          </div>

          <div className="studio-hero-media">
            <img
              src="/images/duel-kit.jpg"
              alt="Pawns and Paladins Tabletop Duel Kit beside a classic chessboard"
            />
            <div className="studio-hero-caption">
              <strong>$19.99 Duel Kit (CFG-PP-DK01):</strong> Everything needed to play on any
              chessboard you already own.
            </div>
          </div>
        </div>
      </section>

      {/* Product Lineup */}
      <section id="products" className="studio-section studio-no-print">
        <div className="studio-wrap">
          <div className="studio-section-head">
            <h2>2027 Product Lineup &amp; MSRP</h2>
            <p>
              Modular tabletop SKUs built to welcome chess players at $19.99 and expand into
              collectible playmats, D&amp;D-style weighted miniatures, and fixed biome card packs.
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

      {/* How to Play + Interactive Sandbox */}
      <section id="how-to-play" className="studio-section studio-section-alt studio-no-print">
        <div className="studio-wrap">
          <div className="studio-section-head">
            <h2>How a Capture Duel Works (15 Seconds)</h2>
            <p>
              All standard chess movement stays intact. When a piece attempts to capture, both
              players resolve a quick card-and-dice clash.
            </p>
          </div>

          <div className="studio-steps-grid">
            <div className="studio-step-card">
              <span className="studio-step-num">Step 1 · Chess Tactics</span>
              <h3>Declare Clash &amp; Support</h3>
              <p>
                Move onto an enemy square. Each friendly piece defending or threatening that square
                adds <strong>+2</strong> (up to <strong>+4</strong>), rewarding real chess
                positioning.
              </p>
            </div>
            <div className="studio-step-card">
              <span className="studio-step-num">Step 2 · Card Bluffing</span>
              <h3>Play 1 Duel Card</h3>
              <p>
                Both players secretly choose 1 card from their 3-card hand and flip simultaneously
                to apply Attack, Guard, Counter, or Biome effects.
              </p>
            </div>
            <div className="studio-step-card">
              <span className="studio-step-num">Step 3 · D20 Clash</span>
              <h3>Roll &amp; Resolve</h3>
              <p>
                Roll <code>D20 + Base Power + Card + Support</code>. Higher total wins: the
                attacker captures, or the defender repels the attacker back to its origin square.
              </p>
            </div>
          </div>

          <div className="studio-sim-card">
            <div className="studio-sim-controls">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                Try a Sample Tabletop Duel
              </h3>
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
                        D20 ({simOutcome.attackerRoll}) + Base (+
                        {PIECE_POWER_SPECS[attackerIdx].basePower}) + {simOutcome.attackerCard.name}{' '}
                        (+{simOutcome.attackerCard.modifier}) + Sup (+{atkSup})
                      </div>
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', color: '#d8ae58' }}>VS</div>
                    <div className="studio-sim-box">
                      <div style={{ fontSize: '0.72rem', color: '#b7c0cf' }}>
                        DEFENDER ({PIECE_POWER_SPECS[defenderIdx].piece})
                      </div>
                      <div className="studio-sim-score">{simOutcome.defenderTotal}</div>
                      <div style={{ fontSize: '0.74rem', color: '#cfd7e3', marginTop: 4 }}>
                        D20 ({simOutcome.defenderRoll}) + Base (+
                        {PIECE_POWER_SPECS[defenderIdx].basePower}) + {simOutcome.defenderCard.name}{' '}
                        (+{simOutcome.defenderCard.modifier}) + Sup (+{defSup})
                      </div>
                    </div>
                  </div>
                  <p style={{ textAlign: 'center', fontWeight: 600, fontSize: '0.9rem', color: '#f5e6c4' }}>
                    {simOutcome.summary}
                  </p>
                </>
              ) : (
                <p style={{ textAlign: 'center', padding: '24px 8px', color: '#cfd7e3', fontSize: '0.9rem' }}>
                  Click <strong>Draw Cards &amp; Roll D20s</strong> to preview a capture duel.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 20-Card Theme Pack */}
      <section id="theme-pack" className="studio-section studio-no-print">
        <div className="studio-wrap">
          <div className="studio-section-head">
            <h2>Biome Theme Pack: The Dragon’s Gorge (20 Cards)</h2>
            <p>
              Fixed $9.99 expansion pack with a +{avgModifier} mean modifier. Every card is tuned
              so chess support (+2/+4) stays meaningful while D20 crits create memorable upsets.
            </p>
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
            {filteredCards.map((card) => (
              <article key={card.id} className="studio-duel-card">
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
            ))}
          </div>
        </div>
      </section>

      {/* 1-Page Printable Rulebook */}
      <section id="rulebook" className="studio-section studio-section-alt">
        <div className="studio-wrap">
          <div className="studio-section-head studio-no-print">
            <h2>1-Page Printable Rulebook &amp; Playtest Kit</h2>
            <p>
              Print this single sheet and test the game tonight with any chessboard, two D20s, and a
              standard 52-card playing deck.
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
                    <strong>Movement:</strong> Standard FIDE chess movement. Non-capturing moves
                    resolve immediately.
                  </li>
                  <li>
                    <strong>Refill:</strong> Draw back up to 3 cards at the end of your turn if you
                    played a card.
                  </li>
                  <li>
                    <strong>Victory:</strong> Win by <strong>Regicide</strong> (winning a Capture
                    Duel against the enemy King) or standard <strong>Checkmate</strong>.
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
                    <strong>Play 1 Card:</strong> Both players secretly choose 1 card (or pass) and
                    flip simultaneously.
                  </li>
                  <li>
                    <strong>Roll D20:</strong> Total = <code>D20 + Base + Card + Support</code>.
                    Attacker wins to capture; Defender wins/ties to repel. Nat 20 = auto-win; Nat 1
                    = auto-repel.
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

      {/* Retail & Press */}
      <section id="retailers" className="studio-section studio-no-print">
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
              <a href="mailto:wholesale@crownandforge.example" className="studio-btn studio-btn-outline">
                <Mail size={14} />
                Request Retailer Sell Sheet
              </a>
            </div>

            <div className="studio-press-card">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Shield size={18} color="#192130" />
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
              <a href="mailto:press@crownandforge.example" className="studio-btn studio-btn-outline">
                <Swords size={14} />
                Request Media Kit
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Footer */}
      <footer className="studio-footer">
        <div className="studio-wrap studio-footer-inner">
          <div>
            <strong>Crown &amp; Forge Games</strong> · Pawns &amp; Paladins: Tabletop Edition
            (Concept Storefront)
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
