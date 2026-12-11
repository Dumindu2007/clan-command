import React, { useState } from 'react';

const PASSKEY = 'Dumindu@1234';

const CLAN_INFO = {
  name: 'DRAGONS',
  tag: '#2CY2CUPY0',
  level: 4,
  leader: 'MAHEESHA',
  leaderTag: '#GVJ2YLUU2',
  cwlLeague: 'Gold League II',
  warWinStreak: 5,
};

const INITIAL_DAILY_WARS = [
  { id: 1, opponent: 'SHADOW KNIGHTS', tag: '#9LQ88P2R', starsFor: 42, starsAgainst: 36, destruction: '94.6%', result: 'WIN', date: '2026-12-10' },
  { id: 2, opponent: 'TITAN SLAYERS', tag: '#2Y90VCLL', starsFor: 39, starsAgainst: 41, destruction: '89.2%', result: 'LOSS', date: '2026-12-07' },
  { id: 3, opponent: 'ROYAL PHOENIX', tag: '#8P22J9KQ', starsFor: 44, starsAgainst: 31, destruction: '98.0%', result: 'WIN', date: '2026-12-04' },
];

const INITIAL_CWL_WARS = [
  { round: 'Day 1', opponent: 'DARK EMPIRE', starsFor: 38, starsAgainst: 33, result: 'WIN' },
  { round: 'Day 2', opponent: 'VALKYRIE FORCE', starsFor: 41, starsAgainst: 39, result: 'WIN' },
  { round: 'Day 3', opponent: 'INFERNO CLAN', starsFor: 35, starsAgainst: 37, result: 'LOSS' },
  { round: 'Day 4', opponent: 'ELITE RAIDERS', starsFor: 42, starsAgainst: 29, result: 'WIN' },
];

