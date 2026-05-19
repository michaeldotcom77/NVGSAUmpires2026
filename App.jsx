import { useState, useEffect } from "react";
import { createClient } from "@supabase/supabase-js";

// ── Supabase ────────────────────────────────────────────────────────────────
// Replace these with your own project values from supabase.com
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || "https://YOUR_PROJECT.supabase.co";
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "YOUR_ANON_KEY";
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ── Constants ────────────────────────────────────────────────────────────────
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || "softball2024";

const UMPIRES = [
  "Caitlyn","Colleen","Ella","Karis","Marianna",
  "Sofia","Claire","Kathryn","Isabelle","Kayleigh","Eve",
];

const INITIAL_GAMES = [
  // ── March 27 ──
  { id: 1,  date: "2026-03-27", time: "6:00 PM",  field: "WP#7",   location: "Wakefield Park",                    home: "Trojan (Pink)",       away: "Burbick (Atomic Blue)" },
  // ── March 28 ──
  { id: 2,  date: "2026-03-28", time: "11:00 AM", field: "WFES#1", location: "Wakefield Forest Elementary",       home: "Ray (Green)",         away: "Sinclair (Royal Blue)" },
  { id: 3,  date: "2026-03-28", time: "11:00 AM", field: "WW#2",   location: "Wilton Woods",                      home: "Hoffman (Red)",       away: "Gould (Orange)" },
  { id: 4,  date: "2026-03-28", time: "1:00 PM",  field: "WW#2",   location: "Wilton Woods",                      home: "McChesney",           away: "Burbick (Atomic Blue)" },
  // ── April 11 ──
  { id: 5,  date: "2026-04-11", time: "9:00 AM",  field: "WFES#1", location: "Wakefield Forest Elementary",       home: "Trojan (Pink)",       away: "McChesney" },
  { id: 6,  date: "2026-04-11", time: "1:30 PM",  field: "WW#2",   location: "Wilton Woods",                      home: "Hoffman (Red)",       away: "Burbick (Atomic Blue)" },
  { id: 7,  date: "2026-04-11", time: "1:00 PM",  field: "WFES#1", location: "Wakefield Forest Elementary",       home: "Gould (Orange)",      away: "Sinclair (Royal Blue)" },
  { id: 8,  date: "2026-04-11", time: "3:00 PM",  field: "WFES#1", location: "Wakefield Forest Elementary",       home: "Gould (Orange)",      away: "Ray (Green)" },
  // ── April 18 ──
  { id: 9,  date: "2026-04-18", time: "9:30 AM",  field: "WP#8",   location: "Wakefield Park",                    home: "Ray (Green)",         away: "Trojan (Pink)" },
  { id: 10, date: "2026-04-18", time: "11:30 AM", field: "WP#8",   location: "Wakefield Park",                    home: "Gould (Orange)",      away: "McChesney" },
  { id: 11, date: "2026-04-18", time: "1:30 PM",  field: "WP#8",   location: "Wakefield Park",                    home: "Sinclair (Royal Blue)", away: "Burbick (Atomic Blue)" },
  { id: 12, date: "2026-04-18", time: "3:30 PM",  field: "WP#8",   location: "Wakefield Park",                    home: "Sinclair (Royal Blue)", away: "Hoffman (Red)" },
  // ── April 25 ──
  { id: 13, date: "2026-04-25", time: "9:00 AM",  field: "WFES#1", location: "Wakefield Forest Elementary",       home: "Sinclair (Royal Blue)", away: "Gould (Orange)" },
  { id: 14, date: "2026-04-25", time: "9:00 AM",  field: "WW#2",   location: "Wilton Woods",                      home: "McChesney",           away: "Trojan (Pink)" },
  { id: 15, date: "2026-04-25", time: "11:00 AM", field: "WW#2",   location: "Wilton Woods",                      home: "Burbick (Atomic Blue)", away: "Ray (Green)" },
  { id: 16, date: "2026-04-25", time: "1:00 PM",  field: "WW#2",   location: "Wilton Woods",                      home: "Burbick (Atomic Blue)", away: "Hoffman (Red)" },
  // ── May 2 ──
  { id: 17, date: "2026-05-02", time: "9:00 AM",  field: "WFES#1", location: "Wakefield Forest Elementary",       home: "Sinclair (Royal Blue)", away: "Trojan (Pink)" },
  { id: 18, date: "2026-05-02", time: "9:00 AM",  field: "WW#2",   location: "Wilton Woods",                      home: "Burbick (Atomic Blue)", away: "Gould (Orange)" },
  { id: 19, date: "2026-05-02", time: "11:00 AM", field: "WW#2",   location: "Wilton Woods",                      home: "McChesney",           away: "Ray (Green)" },
  // ── May 4 ──
  { id: 20, date: "2026-05-04", time: "6:00 PM",  field: "WW#2",   location: "Wilton Woods",                      home: "McChesney",           away: "Hoffman (Red)" },
  // ── May 9 ──
  { id: 21, date: "2026-05-09", time: "9:00 AM",  field: "WP#8",   location: "Wakefield Park",                    home: "Ray (Green)",         away: "Sinclair (Royal Blue)" },
  { id: 22, date: "2026-05-09", time: "11:00 AM", field: "WP#8",   location: "Wakefield Park",                    home: "Ray (Green)",         away: "McChesney" },
  { id: 23, date: "2026-05-09", time: "1:00 PM",  field: "WP#8",   location: "Wakefield Park",                    home: "Gould (Orange)",      away: "Burbick (Atomic Blue)" },
  { id: 24, date: "2026-05-09", time: "3:00 PM",  field: "WP#8",   location: "Wakefield Park",                    home: "Trojan (Pink)",       away: "Hoffman (Red)" },
  // ── May 14 ──
  { id: 25, date: "2026-05-14", time: "6:00 PM",  field: "WP#7",   location: "Wakefield Park",                    home: "Sinclair (Royal Blue)", away: "McChesney" },
  // ── May 16 ──
  { id: 26, date: "2026-05-16", time: "9:00 AM",  field: "WW#2",   location: "Wilton Woods",                      home: "Hoffman (Red)",       away: "Ray (Green)" },
  { id: 27, date: "2026-05-16", time: "11:00 AM", field: "WW#2",   location: "Wilton Woods",                      home: "Hoffman (Red)",       away: "Trojan (Pink)" },
  { id: 28, date: "2026-05-16", time: "1:00 PM",  field: "WW#2",   location: "Wilton Woods",                      home: "Burbick (Atomic Blue)", away: "Sinclair (Royal Blue)" },
  { id: 29, date: "2026-05-16", time: "3:00 PM",  field: "WW#2",   location: "Wilton Woods",                      home: "McChesney",           away: "Gould (Orange)" },
  // ── May 21 ──
  { id: 30, date: "2026-05-21", time: "6:00 PM",  field: "WP#7",   location: "Wakefield Park",                    home: "Gould (Orange)",      away: "Trojan (Pink)" },
  // ── May 28 ──
  { id: 31, date: "2026-05-28", time: "6:00 PM",  field: "WP#7",   location: "Wakefield Park",                    home: "Ray (Green)",         away: "Hoffman (Red)" },
  // ── May 30 ──
  { id: 32, date: "2026-05-30", time: "9:00 AM",  field: "WW#2",   location: "Wilton Woods",                      home: "Burbick (Atomic Blue)", away: "McChesney" },
  { id: 33, date: "2026-05-30", time: "9:00 AM",  field: "WFES#1", location: "Wakefield Forest Elementary",       home: "Trojan (Pink)",       away: "Ray (Green)" },
  { id: 34, date: "2026-05-30", time: "11:00 AM", field: "WW#2",   location: "Wilton Woods",                      home: "Hoffman (Red)",       away: "Gould (Orange)" },
  { id: 35, date: "2026-05-30", time: "11:00 AM", field: "WFES#1", location: "Wakefield Forest Elementary",       home: "Trojan (Pink)",       away: "Sinclair (Royal Blue)" },
  // ── June 13 — All-Star Game ──
  { id: 36, date: "2026-06-13", time: "4:00 PM",  field: "WFES#1", location: "Wakefield Forest Elementary",       home: "⭐ All-Star Game",    away: "" },
];

