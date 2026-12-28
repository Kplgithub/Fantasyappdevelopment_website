"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Live AI match: ten AI agents play 5-a-side on a canvas. The overlay shows
 * what the AI "sees" and decides: vision cone, pass options with success
 * odds, predicted run paths, a heatmap and a live win probability.
 * Pauses when off screen; reduced-motion users get one still frame.
 */

type Agent = { x: number; y: number; vx: number; vy: number; team: 0 | 1; n: number; hx: number; hy: number };
type Log = { id: number; t: string; p: number; team: 0 | 1 };

const W = 960;
const H = 540;
const GOAL = 150; // goal mouth height
const BLUE = "#3B8BFF";
const RED = "#FF5A6A";

const FORM: [number, number][] = [
  [0.08, 0.5],
  [0.28, 0.25],
  [0.28, 0.75],
  [0.5, 0.38],
  [0.5, 0.62],
];

const PLAYS = ["Pass", "Through ball", "Switch play", "Wall pass", "Cut-back"];

function dist(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

/** Distance from point p to segment a-b. */
function segDist(p: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const l = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

export default function AiArena({ compact = false }: { compact?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const [win, setWin] = useState(52);
  const [logs, setLogs] = useState<Log[]>([]);
  const [ms, setMs] = useState(4.2);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Heatmap layer, drawn at quarter size.
    const heat = document.createElement("canvas");
    heat.width = W / 4;
    heat.height = H / 4;
    const hctx = heat.getContext("2d")!;

    const agents: Agent[] = [];
    FORM.forEach(([fx, fy], i) => {
      agents.push({ x: fx * W, y: fy * H, vx: 0, vy: 0, team: 0, n: [1, 4, 5, 8, 10][i], hx: fx, hy: fy });
      agents.push({ x: (1 - fx) * W, y: fy * H, vx: 0, vy: 0, team: 1, n: [1, 3, 6, 7, 9][i], hx: 1 - fx, hy: fy });
    });
    const ball = { x: W / 2, y: H / 2, tx: W / 2, ty: H / 2, owner: agents[6] as Agent | null, flying: false, speed: 0 };
    let nextDecision = 0.8;
    let options: { to: Agent; p: number }[] = [];
    let best: Agent | null = null;
    let t = 0;
    let last = performance.now();
    let raf = 0;
    let running = false;
    let logId = 0;
    let winP = 52;
    const sc: [number, number] = [0, 0];

    const pushLog = (text: string, p: number, team: 0 | 1) => {
      logId += 1;
      const entry = { id: logId, t: text, p, team };
      setLogs((l) => [entry, ...l].slice(0, compact ? 3 : 5));
    };

    const reset = (team: 0 | 1) => {
      agents.forEach((a) => {
        a.x = a.hx * W;
        a.y = a.hy * H;
        a.vx = a.vy = 0;
      });
      const kicker = agents.find((a) => a.team === team && a.n === (team === 0 ? 8 : 7))!;
      ball.owner = kicker;
      ball.flying = false;
      ball.x = kicker.x;
      ball.y = kicker.y;
      nextDecision = 1;
    };

    const goalX = (team: 0 | 1) => (team === 0 ? W - 18 : 18);

    const decide = () => {
      const o = ball.owner;
      if (!o) return;
      const mates = agents.filter((a) => a.team === o.team && a !== o);
      const opp = agents.filter((a) => a.team !== o.team);
      const dir = o.team === 0 ? 1 : -1;
      // Shoot when close enough.
      const gx = goalX(o.team);
      if (Math.abs(gx - o.x) < 230) {
        const keeper = opp.find((a) => a.n === 1)!;
        const aimY = H / 2 + (keeper.y > H / 2 ? -1 : 1) * (GOAL / 2 - 14);
        const p = Math.max(18, Math.min(74, 70 - segDist(keeper, o, { x: gx, y: aimY }) * -0.2 - Math.abs(gx - o.x) / 8));
        ball.owner = null;
        ball.flying = true;
        ball.tx = gx + dir * 10;
        ball.ty = aimY + (Math.random() - 0.5) * 30;
        ball.speed = 720;
        pushLog(`${o.team ? "Red" : "Blue"} #${o.n} · Shot, far corner`, Math.round(p), o.team);
        options = [];
        return;
      }
      options = mates
        .filter((m) => m.n !== 1)
        .map((m) => {
          const lane = Math.min(...opp.map((d) => segDist(d, o, m)));
          const forward = ((m.x - o.x) * dir) / W;
          const p = Math.max(8, Math.min(97, 40 + lane * 0.9 + forward * 60 - dist(o, m) * 0.03));
          return { to: m, p: Math.round(p) };
        })
        .sort((a, b) => b.p - a.p);
      const pick = options[0];
      if (!pick) return;
      best = pick.to;
      // Run with the ball if nobody is close and the lane ahead is open.
      const pressure = Math.min(...opp.map((d) => dist(d, o)));
      if (pressure > 120 && Math.random() < 0.45) {
        pushLog(`${o.team ? "Red" : "Blue"} #${o.n} · Carry forward, space ahead`, Math.min(96, Math.round(60 + pressure / 6)), o.team);
        nextDecision = 0.9;
        return;
      }
      const intercept = opp.some((d) => segDist(d, o, pick.to) < 16);
      ball.owner = null;
      ball.flying = true;
      ball.tx = pick.to.x + pick.to.vx * 0.4;
      ball.ty = pick.to.y + pick.to.vy * 0.4;
      ball.speed = 520;
      const play = PLAYS[Math.floor(Math.random() * PLAYS.length)];
      pushLog(`${o.team ? "Red" : "Blue"} #${o.n} → #${pick.to.n} · ${play}`, pick.p, o.team);
      if (intercept) nextDecision = 0;
    };

    const step = (dt: number) => {
      t += dt;
      const o = ball.owner;
      // Movement targets.
      agents.forEach((a) => {
        const attacking = (o && o.team === a.team) || (!o && a.team === (ball.tx > W / 2 ? 0 : 1));
        const dir = a.team === 0 ? 1 : -1;
        let tx = a.hx * W;
        let ty = a.hy * H;
        if (a.n === 1) {
          tx = a.team === 0 ? 34 : W - 34;
          ty = Math.max(H / 2 - GOAL / 2, Math.min(H / 2 + GOAL / 2, ball.y));
        } else if (a === o) {
          tx = a.x + dir * 120;
          ty = a.y + (H / 2 - a.y) * 0.3 + Math.sin(t * 2 + a.n) * 40;
        } else {
          const shift = (ball.x - W / 2) * 0.55;
          tx = a.hx * W + shift + (attacking ? dir * 110 : -dir * 30);
          ty = a.hy * H + (ball.y - H / 2) * 0.35 + Math.sin(t * 1.3 + a.n) * 18;
        }
        // Two nearest defenders press the ball.
        if (o && a.team !== o.team && a.n !== 1) {
          const rank = agents
            .filter((d) => d.team === a.team && d.n !== 1)
            .sort((p, q) => dist(p, ball) - dist(q, ball))
            .indexOf(a);
          if (rank === 0) {
            tx = ball.x;
            ty = ball.y;
          } else if (rank === 1) {
            tx = (ball.x + goalX(o.team === 0 ? 1 : 0)) / 2;
            ty = (ball.y + H / 2) / 2;
          }
        }
        tx = Math.max(20, Math.min(W - 20, tx));
        ty = Math.max(20, Math.min(H - 20, ty));
        const max = a === o ? 92 : 118;
        const ax = (tx - a.x) * 2.2 - a.vx * 1.6;
        const ay = (ty - a.y) * 2.2 - a.vy * 1.6;
        a.vx += ax * dt;
        a.vy += ay * dt;
        const sp = Math.hypot(a.vx, a.vy);
        if (sp > max) {
          a.vx = (a.vx / sp) * max;
          a.vy = (a.vy / sp) * max;
        }
        a.x += a.vx * dt;
        a.y += a.vy * dt;
      });
      // Light separation so agents don't overlap.
      for (let i = 0; i < agents.length; i++)
        for (let j = i + 1; j < agents.length; j++) {
          const a = agents[i];
          const b = agents[j];
          const d = dist(a, b);
          if (d > 0 && d < 24) {
            const push = (24 - d) / 2;
            a.x -= ((b.x - a.x) / d) * push;
            a.y -= ((b.y - a.y) / d) * push;
            b.x += ((b.x - a.x) / d) * push;
            b.y += ((b.y - a.y) / d) * push;
          }
        }

      // Ball.
      if (o) {
        const dir = o.team === 0 ? 1 : -1;
        ball.x += (o.x + dir * 12 - ball.x) * Math.min(1, dt * 12);
        ball.y += (o.y + 4 - ball.y) * Math.min(1, dt * 12);
        // Tackle.
        const tackler = agents.find((a) => a.team !== o.team && dist(a, o) < 17);
        if (tackler && Math.random() < dt * 2.4) {
          ball.owner = tackler;
          pushLog(`${tackler.team ? "Red" : "Blue"} #${tackler.n} · Tackle won`, 100, tackler.team);
          nextDecision = 0.7;
          options = [];
        }
        nextDecision -= dt;
        if (nextDecision <= 0) {
          decide();
          nextDecision = 1 + Math.random() * 0.9;
        }
      } else if (ball.flying) {
        const dx = ball.tx - ball.x;
        const dy = ball.ty - ball.y;
        const d = Math.hypot(dx, dy);
        const mv = ball.speed * dt;
        if (d <= mv) {
          ball.x = ball.tx;
          ball.y = ball.ty;
          ball.flying = false;
        } else {
          ball.x += (dx / d) * mv;
          ball.y += (dy / d) * mv;
        }
        // Goal?
        if ((ball.x <= 20 || ball.x >= W - 20) && Math.abs(ball.y - H / 2) < GOAL / 2) {
          const scorer: 0 | 1 = ball.x > W / 2 ? 0 : 1;
          sc[scorer] += 1;
          setScore([sc[0], sc[1]]);
          pushLog(`GOAL · ${scorer ? "Red" : "Blue"} scores`, 100, scorer);
          reset(scorer === 0 ? 1 : 0);
          return;
        }
        // Catch by any nearby agent (intended receiver or interceptor).
        const catcher = agents
          .filter((a) => dist(a, ball) < 15)
          .sort((p, q) => dist(p, ball) - dist(q, ball))[0];
        if (catcher && (!ball.flying || dist(ball, { x: ball.tx, y: ball.ty }) < 200)) {
          if (catcher !== best && best && catcher.team !== best.team) pushLog(`${catcher.team ? "Red" : "Blue"} #${catcher.n} · Interception`, 100, catcher.team);
          ball.owner = catcher;
          ball.flying = false;
          nextDecision = 0.5 + Math.random() * 0.6;
          options = [];
        }
      } else {
        // Loose ball: nearest agent picks it up.
        const near = agents.slice().sort((p, q) => dist(p, ball) - dist(q, ball))[0];
        if (dist(near, ball) < 16) {
          ball.owner = near;
          nextDecision = 0.5;
        } else {
          near.vx += (ball.x - near.x) * dt * 4;
          near.vy += (ball.y - near.y) * dt * 4;
        }
        if (ball.x < 10 || ball.x > W - 10 || ball.y < 10 || ball.y > H - 10) reset(ball.x > W / 2 ? 0 : 1);
      }

      // Win probability drifts with possession, field position and score.
      const poss = ball.owner ? (ball.owner.team === 0 ? 1 : -1) : 0;
      const target = 50 + (sc[0] - sc[1]) * 14 + poss * ((ball.x / W - 0.5) * 18 + 3);
      winP += (Math.max(6, Math.min(94, target)) - winP) * dt * 0.8;
    };

    const draw = () => {
      // Pitch.
      ctx.clearRect(0, 0, W, H);
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#07131F");
      g.addColorStop(1, "#0A0F1E");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 12; i++) {
        if (i % 2) continue;
        ctx.fillStyle = "rgba(255,255,255,.018)";
        ctx.fillRect((i * W) / 12, 0, W / 12, H);
      }
      // Heatmap.
      hctx.globalCompositeOperation = "destination-out";
      hctx.fillStyle = "rgba(0,0,0,.03)";
      hctx.fillRect(0, 0, heat.width, heat.height);
      hctx.globalCompositeOperation = "lighter";
      agents.forEach((a) => {
        hctx.fillStyle = a.team === 0 ? "rgba(59,139,255,.022)" : "rgba(255,90,106,.022)";
        hctx.beginPath();
        hctx.arc(a.x / 4, a.y / 4, 7, 0, Math.PI * 2);
        hctx.fill();
      });
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.filter = "blur(6px)";
      ctx.drawImage(heat, 0, 0, W, H);
      ctx.restore();

      ctx.strokeStyle = "rgba(156,198,255,.22)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(14, 14, W - 28, H - 28);
      ctx.beginPath();
      ctx.moveTo(W / 2, 14);
      ctx.lineTo(W / 2, H - 14);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, 62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeRect(14, H / 2 - 110, 110, 220);
      ctx.strokeRect(W - 124, H / 2 - 110, 110, 220);
      ctx.lineWidth = 4;
      ctx.strokeStyle = "rgba(255,255,255,.55)";
      ctx.beginPath();
      ctx.moveTo(14, H / 2 - GOAL / 2);
      ctx.lineTo(14, H / 2 + GOAL / 2);
      ctx.moveTo(W - 14, H / 2 - GOAL / 2);
      ctx.lineTo(W - 14, H / 2 + GOAL / 2);
      ctx.stroke();

      const o = ball.owner;
      // Vision cone of the ball carrier.
      if (o) {
        const dir = o.team === 0 ? 0 : Math.PI;
        const cone = ctx.createRadialGradient(o.x, o.y, 10, o.x, o.y, 260);
        cone.addColorStop(0, o.team === 0 ? "rgba(59,139,255,.32)" : "rgba(255,90,106,.32)");
        cone.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = cone;
        ctx.beginPath();
        ctx.moveTo(o.x, o.y);
        ctx.arc(o.x, o.y, 260, dir - 0.62, dir + 0.62);
        ctx.closePath();
        ctx.fill();
        // Pass options with odds.
        ctx.font = "600 12px ui-monospace, SFMono-Regular, Menlo, monospace";
        options.slice(0, 3).forEach((op, i) => {
          const top = i === 0;
          ctx.setLineDash(top ? [] : [5, 6]);
          ctx.lineWidth = top ? 2 : 1.2;
          ctx.strokeStyle = top ? "rgba(61,220,132,.9)" : "rgba(255,255,255,.35)";
          ctx.beginPath();
          ctx.moveTo(o.x, o.y);
          ctx.lineTo(op.to.x, op.to.y);
          ctx.stroke();
          ctx.setLineDash([]);
          const mx = (o.x + op.to.x) / 2;
          const my = (o.y + op.to.y) / 2 - 8;
          const label = `${op.p}%`;
          const w = ctx.measureText(label).width + 12;
          ctx.fillStyle = top ? "rgba(61,220,132,.95)" : "rgba(10,14,25,.85)";
          ctx.beginPath();
          ctx.roundRect(mx - w / 2, my - 10, w, 19, 6);
          ctx.fill();
          ctx.fillStyle = top ? "#04130A" : "rgba(255,255,255,.8)";
          ctx.fillText(label, mx - w / 2 + 6, my + 4);
        });
      }
      // Predicted runs.
      agents.forEach((a) => {
        if (Math.hypot(a.vx, a.vy) < 30) return;
        ctx.strokeStyle = a.team === 0 ? "rgba(59,139,255,.45)" : "rgba(255,90,106,.45)";
        ctx.setLineDash([2, 5]);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(a.x + a.vx * 0.7, a.y + a.vy * 0.7);
        ctx.stroke();
        ctx.setLineDash([]);
      });
      // Agents.
      agents.forEach((a) => {
        const c = a.team === 0 ? BLUE : RED;
        ctx.shadowColor = c;
        ctx.shadowBlur = a === o ? 24 : 12;
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.n === 1 ? 10 : 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
        if (a === o) {
          ctx.strokeStyle = "#fff";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(a.x, a.y, 17 + Math.sin(t * 6) * 2, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = "#fff";
        ctx.font = "700 10px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(String(a.n), a.x, a.y + 3.5);
        ctx.textAlign = "left";
      });
      // Ball.
      ctx.shadowColor = "#fff";
      ctx.shadowBlur = 14;
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      if (ball.flying) {
        ctx.strokeStyle = "rgba(255,255,255,.5)";
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(ball.x, ball.y);
        ctx.lineTo(ball.tx, ball.ty);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    };

    let uiTick = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t0 = performance.now();
      step(dt);
      draw();
      uiTick += dt;
      if (uiTick > 0.5) {
        uiTick = 0;
        setWin(Math.round(winP));
        setMs(Math.round((performance.now() - t0 + 2.6) * 10) / 10);
      }
      if (running) raf = requestAnimationFrame(frame);
    };

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      for (let i = 0; i < 120; i++) step(1 / 30);
      draw();
      return;
    }

    const io = new IntersectionObserver((entries) => {
      const vis = entries.some((e) => e.isIntersecting);
      if (vis && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!vis && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [compact]);

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/12 bg-[#060A14] shadow-[0_40px_120px_-40px_rgba(16,120,248,.6)]">
      {/* Window bar */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[.03] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </span>
          <span className="ml-2 flex items-center gap-2 text-[12px] font-medium text-white/80">
            <span className="live-dot" aria-hidden="true" />
            AI Match Engine · live simulation
          </span>
        </div>
        <span className="hidden font-mono text-[11px] text-white/45 sm:block">10 agents · {ms}ms / decision</span>
      </div>

      <div className="relative">
        <canvas ref={canvasRef} className="block aspect-[16/9] w-full" role="img" aria-label="Live simulation of ten AI players in a 5-a-side match, showing vision cones, pass options with success odds and predicted runs" />

        {/* Score + win probability HUD */}
        <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-xl border border-white/10 bg-[#060A14]/80 px-3 py-2 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#3B8BFF]" />
          <span className="display text-[15px] font-bold tabular-nums text-white">{score[0]} : {score[1]}</span>
          <span className="h-2 w-2 rounded-full bg-[#FF5A6A]" />
        </div>
        <div className="pointer-events-none absolute right-3 top-3 w-[150px] rounded-xl border border-white/10 bg-[#060A14]/80 px-3 py-2 backdrop-blur-md sm:w-[190px]">
          <div className="flex justify-between font-mono text-[10px] uppercase tracking-[.08em] text-white/55">
            <span>Win prob.</span>
            <span className="text-white">{win}%</span>
          </div>
          <div className="mt-1.5 flex h-1.5 overflow-hidden rounded-full bg-[#FF5A6A]">
            <div className="h-full bg-[#3B8BFF] transition-[width] duration-500" style={{ width: `${win}%` }} />
          </div>
        </div>
      </div>

      {/* Decision log */}
      <div className={`grid gap-0 border-t border-white/10 ${compact ? "" : "md:grid-cols-[1fr_auto]"}`}>
        <ul className="flex min-h-[96px] flex-col gap-1.5 px-4 py-3" aria-live="off">
          {logs.length === 0 && <li className="font-mono text-[12px] text-white/40">AI agents warming up…</li>}
          {logs.map((l, i) => (
            <li key={l.id} className={`flex items-center justify-between gap-3 font-mono text-[11.5px] md:text-[12px] transition-opacity ${i ? "opacity-60" : "opacity-100"}`}>
              <span className="flex min-w-0 items-center gap-2 text-white/85">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${l.team ? "bg-[#FF5A6A]" : "bg-[#3B8BFF]"}`} />
                <span className="truncate">{l.t}</span>
              </span>
              <span className="shrink-0 text-[#3DDC84]">{l.p}%</span>
            </li>
          ))}
        </ul>
        {!compact && (
          <div className="hidden grid-cols-3 border-l border-white/10 md:grid">
            {[
              ["Model", "RL policy"],
              ["Inputs", "22 features"],
              ["Trained", "2M matches"],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col justify-center border-r border-white/10 px-5 last:border-r-0">
                <span className="font-mono text-[10px] uppercase tracking-[.1em] text-white/45">{k}</span>
                <span className="display mt-1 text-[15px] font-bold text-white">{v}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