const INITIAL_RANKINGS = [
  { rank: 1, name: 'MAHEESHA', tag: '#GVJ2YLUU2', role: 'Leader', th: 15, cwlStars: 12, warStars: 18, destruction: '99.2%' },
  { rank: 2, name: 'DUMINDU', tag: '#P902LK88', role: 'Co-Leader', th: 14, cwlStars: 11, warStars: 16, destruction: '95.8%' },
  { rank: 3, name: 'KAVINDU', tag: '#L882QW10', role: 'Co-Leader', th: 14, cwlStars: 10, warStars: 15, destruction: '92.4%' },
  { rank: 4, name: 'SHANAKA', tag: '#Y771MN43', role: 'Elder', th: 13, cwlStars: 9, warStars: 14, destruction: '88.7%' },
  { rank: 5, name: 'NIMAL', tag: '#Q554TR21', role: 'Member', th: 13, cwlStars: 8, warStars: 12, destruction: '85.0%' },
];

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('live');
  const [liveOurStars, setLiveOurStars] = useState(37);
  const [liveEnemyStars, setLiveEnemyStars] = useState(32);
  const [liveAttacksUsed, setLiveAttacksUsed] = useState(24);
  const [dailyWars, setDailyWars] = useState(INITIAL_DAILY_WARS);
  const [newOpponent, setNewOpponent] = useState('');
  const [newOurStars, setNewOurStars] = useState('');
  const [newEnemyStars, setNewEnemyStars] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (passInput === PASSKEY) {
      setUnlocked(true);
      setAuthError('');
    } else {
      setAuthError('Invalid Command Passkey. Access Denied.');
    }
  };

  const handleAddWar = (e) => {
    e.preventDefault();
    if (!newOpponent.trim() || newOurStars === '' || newEnemyStars === '') return;
    const our = Number(newOurStars);
    const enemy = Number(newEnemyStars);
    const entry = {
      id: Date.now(),
      opponent: newOpponent.toUpperCase(),
      tag: '#NEWWAR',
      starsFor: our,
      starsAgainst: enemy,
      destruction: our >= enemy ? '95.0%' : '84.5%',
      result: our > enemy ? 'WIN' : our < enemy ? 'LOSS' : 'DRAW',
      date: new Date().toISOString().slice(0, 10),
    };
    setDailyWars([entry, ...dailyWars]);
    setNewOpponent('');
    setNewOurStars('');
    setNewEnemyStars('');
  };

  if (!unlocked) {
    return (
      <div style={styles.loginPage}>
        <div style={styles.fireGlow} />
        <div style={styles.loginCard}>
          <div style={styles.badge}>LVL {CLAN_INFO.level} • {CLAN_INFO.tag}</div>
          <h1 style={styles.clanTitle}>{CLAN_INFO.name}</h1>
          <p style={styles.subtitle}>CLAN COMMAND v1.0 • LEADER: {CLAN_INFO.leader} ({CLAN_INFO.leaderTag})</p>
          <form onSubmit={handleLogin} style={styles.form}>
            <input
              type="password"
              placeholder="Enter Command Passkey..."
              value={passInput}
              onChange={(e) => setPassInput(e.target.value)}
              style={styles.input}
            />
            {authError && <div style={styles.errorText}>{authError}</div>}
            <button type="submit" style={styles.primaryBtn}>IGNITE COMMAND CENTER</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.appShell}>
      <header style={styles.header}>
        <div>
          <span style={styles.headerTag}>LVL {CLAN_INFO.level} • {CLAN_INFO.tag}</span>
          <h1 style={styles.headerTitle}>{CLAN_INFO.name} — CLAN COMMAND</h1>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.leaderChip}>👑 {CLAN_INFO.leader} ({CLAN_INFO.leaderTag})</span>
          <button onClick={() => setUnlocked(false)} style={styles.logoutBtn}>Lock</button>
        </div>
      </header>

      <nav style={styles.navBar}>
        {[
          { id: 'live', label: '🔥 Live War' },
          { id: 'daily', label: '⚔️ Daily War History' },
          { id: 'cwl', label: '🏆 CWL Hub' },
          { id: 'rankings', label: '📊 Player Rankings' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={activeTab === tab.id ? styles.navBtnActive : styles.navBtn}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <main style={styles.main}>
        {activeTab === 'live' && (
          <section style={styles.card}>
            <h2 style={styles.sectionTitle}>🔥 Active Clan War — Live Tracker</h2>
            <div style={styles.scoreboard}>
              <div style={styles.teamBox}>
                <div style={styles.teamName}>{CLAN_INFO.name}</div>
                <div style={styles.bigScore}>⭐ {liveOurStars}</div>
                <div style={styles.btnRow}>
                  <button onClick={() => setLiveOurStars((s) => Math.min(45, s + 1))} style={styles.smallBtn}>+1 ⭐</button>
                  <button onClick={() => setLiveOurStars((s) => Math.max(0, s - 1))} style={styles.smallBtn}>-1</button>
                </div>
              </div>
              <div style={styles.vsText}>VS</div>
              <div style={styles.teamBox}>
                <div style={styles.teamName}>CRIMSON VANGUARD</div>
                <div style={styles.bigScore}>⭐ {liveEnemyStars}</div>
                <div style={styles.btnRow}>
                  <button onClick={() => setLiveEnemyStars((s) => Math.min(45, s + 1))} style={styles.smallBtn}>+1 ⭐</button>
                  <button onClick={() => setLiveEnemyStars((s) => Math.max(0, s - 1))} style={styles.smallBtn}>-1</button>
                </div>
              </div>
            </div>
            <div style={styles.metaBar}>
              <span>Attacks Used: <strong>{liveAttacksUsed} / 30</strong></span>
              <button onClick={() => setLiveAttacksUsed((a) => (a < 30 ? a + 1 : 0))} style={styles.smallBtn}>Log Attack (+1)</button>
              <span>Win Streak: <strong>🔥 {CLAN_INFO.warWinStreak}</strong></span>
            </div>
          </section>
        )}

        {activeTab === 'daily' && (
          <section style={styles.card}>
            <h2 style={styles.sectionTitle}>⚔️ Daily War History</h2>
            <form onSubmit={handleAddWar} style={styles.addWarForm}>
              <input
                placeholder="Opponent Clan Name"
                value={newOpponent}
                onChange={(e) => setNewOpponent(e.target.value)}
                style={styles.inputSmall}
              />
              <input
                type="number"
                placeholder="Our ⭐"
                value={newOurStars}
                onChange={(e) => setNewOurStars(e.target.value)}
                style={styles.inputTiny}
              />
              <input
                type="number"
                placeholder="Enemy ⭐"
                value={newEnemyStars}
                onChange={(e) => setNewEnemyStars(e.target.value)}
                style={styles.inputTiny}
              />
              <button type="submit" style={styles.primaryBtnSmall}>+ Log War</button>
            </form>
            <div style={styles.list}>
              {dailyWars.map((war) => (
                <div key={war.id} style={styles.listRow}>
                  <div>
                    <strong>{war.opponent}</strong> <span style={styles.muted}>{war.tag} • {war.date}</span>
                  </div>
                  <div style={styles.rowRight}>
                    <span>⭐ {war.starsFor} - {war.starsAgainst} ({war.destruction})</span>
                    <span style={war.result === 'WIN' ? styles.winBadge : styles.lossBadge}>{war.result}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'cwl' && (
          <section style={styles.card}>
            <div style={styles.cwlHeader}>
              <h2 style={styles.sectionTitle}>🏆 Clan War Leagues (CWL Hub)</h2>
              <span style={styles.leagueBadge}>{CLAN_INFO.cwlLeague}</span>
            </div>
            <div style={styles.list}>
              {INITIAL_CWL_WARS.map((cwl, i) => (
                <div key={i} style={styles.listRow}>
                  <div><strong>{cwl.round}</strong> — vs {cwl.opponent}</div>
                  <div style={styles.rowRight}>
                    <span>⭐ {cwl.starsFor} - {cwl.starsAgainst}</span>
                    <span style={cwl.result === 'WIN' ? styles.winBadge : styles.lossBadge}>{cwl.result}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'rankings' && (
          <section style={styles.card}>
            <h2 style={styles.sectionTitle}>📊 Clan Member Performance Rankings</h2>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>#</th>
                  <th style={styles.th}>Player</th>
                  <th style={styles.th}>Role</th>
                  <th style={styles.th}>TH</th>
                  <th style={styles.th}>CWL ⭐</th>
                  <th style={styles.th}>War ⭐</th>
                  <th style={styles.th}>Avg Dest.</th>
                </tr>
              </thead>
              <tbody>
                {INITIAL_RANKINGS.map((p) => (
                  <tr key={p.tag} style={styles.tr}>
                    <td style={styles.td}><strong>#{p.rank}</strong></td>
                    <td style={styles.td}><strong>{p.name}</strong> <span style={styles.muted}>{p.tag}</span></td>
                    <td style={styles.td}>{p.role}</td>
                    <td style={styles.td}>TH{p.th}</td>
                    <td style={styles.td}>⭐ {p.cwlStars}</td>
                    <td style={styles.td}>⭐ {p.warStars}</td>
                    <td style={styles.td}>{p.destruction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
      </main>
    </div>
  );
}

const styles = {
  loginPage: {
    minHeight: '100vh',
    background: 'radial-gradient(circle at center, #2b0f08 0%, #090b10 75%)',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    position: 'relative',
    overflow: 'hidden',
    padding: 20,
  },
  fireGlow: {
    position: 'absolute',
    width: 340,
    height: 340,
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,94,0,0.35), transparent 70%)',
    filter: 'blur(30px)',
    pointerEvents: 'none',
  },
  loginCard: {
    position: 'relative',
    background: 'rgba(20, 24, 34, 0.85)',
    backdropFilter: 'blur(16px)',
    border: '1px solid rgba(255, 120, 40, 0.35)',
    borderRadius: 20,
    padding: '36px 28px',
    maxWidth: 400,
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 20px 50px rgba(0,0,0,0.65)',
  },
  badge: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: 999,
    background: 'rgba(255, 115, 0, 0.2)',
    border: '1px solid rgba(255, 140, 40, 0.5)',
    color: '#ff9d4d',
    fontSize: 12,
    fontWeight: 700,
    marginBottom: 12,
  },
  clanTitle: { margin: '0 0 6px', fontSize: 32, letterSpacing: 2, color: '#fff' },
  subtitle: { margin: '0 0 24px', fontSize: 12, color: '#a0aec0' },
  form: { display: 'flex', flexDirection: 'column', gap: 12 },
  input: {
    padding: '12px 14px',
    borderRadius: 10,
    border: '1px solid rgba(255,255,255,0.18)',
    background: 'rgba(10, 13, 20, 0.8)',
    color: '#fff',
    fontSize: 15,
    outline: 'none',
  },
  primaryBtn: {
    padding: '12px 16px',
    borderRadius: 10,
    border: 'none',
    background: 'linear-gradient(135deg, #ff6a00, #ee0979)',
    color: '#fff',
    fontWeight: 700,
    fontSize: 14,
    cursor: 'pointer',
    letterSpacing: 1,
  },
  errorText: { color: '#ff6b6b', fontSize: 13 },
  appShell: {
    minHeight: '100vh',
    background: '#0b0e14',
    color: '#f1f5f9',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    padding: '20px',
  },
  header: {
    maxWidth: 960,
    margin: '0 auto 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: '16px 20px',
  },
  headerTag: { fontSize: 12, color: '#ff9d4d', fontWeight: 700 },
  headerTitle: { margin: '4px 0 0', fontSize: 22 },
  headerRight: { display: 'flex', alignItems: 'center', gap: 10 },
  leaderChip: {
    background: 'rgba(255, 193, 7, 0.15)',
    border: '1px solid rgba(255, 193, 7, 0.4)',
    color: '#ffd54f',
    padding: '6px 12px',
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600,
  },
  logoutBtn: {
    background: 'rgba(255,255,255,0.1)',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    padding: '6px 12px',
    cursor: 'pointer',
  },
  navBar: {
    maxWidth: 960,
    margin: '0 auto 20px',
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
  },
  navBtn: {
    padding: '10px 16px',
    borderRadius: 10,
    border: '1px solid rgba(255,255,255,0.12)',
    background: 'rgba(255,255,255,0.04)',
    color: '#cbd5e1',
    cursor: 'pointer',
    fontWeight: 600,
  },
  navBtnActive: {
    padding: '10px 16px',
    borderRadius: 10,
    border: '1px solid #ff7b29',
    background: 'linear-gradient(135deg, rgba(255,106,0,0.3), rgba(238,9,121,0.25))',
    color: '#fff',
    cursor: 'pointer',
    fontWeight: 700,
  },
  main: { maxWidth: 960, margin: '0 auto' },
  card: {
    background: 'rgba(20, 25, 36, 0.9)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 16,
    padding: 20,
  },
  sectionTitle: { margin: '0 0 16px', fontSize: 18 },
  scoreboard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    gap: 16,
    flexWrap: 'wrap',
    padding: '16px 0',
  },
  teamBox: {
    background: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    padding: 20,
    minWidth: 200,
    textAlign: 'center',
  },
  teamName: { fontSize: 14, fontWeight: 700, color: '#94a3b8' },
  bigScore: { fontSize: 36, fontWeight: 800, margin: '10px 0' },
  vsText: { fontSize: 20, fontWeight: 800, color: '#ff7b29' },
  btnRow: { display: 'flex', justifyContent: 'center', gap: 8 },
  smallBtn: {
    padding: '6px 12px',
    borderRadius: 8,
    border: '1px solid rgba(255,255,255,0.2)',
    background: 'rgba(255,255,255,0.08)',
    color: '#fff',
    cursor: 'pointer',
  },
  metaBar: {
    marginTop: 16,
    paddingTop: 14,
    borderTop: '1px solid rgba(255,255,255,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  addWarForm: { display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 },
  inputSmall: {
    flex: 1,
    minWidth: 160,
    padding: '8px 12px',
    borderRadius: 8,
    border: '1px solid rgba(255,255,255,0.15)',
    background: '#0f131c',
    color: '#fff',
  },
  inputTiny: {
    width: 85,
    padding: '8px 10px',
    borderRadius: 8,
    border: '1px solid rgba(255,255,255,0.15)',
    background: '#0f131c',
    color: '#fff',
  },
  primaryBtnSmall: {
    padding: '8px 14px',
    borderRadius: 8,
    border: 'none',
    background: '#ff6a00',
    color: '#fff',
    fontWeight: 700,
    cursor: 'pointer',
  },
  list: { display: 'flex', flexDirection: 'column', gap: 10 },
  listRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    padding: '12px 14px',
    borderRadius: 10,
    background: 'rgba(255,255,255,0.04)',
  },
  rowRight: { display: 'flex', alignItems: 'center', gap: 10 },
  muted: { color: '#94a3b8', fontSize: 12 },
  winBadge: {
    background: 'rgba(34, 197, 94, 0.2)',
    color: '#4ade80',
    padding: '3px 10px',
    borderRadius: 6,
    fontSize: 12,
    fontWeight: 700,
  },
  lossBadge: {
    background: 'rgba(239, 68, 68, 0.2)',
    color: '#f87171',
    padding: '3px 10px',
    borderRadius: 6,
    fontSize: 12,
    fontWeight: 700,
  },
  cwlHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  leagueBadge: {
    background: 'rgba(234, 179, 8, 0.2)',
    color: '#facc15',
    padding: '5px 12px',
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 700,
  },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  th: { padding: '10px 8px', borderBottom: '1px solid rgba(255,255,255,0.15)', color: '#94a3b8', fontSize: 13 },
  tr: { borderBottom: '1px solid rgba(255,255,255,0.06)' },
  td: { padding: '10px 8px', fontSize: 14 },
};