const STATUS_COLORS = {
  Unassigned:  { bg: "#1e293b", text: "#64748b", border: "#334155" },
  Pending:     { bg: "#1c1917", text: "#f59e0b", border: "#92400e" },
  Accepted:    { bg: "#052e16", text: "#4ade80", border: "#166534" },
  Canceled:    { bg: "#1a0a0a", text: "#94a3b8", border: "#7f1d1d" },
  "Rained Out":{ bg: "#0a1929", text: "#94a3b8", border: "#1e40af" },
};

const GAME_STATES = ["Active", "Canceled", "Rained Out"];

function mergeGame(game, override) {
  if (!override) return {
    ...game,
    gameStatus: "Active",
    note: "",
    isOverridden: false,
    origDate: game.date,
    origTime: game.time,
  };
  const overridden =
    override.status ||
    override.date !== game.date ||
    override.time !== game.time ||
    override.field !== game.field ||
    override.location !== game.location ||
    override.home !== game.home ||
    override.away !== game.away ||
    (override.note && override.note.length);
  return {
    ...game,
    date:     override.date     || game.date,
    time:     override.time     || game.time,
    field:    override.field    || game.field,
    location: override.location || game.location,
    home:     override.home     || game.home,
    away:     override.away     || game.away,
    gameStatus: override.status || "Active",
    note: override.note || "",
    isOverridden: !!overridden,
    origDate: game.date,
    origTime: game.time,
  };
}

