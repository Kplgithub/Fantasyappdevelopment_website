import type { CSSProperties, ReactNode } from "react";

/* Signature AI visuals, one family per AI page. Server-rendered SVG/HTML
   with CSS animation; wrap below-the-fold ones in <Reveal>. */

const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

/* ================================================================== */
/* Game AI: NPC behaviour tree + perception panel                      */
/* ================================================================== */
export function BehaviourTree() {
  const branches = [
    { x: 150, label: "Under fire?", leaves: ["Find cover", "Reload"], delay: 0 },
    { x: 450, label: "Sees player?", leaves: ["Call backup", "Flank left", "Attack"], delay: 3 },
    { x: 750, label: "Heard noise?", leaves: ["Investigate", "Patrol"], delay: 6 },
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#060A14] p-4 md:p-6">
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[.1em] text-white/50">
          <span>NPC · Guard_07 · behaviour tree</span>
          <span className="text-[#3DDC84]">● running 60 Hz</span>
        </div>
        <svg viewBox="0 0 900 400" className="w-full" role="img" aria-label="Behaviour tree of an AI guard choosing between taking cover, flanking the player or investigating a noise">
          <defs>
            <linearGradient id="bt-g" x1="0" x2="1">
              <stop offset="0" stopColor="#1078F8" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          {/* root */}
          <rect x="370" y="14" width="160" height="46" rx="12" fill="url(#bt-g)" />
          <text x="450" y="43" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">? Selector</text>
          {branches.map((b) => (
            <g key={b.label}>
              <g className="a-glow-path" style={d(b.delay)}>
                <path d={`M450 60 C450 95 ${b.x} 95 ${b.x} 128`} stroke="#9CC6FF" strokeWidth="2.5" fill="none" />
                <rect x={b.x - 85} y="128" width="170" height="46" rx="12" fill="rgba(16,120,248,.22)" stroke="#9CC6FF" />
                <text x={b.x} y="157" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="600">{b.label}</text>
                {b.leaves.map((l, i) => {
                  const lx = b.x + (i - (b.leaves.length - 1) / 2) * 92;
                  return (
                    <g key={l}>
                      <path d={`M${b.x} 174 C${b.x} 215 ${lx} 215 ${lx} 250`} stroke="#3DDC84" strokeWidth="2" fill="none" />
                      <rect x={lx - 44} y="250" width="88" height="40" rx="10" fill="rgba(61,220,132,.16)" stroke="#3DDC84" />
                      <text x={lx} y="275" textAnchor="middle" fill="#E8FFF1" fontSize="11.5" fontWeight="600">{l}</text>
                    </g>
                  );
                })}
              </g>
            </g>
          ))}
          <g fontFamily="ui-monospace, Menlo, monospace" fontSize="12" fill="rgba(255,255,255,.55)">
            <text x="30" y="345">tick 18,204 · utility: cover 0.82 · flank 0.64 · patrol 0.11</text>
            <text x="30" y="370">frame budget 0.4 ms / 2.0 ms</text>
          </g>
        </svg>
      </div>
      <div className="flex flex-col gap-3 rounded-[28px] border border-white/10 bg-white/[.04] p-6">
        <p className="font-mono text-[11px] uppercase tracking-[.1em] text-white/50">Perception</p>
        {[
          ["Sight", 82, "#3B8BFF"],
          ["Hearing", 64, "#8B5CF6"],
          ["Health", 41, "#FF5A6A"],
          ["Morale", 73, "#3DDC84"],
          ["Team sync", 90, "#F5B83D"],
        ].map(([k, v, c], i) => (
          <div key={k as string}>
            <div className="flex justify-between text-[13px] text-white/75">
              <span>{k}</span>
              <span className="font-mono text-white">{v}</span>
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-white/10">
              <div className="ai-bar h-full rounded-full" style={{ width: `${v}%`, background: c as string, animationDelay: `${0.2 + i * 0.15}s` }} />
            </div>
          </div>
        ))}
        <div className="mt-auto rounded-2xl border border-[#3DDC84]/30 bg-[#3DDC84]/10 p-4">
          <p className="font-mono text-[11px] uppercase tracking-[.1em] text-[#3DDC84]">Decision</p>
          <p className="mt-1 text-[15px] font-semibold text-white">Flank left, call Guard_03</p>
        </div>
      </div>
    </div>
  );
}

