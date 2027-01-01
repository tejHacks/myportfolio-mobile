"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { bestApps } from "@/data/projects";

const W = 320;
const H = 683;
const ROW = 36;
const FLOOR = H - 110;
/** Rows kept on screen before the view starts to climb. */
const VISIBLE = 9;
const PERFECT = 5;
const KEY = "stack-best";
const colors = bestApps.map((p) => p.color);

type Block = { x: number; w: number };
type Scrap = Block & { y: number; v: number; color: string };

const first: Block = { x: 70, w: 180 };

function newGame() {
  return { tower: [first], moving: { x: 0, w: first.w }, dir: 1, scraps: [] as Scrap[], climb: 0, glow: 0, over: false };
}

function readBest() {
  try {
    return Number(localStorage.getItem(KEY)) || 0;
  } catch {
    return 0;
  }
}

/** Drop each block on the one below. Whatever hangs over the edge is cut off. */
export function StackGame({ onClose }: { onClose: () => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const surface = useRef<HTMLButtonElement>(null);
  const again = useRef<HTMLButtonElement>(null);
  const game = useRef(newGame());
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [over, setOver] = useState(false);

  useEffect(() => {
    setBest(readBest());
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const ratio = Math.min(window.devicePixelRatio || 1, 2) * 1.1;
    el.width = W * ratio;
    el.height = H * ratio;
    ctx.scale(ratio, ratio);

    let frame = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const g = game.current;
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;

      const height = g.tower.length;
      if (!g.over) {
        g.moving.x += g.dir * Math.min(140 + height * 6, 330) * dt;
        if (g.moving.x + g.moving.w > W) { g.moving.x = W - g.moving.w; g.dir = -1; }
        if (g.moving.x < 0) { g.moving.x = 0; g.dir = 1; }
      }
      const target = Math.max(0, height - VISIBLE) * ROW;
      g.climb += (target - g.climb) * Math.min(1, dt * 8);
      g.glow = Math.max(0, g.glow - dt * 3);
      g.scraps = g.scraps.filter((s) => { s.v += 1300 * dt; s.y += s.v * dt; return s.y < H + 60; });

      ctx.clearRect(0, 0, W, H);
      const block = (x: number, y: number, w: number, color: string) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x, y, Math.max(w, 1), ROW - 3, Math.min(8, w / 2));
        ctx.fill();
        // A light top edge keeps the darkest app colours readable on the dark screen.
        ctx.fillStyle = "rgb(255 255 255 / 0.28)";
        ctx.fillRect(x + Math.min(8, w / 2), y, Math.max(0, w - 16), 2);
      };
      const top = (row: number) => FLOOR - row * ROW + g.climb;
      g.tower.forEach((b, i) => top(i) < H && block(b.x, top(i), b.w, colors[i % colors.length]));
      if (g.glow > 0) {
        const b = g.tower[height - 1];
        ctx.fillStyle = `rgb(255 255 255 / ${g.glow * 0.7})`;
        ctx.beginPath();
        ctx.roundRect(b.x, top(height - 1), b.w, ROW - 3, 8);
        ctx.fill();
      }
      g.scraps.forEach((s) => block(s.x, s.y, s.w, s.color));
      if (!g.over) block(g.moving.x, top(height), g.moving.w, colors[height % colors.length]);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    (over ? again : surface).current?.focus({ preventScroll: true });
  }, [over]);

  const drop = useCallback(() => {
    const g = game.current;
    if (g.over) return;
    const below = g.tower[g.tower.length - 1];
    const row = g.tower.length;
    const y = FLOOR - row * ROW + g.climb;
    const color = colors[row % colors.length];
    const { x, w } = g.moving;
    const left = Math.max(x, below.x);
    const right = Math.min(x + w, below.x + below.w);

    if (right <= left) {
      g.scraps.push({ x, w, y, v: 0, color });
      g.over = true;
      const total = row - 1;
      if (total > readBest()) {
        try { localStorage.setItem(KEY, String(total)); } catch { /* the score still shows */ }
        setBest(total);
      }
      setOver(true);
      return;
    }
    if (Math.abs(x - below.x) <= PERFECT) {
      g.tower.push({ ...below });
      g.glow = 1;
    } else {
      g.tower.push({ x: left, w: right - left });
      if (x < left) g.scraps.push({ x, w: left - x, y, v: 0, color });
      if (x + w > right) g.scraps.push({ x: right, w: x + w - right, y, v: 0, color });
    }
    const next = g.tower[g.tower.length - 1].w;
    // Come in from alternate sides so the timing can't be learned by heart.
    g.dir = row % 2 ? -1 : 1;
    g.moving = { x: row % 2 ? W - next : 0, w: next };
    setScore(row);
  }, []);

  const restart = () => {
    game.current = newGame();
    setScore(0);
    setOver(false);
  };

  return (
    <div className="absolute inset-0 text-white">
      <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />
      <button
        ref={surface}
        type="button"
        aria-label="Drop the block"
        onPointerDown={(e) => { if (e.button === 0) drop(); }}
        onClick={(e) => { if (e.detail === 0) drop(); }}
        disabled={over}
        className="absolute inset-0 touch-manipulation select-none outline-none focus-visible:outline-none"
      />
      <div className="pointer-events-none absolute inset-x-0 top-16 text-center">
        <p className="display text-6xl font-bold tabular-nums leading-none">{score}</p>
        {score === 0 && !over && <p className="mt-3 text-[15px] text-white/75">Tap to drop the block</p>}
      </div>
      {over && (
        <div role="status" className="absolute inset-x-0 top-36 flex flex-col items-center gap-5 text-center">
          <p className="text-[17px] text-white/80">{score > 0 && score >= best ? "Your best so far." : `Your best is ${best}.`}</p>
          <button ref={again} type="button" onClick={restart} className="min-h-12 rounded-full bg-accent px-7 font-semibold text-[#16151a] active:scale-95">Play again</button>
        </div>
      )}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#16151a] from-45% to-transparent" />
      <button type="button" onClick={onClose} aria-label="Close the game" className="absolute inset-x-0 bottom-1 mx-auto grid h-10 w-44 place-items-center">
        <span className="h-[5px] w-32 rounded-full bg-white" />
      </button>
    </div>
  );
}