// ── Helper ───────────────────────────────────────────────────────────────────
function formatDate(d) {
  const [y,m,day] = d.split("-");
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${months[+m-1]} ${+day}`;
}

// ════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [user, setUser] = useState(null); // { role: "admin"|"umpire", name?: string }
  const [assignments, setAssignments] = useState({}); // { gameId: { umpire, status } }
  const [overrides, setOverrides] = useState({});     // { gameId: overrideRow }
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("schedule");       // "schedule" | "mine"
  const [editingGameId, setEditingGameId] = useState(null);

  // ── Load assignments + overrides + subscribe ───────────────────────────
  useEffect(() => {
    loadAll();
    const ch1 = supabase
      .channel("assignments")
      .on("postgres_changes", { event: "*", schema: "public", table: "assignments" }, loadAssignments)
      .subscribe();
    const ch2 = supabase
      .channel("game_overrides")
      .on("postgres_changes", { event: "*", schema: "public", table: "game_overrides" }, loadOverrides)
      .subscribe();
    return () => { supabase.removeChannel(ch1); supabase.removeChannel(ch2); };
  }, []);

  async function loadAll() {
    setLoading(true);
    await Promise.all([loadAssignments(), loadOverrides()]);
    setLoading(false);
  }

  async function loadAssignments() {
    const { data, error } = await supabase.from("assignments").select("*");
    if (!error && data) {
      const map = {};
      data.forEach(row => { map[row.game_id] = { umpire: row.umpire, status: row.status }; });
      setAssignments(map);
    }
  }

  async function loadOverrides() {
    const { data, error } = await supabase.from("game_overrides").select("*");
    if (!error && data) {
      const map = {};
      data.forEach(row => { map[row.game_id] = row; });
      setOverrides(map);
    }
    // If the table doesn't exist yet, fail silently — admin will see no overrides
  }

  async function saveOverride(gameId, patch) {
    // patch: { status, date, time, field, location, home, away, note }
    // status === "Active" stored as null
    const row = {
      game_id: gameId,
      status:   patch.status === "Active" ? null : patch.status,
      date:     patch.date     || null,
      time:     patch.time     || null,
      field:    patch.field    || null,
      location: patch.location || null,
      home:     patch.home     || null,
      away:     patch.away     || null,
      note:     patch.note     || null,
      updated_at: new Date().toISOString(),
    };
    const { error } = await supabase.from("game_overrides").upsert(row, { onConflict: "game_id" });
    if (!error) setOverrides(prev => ({ ...prev, [gameId]: row }));
  }

  async function clearOverride(gameId) {
    const { error } = await supabase.from("game_overrides").delete().eq("game_id", gameId);
    if (!error) setOverrides(prev => { const next = { ...prev }; delete next[gameId]; return next; });
  }

  async function assignUmpire(gameId, umpireName) {
    if (!umpireName) {
      // Remove assignment
      await supabase.from("assignments").delete().eq("game_id", gameId);
      setAssignments(prev => { const next = { ...prev }; delete next[gameId]; return next; });
      return;
    }
    const { error } = await supabase.from("assignments").upsert(
      { game_id: gameId, umpire: umpireName, status: "Pending" },
      { onConflict: "game_id" }
    );
    if (!error) {
      setAssignments(prev => ({ ...prev, [gameId]: { umpire: umpireName, status: "Pending" } }));
    }
  }

  async function acceptGame(gameId) {
    const { error } = await supabase.from("assignments")
      .update({ status: "Accepted" })
      .eq("game_id", gameId);
    if (!error) {
      setAssignments(prev => ({ ...prev, [gameId]: { ...prev[gameId], status: "Accepted" } }));
    }
  }

  if (!user) return <LoginScreen onLogin={setUser} />;

  const editingGame = editingGameId != null
    ? INITIAL_GAMES.find(g => g.id === editingGameId)
    : null;

  return (
    <div style={styles.shell}>
      <Header user={user} onLogout={() => setUser(null)} view={view} setView={setView} />
      <main style={styles.main}>
        {loading ? (
          <div style={styles.loader}>Loading schedule…</div>
        ) : view === "mine" && user.role === "umpire" ? (
          <MyGames
            user={user}
            assignments={assignments}
            overrides={overrides}
            onAccept={acceptGame}
          />
        ) : (
          <Schedule
            user={user}
            assignments={assignments}
            overrides={overrides}
            onAssign={assignUmpire}
            onAccept={acceptGame}
            onEdit={(id) => setEditingGameId(id)}
          />
        )}
      </main>
      {editingGame && (
        <EditGameModal
          game={editingGame}
          override={overrides[editingGame.id]}
          onSave={async (patch) => { await saveOverride(editingGame.id, patch); setEditingGameId(null); }}
          onReset={async () => { await clearOverride(editingGame.id); setEditingGameId(null); }}
          onClose={() => setEditingGameId(null)}
        />
      )}
    </div>
  );
}

// ── Login ────────────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [mode, setMode] = useState(null); // null | "umpire" | "admin"
  const [selected, setSelected] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  function handleUmpire() {
    if (!selected) { setErr("Please select your name."); return; }
    onLogin({ role: "umpire", name: selected });
  }
  function handleAdmin() {
    if (pw === ADMIN_PASSWORD) onLogin({ role: "admin", name: "Admin" });
    else setErr("Incorrect password.");
  }

  return (
    <div style={styles.loginBg}>
      <div style={styles.loginCard}>
        <div style={styles.loginIcon}>⚾</div>
        <h1 style={styles.loginTitle}>10U Softball</h1>
        <p style={styles.loginSub}>Umpire Scheduler</p>

        {!mode && (
          <div style={styles.loginButtons}>
            <button style={styles.btnPrimary} onClick={() => setMode("umpire")}>I'm an Umpire</button>
            <button style={styles.btnSecondary} onClick={() => setMode("admin")}>Admin Login</button>
          </div>
        )}

        {mode === "umpire" && (
          <div style={styles.loginForm}>
            <p style={styles.loginLabel}>Select your name:</p>
            <select style={styles.select} value={selected} onChange={e => { setSelected(e.target.value); setErr(""); }}>
              <option value="">-- Choose Umpire --</option>
              {UMPIRES.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
            {err && <p style={styles.errText}>{err}</p>}
            <div style={styles.loginButtons}>
              <button style={styles.btnPrimary} onClick={handleUmpire}>Enter</button>
              <button style={styles.btnGhost} onClick={() => { setMode(null); setErr(""); }}>Back</button>
            </div>
          </div>
        )}

        {mode === "admin" && (
          <div style={styles.loginForm}>
            <p style={styles.loginLabel}>Admin Password:</p>
            <input
              type="password"
              style={styles.input}
              value={pw}
              onChange={e => { setPw(e.target.value); setErr(""); }}
              onKeyDown={e => e.key === "Enter" && handleAdmin()}
              placeholder="Enter password"
              autoFocus
            />
            {err && <p style={styles.errText}>{err}</p>}
            <div style={styles.loginButtons}>
              <button style={styles.btnPrimary} onClick={handleAdmin}>Login</button>
              <button style={styles.btnGhost} onClick={() => { setMode(null); setErr(""); setPw(""); }}>Back</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Header ───────────────────────────────────────────────────────────────────
function Header({ user, onLogout, view, setView }) {
  return (
    <header style={styles.header}>
      <div style={styles.headerLeft}>
        <span style={styles.headerIcon}>⚾</span>
        <div>
          <div style={styles.headerTitle}>10U Softball Scheduler</div>
          <div style={styles.headerUser}>
            {user.role === "admin" ? "👑 Admin" : `🧢 ${user.name}`}
          </div>
        </div>
      </div>
      <div style={styles.headerRight}>
        {user.role === "umpire" && (
          <>
            <button
              style={view === "schedule" ? styles.navBtnActive : styles.navBtn}
              onClick={() => setView("schedule")}
            >Full Schedule</button>
            <button
              style={view === "mine" ? styles.navBtnActive : styles.navBtn}
              onClick={() => setView("mine")}
            >My Games</button>
          </>
        )}
        <button style={styles.btnLogout} onClick={onLogout}>Logout</button>
      </div>
    </header>
  );
}

// ── Schedule ─────────────────────────────────────────────────────────────────
function Schedule({ user, assignments, overrides, onAssign, onAccept, onEdit }) {
  // Merge overrides into games, then group by *effective* date
  const merged = INITIAL_GAMES.map(g => mergeGame(g, overrides[g.id]));
  const byDate = {};
  merged.forEach(g => {
    if (!byDate[g.date]) byDate[g.date] = [];
    byDate[g.date].push(g);
  });
  const sortedDates = Object.keys(byDate).sort();
  sortedDates.forEach(d => byDate[d].sort((a, b) => a.time.localeCompare(b.time)));

  return (
    <div style={styles.scheduleWrap}>
      <h2 style={styles.sectionTitle}>
        {user.role === "admin" ? "Manage Schedule" : "Full Schedule"}
      </h2>
      {sortedDates.map(date => (
        <div key={date} style={styles.dateGroup}>
          <div style={styles.dateHeader}>{formatDate(date)}</div>
          {byDate[date].map(game => (
            <GameRow
              key={game.id}
              game={game}
              assignment={assignments[game.id]}
              user={user}
              onAssign={onAssign}
              onAccept={onAccept}
              onEdit={onEdit}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

// ── GameRow ──────────────────────────────────────────────────────────────────
function GameRow({ game, assignment, user, onAssign, onAccept, onEdit }) {
  const isInactive = game.gameStatus === "Canceled" || game.gameStatus === "Rained Out";
  const assignStatus = assignment?.status || "Unassigned";
  const displayStatus = isInactive ? game.gameStatus : assignStatus;
  const umpire = assignment?.umpire || null;
  const colors = STATUS_COLORS[displayStatus];
  const isMyGame = user.role === "umpire" && umpire === user.name;
  const dateMoved = game.date !== game.origDate || game.time !== game.origTime;

  const rowStyle = {
    ...styles.gameRow,
    borderColor: colors.border,
    background: colors.bg,
    opacity: isInactive ? 0.6 : 1,
  };
  const teamStyle = {
    ...styles.gameTeams,
    textDecoration: isInactive ? "line-through" : "none",
  };

  return (
    <div style={rowStyle}>
      <div style={styles.gameInfo}>
        <span style={styles.gameTime}>{game.time}</span>
        <span style={styles.gameField}>{game.field}</span>
        <span style={teamStyle}>{game.home} <span style={styles.vsText}>vs</span> {game.away}</span>
        {dateMoved && !isInactive && (
          <span style={styles.movedTag}>
            ↻ Moved from {formatDate(game.origDate)} {game.origTime}
          </span>
        )}
        {game.note && (
          <span style={styles.noteTag}>📝 {game.note}</span>
        )}
      </div>

      <div style={styles.gameRight}>
        {umpire && !isInactive && (
          <span style={{ ...styles.umpireBadge, color: colors.text }}>
            🧢 {umpire}
          </span>
        )}
        <span style={{ ...styles.statusBadge, color: colors.text, borderColor: colors.border }}>
          {displayStatus}
        </span>

        {/* Admin: dropdown to assign (hidden on canceled/rained-out games) */}
        {user.role === "admin" && !isInactive && (
          <select
            style={styles.assignSelect}
            value={umpire || ""}
            onChange={e => onAssign(game.id, e.target.value)}
          >
            <option value="">Unassign</option>
            {UMPIRES.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        )}

        {/* Admin: edit game button */}
        {user.role === "admin" && onEdit && (
          <button style={styles.btnEdit} onClick={() => onEdit(game.id)} title="Edit game">
            ✏️ Edit
          </button>
        )}

        {/* Umpire: accept button */}
        {isMyGame && !isInactive && assignStatus === "Pending" && (
          <button style={styles.btnAccept} onClick={() => onAccept(game.id)}>
            ✓ Accept
          </button>
        )}
      </div>
    </div>
  );
}

// ── My Games ─────────────────────────────────────────────────────────────────
function MyGames({ user, assignments, overrides, onAccept }) {
  const myGames = INITIAL_GAMES
    .filter(g => assignments[g.id]?.umpire === user.name)
    .map(g => mergeGame(g, overrides[g.id]))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  if (myGames.length === 0) {
    return (
      <div style={styles.emptyState}>
        <div style={styles.emptyIcon}>📋</div>
        <p style={styles.emptyText}>No games assigned to you yet.</p>
        <p style={styles.emptySubText}>Check back soon — your coordinator will assign games shortly.</p>
      </div>
    );
  }

  return (
    <div style={styles.scheduleWrap}>
      <h2 style={styles.sectionTitle}>My Assigned Games</h2>
      {myGames.map(game => (
        <GameRow
          key={game.id}
          game={game}
          assignment={assignments[game.id]}
          user={user}
          onAssign={() => {}}
          onAccept={onAccept}
        />
      ))}
    </div>
  );
}

// ── Edit Game Modal ──────────────────────────────────────────────────────────
function EditGameModal({ game, override, onSave, onReset, onClose }) {
  const init = {
    status:   override?.status || "Active",
    date:     override?.date     || game.date,
    time:     override?.time     || game.time,
    field:    override?.field    || game.field,
    location: override?.location || game.location,
    home:     override?.home     || game.home,
    away:     override?.away     || game.away,
    note:     override?.note     || "",
  };
  const [form, setForm] = useState(init);
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const hasOverride = !!override;

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modalCard} onClick={e => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h3 style={styles.modalTitle}>Edit Game #{game.id}</h3>
          <button style={styles.modalClose} onClick={onClose}>✕</button>
        </div>

        <div style={styles.modalOriginal}>
          <div style={styles.modalOriginalLabel}>Original:</div>
          <div style={styles.modalOriginalText}>
            {formatDate(game.date)} {game.time} · {game.field} · {game.home} vs {game.away}
          </div>
        </div>

        <div style={styles.modalGrid}>
          <Field label="Status">
            <select style={styles.input} value={form.status} onChange={set("status")}>
              {GAME_STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
          <Field label="Date">
            <input type="date" style={styles.input} value={form.date} onChange={set("date")} />
          </Field>
          <Field label="Time">
            <input type="text" style={styles.input} value={form.time} onChange={set("time")}
              placeholder="e.g. 6:00 PM" />
          </Field>
          <Field label="Field">
            <input type="text" style={styles.input} value={form.field} onChange={set("field")} />
          </Field>
          <Field label="Location" full>
            <input type="text" style={styles.input} value={form.location} onChange={set("location")} />
          </Field>
          <Field label="Home Team">
            <input type="text" style={styles.input} value={form.home} onChange={set("home")} />
          </Field>
          <Field label="Away Team">
            <input type="text" style={styles.input} value={form.away} onChange={set("away")} />
          </Field>
          <Field label="Note (optional)" full>
            <input type="text" style={styles.input} value={form.note} onChange={set("note")}
              placeholder='e.g. "Rescheduled from April 18"' />
          </Field>
        </div>

        <div style={styles.modalButtons}>
          {hasOverride && (
            <button style={styles.btnDanger} onClick={onReset}>Reset to Original</button>
          )}
          <div style={{ flex: 1 }} />
          <button style={styles.btnGhost} onClick={onClose}>Cancel</button>
          <button style={styles.btnPrimary} onClick={() => onSave(form)}>Save</button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, full, children }) {
  return (
    <div style={{ gridColumn: full ? "1 / -1" : "auto", display: "flex", flexDirection: "column", gap: 4 }}>
      <label style={styles.fieldLabel}>{label}</label>
      {children}
    </div>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  shell: {
    minHeight: "100vh",
    background: "#0a0f1e",
    color: "#e2e8f0",
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
  },
  main: { maxWidth: 900, margin: "0 auto", padding: "24px 16px" },
  loader: { textAlign: "center", padding: 60, color: "#64748b", fontSize: 16 },

  // Login
  loginBg: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0f1e 0%, #0d1b2a 50%, #0a0f1e 100%)",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  loginCard: {
    background: "#111827",
    border: "1px solid #1e293b",
    borderRadius: 20,
    padding: "48px 40px",
    width: "100%", maxWidth: 400,
    textAlign: "center",
    boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
  },
  loginIcon: { fontSize: 48, marginBottom: 12 },
  loginTitle: { margin: 0, fontSize: 32, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.5px" },
  loginSub: { margin: "8px 0 32px", color: "#64748b", fontSize: 15 },
  loginForm: { display: "flex", flexDirection: "column", gap: 12 },
  loginLabel: { margin: 0, color: "#94a3b8", fontSize: 13, textAlign: "left" },
  loginButtons: { display: "flex", gap: 10, flexDirection: "column" },
  errText: { color: "#f87171", fontSize: 13, margin: 0 },

  // Inputs
  select: {
    width: "100%", padding: "12px 14px", borderRadius: 10,
    background: "#1e293b", border: "1px solid #334155",
    color: "#e2e8f0", fontSize: 15, cursor: "pointer",
  },
  input: {
    width: "100%", padding: "12px 14px", borderRadius: 10, boxSizing: "border-box",
    background: "#1e293b", border: "1px solid #334155",
    color: "#e2e8f0", fontSize: 15,
  },

  // Buttons
  btnPrimary: {
    padding: "13px 20px", borderRadius: 10, border: "none",
    background: "linear-gradient(135deg, #3b82f6, #6366f1)",
    color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer",
  },
  btnSecondary: {
    padding: "13px 20px", borderRadius: 10,
    border: "1px solid #334155", background: "#1e293b",
    color: "#94a3b8", fontSize: 15, cursor: "pointer",
  },
  btnGhost: {
    padding: "11px 20px", borderRadius: 10, border: "1px solid #334155",
    background: "transparent", color: "#64748b", fontSize: 14, cursor: "pointer",
  },
  btnLogout: {
    padding: "8px 16px", borderRadius: 8, border: "1px solid #334155",
    background: "transparent", color: "#64748b", fontSize: 13, cursor: "pointer",
  },
  btnAccept: {
    padding: "7px 16px", borderRadius: 8, border: "none",
    background: "linear-gradient(135deg, #22c55e, #16a34a)",
    color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer",
    whiteSpace: "nowrap",
  },

  // Header
  header: {
    background: "#111827",
    borderBottom: "1px solid #1e293b",
    padding: "16px 24px",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    position: "sticky", top: 0, zIndex: 100,
  },
  headerLeft: { display: "flex", alignItems: "center", gap: 12 },
  headerIcon: { fontSize: 28 },
  headerTitle: { fontSize: 18, fontWeight: 700, color: "#f1f5f9" },
  headerUser: { fontSize: 12, color: "#64748b", marginTop: 2 },
  headerRight: { display: "flex", alignItems: "center", gap: 10 },
  navBtn: {
    padding: "7px 14px", borderRadius: 8, border: "1px solid #334155",
    background: "transparent", color: "#94a3b8", fontSize: 13, cursor: "pointer",
  },
  navBtnActive: {
    padding: "7px 14px", borderRadius: 8, border: "1px solid #3b82f6",
    background: "#1e3a5f", color: "#60a5fa", fontSize: 13, cursor: "pointer",
  },

  // Schedule
  scheduleWrap: { display: "flex", flexDirection: "column", gap: 24 },
  sectionTitle: { margin: "0 0 8px", fontSize: 22, fontWeight: 700, color: "#f1f5f9" },
  dateGroup: { display: "flex", flexDirection: "column", gap: 10 },
  dateHeader: {
    fontSize: 12, fontWeight: 700, color: "#3b82f6", letterSpacing: "0.1em",
    textTransform: "uppercase", paddingBottom: 4,
    borderBottom: "1px solid #1e293b",
  },
  gameRow: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "14px 18px", borderRadius: 12, border: "1px solid",
    gap: 12, flexWrap: "wrap",
  },
  gameInfo: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" },
  gameTime: { fontSize: 13, fontWeight: 700, color: "#94a3b8", minWidth: 72 },
  gameField: { fontSize: 12, color: "#64748b", background: "#1e293b", padding: "3px 8px", borderRadius: 6 },
  gameTeams: { fontSize: 15, fontWeight: 600, color: "#e2e8f0" },
  vsText: { color: "#475569", fontWeight: 400, margin: "0 4px" },
  gameRight: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" },
  umpireBadge: { fontSize: 13, fontWeight: 600 },
  statusBadge: {
    fontSize: 11, fontWeight: 700, letterSpacing: "0.05em",
    border: "1px solid", padding: "3px 10px", borderRadius: 20,
    textTransform: "uppercase",
  },
  assignSelect: {
    padding: "7px 12px", borderRadius: 8, border: "1px solid #334155",
    background: "#1e293b", color: "#e2e8f0", fontSize: 13, cursor: "pointer",
    maxWidth: 130,
  },

  // Empty state
  emptyState: { textAlign: "center", padding: "80px 20px" },
  emptyIcon: { fontSize: 48, marginBottom: 16 },
  emptyText: { fontSize: 18, color: "#94a3b8", margin: "0 0 8px" },
  emptySubText: { fontSize: 14, color: "#475569", margin: 0 },

  // Game extras
  movedTag: {
    fontSize: 11, fontWeight: 600, color: "#60a5fa",
    background: "#1e3a5f", padding: "3px 8px", borderRadius: 6,
  },
  noteTag: {
    fontSize: 11, color: "#fbbf24",
    background: "#1c1917", padding: "3px 8px", borderRadius: 6,
    border: "1px solid #422006",
  },
  btnEdit: {
    padding: "6px 12px", borderRadius: 8,
    border: "1px solid #334155", background: "#1e293b",
    color: "#94a3b8", fontSize: 12, fontWeight: 600, cursor: "pointer",
  },
  btnDanger: {
    padding: "9px 14px", borderRadius: 8, border: "1px solid #7f1d1d",
    background: "transparent", color: "#fca5a5", fontSize: 13, cursor: "pointer",
  },

  // Modal
  modalOverlay: {
    position: "fixed", inset: 0,
    background: "rgba(0,0,0,0.7)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 1000, padding: 16, overflowY: "auto",
  },
  modalCard: {
    background: "#111827", border: "1px solid #1e293b",
    borderRadius: 16, padding: 24,
    width: "100%", maxWidth: 560,
    boxShadow: "0 25px 60px rgba(0,0,0,0.6)",
    maxHeight: "90vh", overflowY: "auto",
  },
  modalHeader: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    marginBottom: 12,
  },
  modalTitle: { margin: 0, fontSize: 18, fontWeight: 700, color: "#f1f5f9" },
  modalClose: {
    background: "transparent", border: "none", color: "#64748b",
    fontSize: 18, cursor: "pointer", padding: 4,
  },
  modalOriginal: {
    background: "#0a0f1e", border: "1px solid #1e293b",
    borderRadius: 10, padding: "10px 12px", marginBottom: 16,
  },
  modalOriginalLabel: { fontSize: 10, color: "#64748b", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" },
  modalOriginalText: { fontSize: 13, color: "#cbd5e1", marginTop: 2 },
  modalGrid: {
    display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20,
  },
  fieldLabel: { fontSize: 12, color: "#94a3b8", fontWeight: 600 },
  modalButtons: {
    display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap",
  },
};