/* ================================================================== */
/* AI game app: AI Game Designer blueprint board (light UI)            */
/* ================================================================== */
function Mod({ title, n, delay, children, className = "" }: { title: string; n: string; delay: number; children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[22px] border border-[#E7E6E1] bg-white p-5 shadow-[0_20px_50px_-30px_rgba(11,11,15,.35)] ${className}`}>
      <div className="flex items-center justify-between">
        <p className="whitespace-nowrap font-mono text-[10.5px] uppercase tracking-[.1em] text-muted">{n} · {title}</p>
        <span className="a-in flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E9F8EF] text-[10px] font-bold text-[#14843F]" style={d(delay + 0.5)} aria-label="drafted">✓</span>
      </div>
      <div className="a-out pointer-events-none absolute inset-x-5 top-12 flex flex-col gap-2" style={d(delay)} aria-hidden="true">
        <span className="h-3 w-2/3 animate-pulse rounded bg-[#EEF0F4]" />
        <span className="h-3 w-full animate-pulse rounded bg-[#EEF0F4]" />
        <span className="h-3 w-1/2 animate-pulse rounded bg-[#EEF0F4]" />
      </div>
      <div className="a-in mt-3" style={d(delay + 0.1)}>{children}</div>
    </div>
  );
}

const MAP = ["#############", "#P..*..#..*.#", "#.##.#.#.#..#", "#..*.#...#E.#", "#.#..S.#*...#", "#...#..E..#X#", "#############"];
const TILE: Record<string, string> = { ".": "#F1F2F6", "#": "#1E2A44", "*": "#F5B83D", P: "#2FBF71", E: "#FF5A6A", S: "#8B5CF6", X: "#1078F8" };

export function GameBlueprint() {
  return (
    <div className="relative rounded-[30px] border border-[#E3E2DD] bg-[#F4F4F1]/90 p-3 shadow-[0_50px_120px_-50px_rgba(16,120,248,.45)] backdrop-blur md:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] bg-ink px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#1078F8,#8B5CF6)] text-[13px] font-bold">AI</span>
          <div>
            <p className="text-[13px] font-semibold leading-tight">AI Game Designer</p>
            <p className="font-mono text-[10.5px] text-white/55">project: neon-strikers · 6 modules</p>
          </div>
        </div>
        <div className="flex min-w-[160px] flex-1 items-center gap-3 sm:max-w-[240px]">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
            <div className="h-full origin-left rounded-full bg-[linear-gradient(90deg,#1078F8,#8B5CF6,#3DDC84)]" style={{ animation: "ai-fill 4.2s cubic-bezier(.4,0,.2,1) .3s both", transform: "scaleX(0)" }} />
          </div>
          <span className="font-mono text-[11px] text-[#3DDC84]">done 41s</span>
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Mod n="01" title="Concept" delay={0.4}>
          <p className="display text-[22px] font-bold tracking-tight">Neon Strikers</p>
          <p className="mt-1 text-[13px] leading-snug text-muted">Arcade 5v5 football with AI teammates. 3-minute matches.</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["iOS", "Android", "Web", "18–34", "US · UK · UAE"].map((c) => (
              <span key={c} className="rounded-full bg-[#F1F0EC] px-2.5 py-1 text-[11px] font-medium">{c}</span>
            ))}
          </div>
        </Mod>
        <Mod n="02" title="Core loop" delay={1}>
          <svg viewBox="0 0 220 120" className="w-full" role="img" aria-label="Core loop: play, earn, upgrade, rank">
            <ellipse cx="110" cy="60" rx="78" ry="40" fill="none" stroke="#D6E6FF" strokeWidth="2" strokeDasharray="4 5" />
            {[
              ["Play", 110, 20],
              ["Earn", 188, 60],
              ["Upgrade", 110, 100],
              ["Rank", 32, 60],
            ].map(([t, x, y], i) => (
              <g key={t as string}>
                <rect x={(x as number) - 34} y={(y as number) - 13} width="68" height="26" rx="13" fill={i === 0 ? "#1078F8" : "#fff"} stroke="#1078F8" />
                <text x={x as number} y={(y as number) + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={i === 0 ? "#fff" : "#0B0B0F"}>{t}</text>
              </g>
            ))}
          </svg>
        </Mod>
        <Mod n="03" title="Characters" delay={1.6}>
          <div className="grid grid-cols-2 gap-2">
            {[
              ["Striker", "#FF5A6A", 92],
              ["Playmaker", "#1078F8", 85],
              ["Wall", "#8B5CF6", 88],
              ["Keeper", "#2FBF71", 80],
            ].map(([n, c, v]) => (
              <div key={n as string} className="flex flex-col items-center gap-1.5 rounded-xl bg-[#F7F7F5] p-2.5 text-center">
                <span className="h-8 w-8 shrink-0 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, #fff8, ${c})` }} />
                <div className="w-full">
                  <p className="text-[11.5px] font-semibold">{n}</p>
                  <div className="mt-1 h-1 rounded-full bg-[#E7E6E1]"><div className="h-full rounded-full" style={{ width: `${v}%`, background: c as string }} /></div>
                </div>
              </div>
            ))}
          </div>
        </Mod>
        <Mod n="04" title="Level 1 map" delay={2.2}>
          <div className="grid gap-[3px]" style={{ gridTemplateColumns: "repeat(13, minmax(0,1fr))" }} role="img" aria-label="AI-generated level map with player, coins, enemies and exit">
            {MAP.join("").split("").map((c, i) => (
              <span key={i} className="aspect-square rounded-[3px]" style={{ background: TILE[c] }} />
            ))}
          </div>
        </Mod>
        <Mod n="05" title="Economy" delay={2.8}>
          {[
            ["Match wins", 70, "source"],
            ["Daily quests", 45, "source"],
            ["Upgrades", 62, "sink"],
            ["Skins", 38, "sink"],
          ].map(([k, v, t]) => (
            <div key={k as string} className="mb-2 flex items-center gap-2 text-[11.5px]">
              <span className="w-[86px] shrink-0">{k}</span>
              <div className="h-2 flex-1 rounded-full bg-[#F1F0EC]"><div className="h-full rounded-full" style={{ width: `${v}%`, background: t === "source" ? "#2FBF71" : "#FF8A5B" }} /></div>
            </div>
          ))}
          <p className="text-[11px] text-muted">Balanced: coins in ≈ coins out by day 7.</p>
        </Mod>
        <Mod n="06" title="Retention forecast" delay={3.4}>
          <svg viewBox="0 0 220 100" className="w-full" role="img" aria-label="AI retention forecast curve: day 1 46%, day 7 21%, day 30 9%">
            <path d="M10 18 C 50 40, 80 62, 120 72 S 190 84, 212 86" fill="none" stroke="#1078F8" strokeWidth="3" className="a-draw" style={{ ["--len" as string]: 260, animationDelay: "3.6s" } as CSSProperties} />
            <path d="M10 18 C 50 40, 80 62, 120 72 S 190 84, 212 86 L212 96 L10 96Z" fill="url(#rf)" opacity=".25" />
            <defs><linearGradient id="rf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#1078F8" /><stop offset="1" stopColor="#1078F8" stopOpacity="0" /></linearGradient></defs>
            {[["D1 46%", 14, 14], ["D7 21%", 100, 60], ["D30 9%", 168, 78]].map(([t, x, y]) => (
              <text key={t as string} x={x as number} y={y as number} fontSize="10.5" fontWeight="700" fill="#0B0B0F">{t}</text>
            ))}
          </svg>
          <p className="text-[11px] text-muted">AI forecast vs. genre benchmarks.</p>
        </Mod>
      </div>
    </div>
  );
}

/* Adaptive difficulty: player skill vs difficulty inside the "flow" band */
export function DifficultyChart() {
  return (
    <div className="rounded-[28px] border border-[#E7E6E1] bg-white p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-[.1em] text-muted">Session 1 → 30 · one real player model</p>
        <div className="flex gap-4 text-[12px]">
          <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded bg-[#1078F8]" />Player skill</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded bg-[#8B5CF6]" />AI difficulty</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded bg-[#2FBF71]/30" />Flow zone</span>
        </div>
      </div>
      <svg viewBox="0 0 800 300" className="mt-4 w-full" role="img" aria-label="Chart showing AI difficulty following player skill and staying inside the flow zone">
        {[60, 120, 180, 240].map((y) => <line key={y} x1="0" x2="800" y1={y} y2={y} stroke="#F1F0EC" />)}
        <path d="M0 270 C 200 220, 400 150, 800 60 L800 20 C 400 110, 200 180, 0 230Z" fill="#2FBF71" opacity=".12" />
        <path d="M0 250 C 120 240, 160 200, 260 190 S 420 170, 470 150 S 600 120, 800 52" fill="none" stroke="#1078F8" strokeWidth="4" className="a-draw" style={{ ["--len" as string]: 900 } as CSSProperties} />
        <path d="M0 255 L90 242 L130 222 L170 228 L260 196 L330 188 L390 160 L430 170 L470 150 L560 128 L620 110 L700 86 L800 58" fill="none" stroke="#8B5CF6" strokeWidth="3" strokeDasharray="0" className="a-draw" style={{ ["--len" as string]: 900, animationDelay: ".4s" } as CSSProperties} />
        {[
          [170, 228, "AI eased level 12"],
          [430, 170, "Shield drop added"],
          [700, 86, "New boss unlocked"],
        ].map(([x, y, t], i) => (
          <g key={t as string} className="a-in" style={d(1.8 + i * 0.5)}>
            <circle cx={x as number} cy={y as number} r="7" fill="#fff" stroke="#8B5CF6" strokeWidth="3" />
            <rect x={(x as number) - 70} y={(y as number) - 44} width="140" height="26" rx="13" fill="#0B0B0F" />
            <text x={x as number} y={(y as number) - 27} textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff">{t}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

/* ================================================================== */
/* AI chatbot: phone with game companion (voice + chat + rich card)    */
/* ================================================================== */
export function ChatPhone() {
  return (
    <div className="relative mx-auto w-[300px] md:w-[330px]">
      <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,.55),transparent_65%)] blur-2xl" aria-hidden="true" />
      <div className="relative rounded-[46px] border border-white/15 bg-[#0B0716] p-2.5 shadow-[0_60px_120px_-30px_rgba(139,92,246,.7)]">
        <div className="overflow-hidden rounded-[38px] bg-[linear-gradient(180deg,#140B2B,#0B0716)]">
          <div className="flex items-center gap-3 border-b border-white/10 px-5 pb-3 pt-6">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#8B5CF6,#1078F8)] text-[13px] font-bold text-white">
              AI<span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#140B2B] bg-[#3DDC84]" />
            </span>
            <div>
              <p className="text-[14px] font-semibold text-white">Coach AI</p>
              <p className="text-[11px] text-[#3DDC84]">online · replies in 0.8s</p>
            </div>
          </div>
          <div className="flex min-h-[420px] flex-col gap-2.5 px-4 py-4 text-[13px]" aria-label="Sample chat between a player and the in-game AI coach">
            <p className="a-in ml-auto max-w-[80%] rounded-[16px] rounded-br-md bg-white/12 px-3.5 py-2.5 text-white/90" style={d(0.6)}>Who should be my captain tonight?</p>
            <div className="a-in max-w-[88%] rounded-[16px] rounded-tl-md border border-[#8B5CF6]/40 bg-[#8B5CF6]/20 px-3.5 py-2.5 text-white" style={d(1.6)}>
              Pick your opener. 3 fifties in his last 4 games here, and 61% of top teams have him.
            </div>
            <div className="a-in max-w-[88%] rounded-[16px] border border-white/10 bg-white/[.06] p-3" style={d(2.4)}>
              <p className="font-mono text-[10px] uppercase tracking-[.1em] text-[#C9B8FF]">AI suggestion</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-semibold text-white">Captain · R. Mehta</span>
                <span className="rounded-full bg-[#3DDC84]/20 px-2 py-0.5 text-[11px] font-semibold text-[#3DDC84]">58 pts</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-white/10"><div className="ai-bar h-full rounded-full bg-[linear-gradient(90deg,#8B5CF6,#1078F8)]" style={{ width: "86%", animationDelay: "2.8s" }} /></div>
              <button type="button" tabIndex={-1} className="mt-3 w-full rounded-xl bg-white py-2 text-[12px] font-semibold text-ink">Apply to my team</button>
            </div>
            <div className="a-in ml-auto flex max-w-[80%] items-center gap-2 rounded-[16px] rounded-br-md bg-white/12 px-3.5 py-2.5 text-white/85" style={d(3.6)}>
              <span className="text-[11px]">🎙</span>
              <span className="a-wave flex items-center gap-[3px] text-[#C9B8FF]" aria-hidden="true">
                {Array.from({ length: 14 }, (_, i) => <span key={i} style={{ animationDelay: `${(i % 5) * 0.12}s` }} />)}
              </span>
              <span className="text-[11px] text-white/60">0:04</span>
            </div>
            <div className="a-in max-w-[88%] rounded-[16px] rounded-tl-md border border-[#8B5CF6]/40 bg-[#8B5CF6]/20 px-3.5 py-2.5 text-white" style={d(4.6)}>
              हाँ, आपकी टीम अब 99.5 credits पर है। मैच 7:30 PM पर शुरू होगा।
            </div>
            <p className="a-in ai-typing mt-1 pl-1" style={d(5.4)} aria-hidden="true"><span /><span /><span /></p>
          </div>
          <div className="flex gap-1.5 overflow-hidden px-4 pb-6">
            {["Swap a player", "Rules", "Withdraw help"].map((c) => (
              <span key={c} className="shrink-0 rounded-full border border-white/15 px-3 py-1.5 text-[11px] text-white/75">{c}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* One AI brain, every channel */
export function ChannelHub() {
  const ch = ["In-app chat", "Voice", "WhatsApp", "Discord", "Telegram", "Web widget"];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className="ai-ring inset-[8%]" />
      <div className="ai-ring ai-ring-rev inset-[22%]" />
      <div className="absolute inset-[36%] flex items-center justify-center rounded-full bg-[linear-gradient(135deg,#8B5CF6,#1078F8)] shadow-[0_0_90px_rgba(139,92,246,.8)]">
        <div className="text-center">
          <p className="display text-[26px] font-bold text-white">AI</p>
          <p className="font-mono text-[10px] uppercase tracking-[.12em] text-white/75">your game data</p>
        </div>
      </div>
      {ch.map((c, i) => {
        const a = (i / ch.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <span key={c} className="a-float absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/15 bg-white/[.07] px-4 py-2 text-[13px] font-medium text-white backdrop-blur" style={{ left: `${50 + Math.cos(a) * 44}%`, top: `${50 + Math.sin(a) * 44}%`, animationDelay: `${-i}s` }}>
            {c}
          </span>
        );
      })}
    </div>
  );
}

/* ================================================================== */
/* AI fantasy: AI team on a cricket ground + win probability chart     */
/* ================================================================== */
const XI: { r: string; n: string; p: number; x: number; y: number; tag?: "C" | "VC" }[] = [
  { r: "WK", n: "D. Shah", p: 38, x: 50, y: 18 },
  { r: "BAT", n: "R. Mehta", p: 58, x: 24, y: 33, tag: "C" },
  { r: "BAT", n: "T. Ward", p: 44, x: 50, y: 36 },
  { r: "BAT", n: "A. Rao", p: 36, x: 76, y: 33 },
  { r: "BAT", n: "M. Lewis", p: 31, x: 38, y: 50 },
  { r: "AR", n: "J. Carter", p: 52, x: 62, y: 50, tag: "VC" },
  { r: "AR", n: "K. Iyer", p: 40, x: 22, y: 64 },
  { r: "AR", n: "B. Nash", p: 34, x: 78, y: 64 },
  { r: "BOWL", n: "S. Khan", p: 41, x: 34, y: 80 },
  { r: "BOWL", n: "P. Dutt", p: 33, x: 50, y: 84 },
  { r: "BOWL", n: "L. Grey", p: 29, x: 66, y: 80 },
];

export function FantasyGround() {
  return (
    <div className="relative rounded-[32px] border border-white/12 bg-[#05110C]/80 p-4 backdrop-blur md:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-3">
        <p className="flex items-center gap-2 text-[13px] font-semibold text-white"><span className="live-dot" aria-hidden="true" />AI Team Builder</p>
        <p className="font-mono text-[11px] text-white/60">99.5 / 100 cr · 6–5 split</p>
      </div>
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[50%] border-[3px] border-white/25 bg-[radial-gradient(circle_at_50%_50%,#1F7A4A,#0E4A2C_70%)]">
        <div className="absolute inset-[16%] rounded-[50%] border border-dashed border-white/25" aria-hidden="true" />
        <div className="absolute left-1/2 top-1/2 h-[30%] w-[9%] -translate-x-1/2 -translate-y-1/2 rounded-sm bg-[#D9C690]/80" aria-hidden="true" />
        <div className="a-sweep absolute inset-0 rounded-[50%] bg-[conic-gradient(from_0deg,rgba(61,220,132,.35),transparent_22%)]" aria-hidden="true" />
        {XI.map((p, i) => (
          <div key={p.n} className="a-in absolute -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${0.5 + i * 0.18}s` }}>
            <div className={`relative mx-auto flex h-9 w-9 items-center justify-center rounded-full text-[10px] font-bold md:h-11 md:w-11 ${p.tag ? "bg-[#F5B83D] text-ink shadow-[0_0_22px_rgba(245,184,61,.9)]" : "bg-white text-ink"}`}>
              {p.r}
              {p.tag && <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[9px] text-white">{p.tag}</span>}
            </div>
            <p className="mt-1 whitespace-nowrap rounded-md bg-black/55 px-1.5 py-0.5 text-[10px] font-semibold text-white md:text-[11px]">{p.n} · {p.p}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          ["Projected", "412 pts"],
          ["Win chance", "67%"],
          ["Built in", "2.1 s"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-white/[.06] p-3 text-center">
            <p className="display text-[18px] font-bold text-white md:text-[22px]">{v}</p>
            <p className="text-[11px] text-white/55">{k}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-[11px] text-white/40">Sample players and data. Picks are suggestions, not guarantees.</p>
    </div>
  );
}

export function WinChart() {
  const pts = [50, 52, 49, 55, 61, 58, 54, 47, 44, 50, 57, 63, 60, 66, 71, 64, 69, 76, 82, 88, 93];
  const path = pts.map((v, i) => `${i ? "L" : "M"}${(i * 800) / 20} ${300 - v * 2.8}`).join(" ");
  const events: [number, string, string][] = [
    [4, "6 · 6 · 4", "#3DDC84"],
    [8, "Wicket", "#FF5A6A"],
    [14, "50 up", "#3DDC84"],
    [19, "AI: 88% win", "#F5B83D"],
  ];
  return (
    <div className="rounded-[28px] border border-white/10 bg-[#060A14] p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-[.1em] text-white/50">Live win probability · over 0 → 20</p>
        <p className="font-mono text-[11px] text-[#3DDC84]">● updating every ball</p>
      </div>
      <svg viewBox="0 0 800 300" className="mt-4 w-full" role="img" aria-label="Win probability chart rising from 50% to 93% over 20 overs with key events">
        <defs>
          <linearGradient id="wc" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#3DDC84" stopOpacity=".4" />
            <stop offset="1" stopColor="#3DDC84" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 25, 50, 75, 100].map((v) => (
          <g key={v}>
            <line x1="0" x2="800" y1={300 - v * 2.8} y2={300 - v * 2.8} stroke="rgba(255,255,255,.06)" />
            <text x="4" y={296 - v * 2.8} fill="rgba(255,255,255,.35)" fontSize="11">{v}%</text>
          </g>
        ))}
        <path d={`${path} L800 300 L0 300Z`} fill="url(#wc)" className="a-in" style={d(1.6)} />
        <path d={path} fill="none" stroke="#3DDC84" strokeWidth="3.5" strokeLinejoin="round" className="a-draw" style={{ ["--len" as string]: 1100 } as CSSProperties} />
        {events.map(([i, t, c], k) => {
          const x = (i * 800) / 20;
          const y = 300 - pts[i] * 2.8;
          return (
            <g key={t} className="a-in" style={d(0.6 + k * 0.5)}>
              <circle cx={x} cy={y} r="6" fill={c} />
              <rect x={x - 46} y={y - 38} width="92" height="24" rx="12" fill="rgba(255,255,255,.1)" stroke={c} />
              <text x={x} y={y - 22} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">{t}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ================================================================== */
/* AI sports analytics: computer vision tracking on a real photo       */
/* ================================================================== */
const BOXES = [
  { l: 27, t: 26, w: 17, h: 62, label: "Player 12 · 0.98", sub: "27.4 km/h", c: "#3DDC84" },
  { l: 41, t: 25, w: 28, h: 70, label: "Player 7 · 0.97", sub: "24.9 km/h", c: "#9CC6FF" },
  { l: 89.5, t: 86, w: 5, h: 8, label: "Puck · 0.94", sub: "71 km/h", c: "#F5B83D" },
];

export function VisionPlayer() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-white/12 bg-black shadow-[0_50px_140px_-40px_rgba(16,120,248,.6)]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[.04] px-4 py-2.5 font-mono text-[11px] text-white/70">
        <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-[#FF5A6A]" />AI VISION · LIVE</span>
        <span className="hidden sm:block">yolo-track · 60 fps · 3 objects</span>
        <span>P2 · 14:32</span>
      </div>
      <div className="relative aspect-[1920/1255] w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/sports/hockey.webp" alt="Two ice hockey players battling for the puck, tracked by AI with detection boxes and speed labels" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" decoding="async" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.35))]" />
        <div className="ai-scan" aria-hidden="true" />
        {BOXES.map((b, i) => (
          <div key={b.label} className="a-in absolute" style={{ left: `${b.l}%`, top: `${b.t}%`, width: `${b.w}%`, height: `${b.h}%`, animationDelay: `${0.4 + i * 0.35}s` }}>
            <div className="a-box absolute inset-0 rounded-md" style={{ color: b.c, animationDelay: `${i * 0.4}s` }} />
            <div className="absolute -top-[22px] left-0 whitespace-nowrap rounded-md px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-ink md:-top-[46px] md:px-2 md:py-1 md:text-[11px]" style={{ background: b.c }}>
              {b.label}
              <span className="hidden font-normal opacity-80 md:block">{b.sub}</span>
            </div>
          </div>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="a-in absolute inset-0 h-full w-full" style={d(1.4)} aria-hidden="true">
          <path d="M60 96 Q 78 92 92 90" stroke="#F5B83D" strokeWidth=".5" strokeDasharray="1.2 1.2" fill="none" />
        </svg>
      </div>
      <div className="relative border-t border-white/10 px-4 py-3">
        <div className="relative h-1.5 rounded-full bg-white/10">
          {[18, 37, 52, 74, 88].map((x) => (
            <span key={x} className="absolute top-1/2 h-2.5 w-1 -translate-y-1/2 rounded bg-[#F5B83D]" style={{ left: `${x}%` }} />
          ))}
          <span className="a-head absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_12px_#fff]" />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[10px] text-white/45">
          <span>Shot · Hit · Goal · Save · Shot</span>
          <span>auto-tagged by AI</span>
        </div>
      </div>
    </div>
  );
}

/* Heatmap + passing network on a pitch */
export function InsightPitch() {
  const nodes = [
    [120, 200], [250, 110], [250, 290], [400, 160], [400, 250], [560, 120], [560, 280], [690, 200],
  ];
  const links = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 6], [5, 7], [6, 7], [1, 5]];
  return (
    <div className="rounded-[28px] border border-white/10 bg-[#060A14] p-4 md:p-6">
      <div className="mb-3 flex justify-between font-mono text-[11px] uppercase tracking-[.1em] text-white/50">
        <span>Heatmap + passing network · full match</span>
        <span className="text-[#3DDC84]">tracked from video</span>
      </div>
      <svg viewBox="0 0 800 400" className="w-full rounded-2xl" role="img" aria-label="Pitch with a player heatmap and a passing network drawn by AI from match video">
        <defs>
          <radialGradient id="hm"><stop offset="0" stopColor="#FF5A6A" stopOpacity=".75" /><stop offset=".5" stopColor="#F5B83D" stopOpacity=".35" /><stop offset="1" stopColor="#F5B83D" stopOpacity="0" /></radialGradient>
          <radialGradient id="hm2"><stop offset="0" stopColor="#1078F8" stopOpacity=".6" /><stop offset="1" stopColor="#1078F8" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="800" height="400" fill="#0B2A1C" />
        <g stroke="rgba(255,255,255,.25)" fill="none" strokeWidth="2">
          <rect x="10" y="10" width="780" height="380" />
          <line x1="400" x2="400" y1="10" y2="390" />
          <circle cx="400" cy="200" r="55" />
          <rect x="10" y="110" width="100" height="180" />
          <rect x="690" y="110" width="100" height="180" />
        </g>
        <g className="a-in" style={d(0.3)}>
          <circle cx="560" cy="130" r="110" fill="url(#hm)" />
          <circle cx="420" cy="230" r="120" fill="url(#hm)" />
          <circle cx="250" cy="300" r="90" fill="url(#hm2)" />
        </g>
        {links.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="#9CC6FF" strokeWidth={2 + (i % 3) * 1.6} strokeOpacity=".7" className="a-draw" style={{ ["--len" as string]: 300, animationDelay: `${0.6 + i * 0.12}s` } as CSSProperties} />
        ))}
        {nodes.map(([x, y], i) => (
          <g key={i} className="a-in" style={d(0.5 + i * 0.08)}>
            <circle cx={x} cy={y} r="15" fill="#fff" />
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize="12" fontWeight="800" fill="#0B0B0F">{[1, 4, 5, 8, 6, 10, 7, 9][i]}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
