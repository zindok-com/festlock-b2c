// EDC THAILAND 배경화면의 배경·제목 (포스터 느낌: 보라·자주 밤하늘 + 라임→하늘색 글자, 분홍 빛)
import { compactRight, tagRow } from "./festCanvas";
import type { MultiLook } from "./festMulti";
import type { FDay } from "./types";

const W = 1080;
const SANS = '"Rubik","Noto Sans KR",system-ui,sans-serif';
const LIME = "#c8ff3a";
const CYAN = "#46e6ff";
const PINK = "#ff4fd8";
const YELLOW = "#ffe14d";

function bg(ctx: CanvasRenderingContext2D, H: number) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#160634");
  g.addColorStop(0.5, "#3a0b58");
  g.addColorStop(1, "#0d0424");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const glow = (x: number, y: number, r: number, c: string) => {
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, c);
    rg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, W, H);
  };
  glow(W * 0.5, H * 0.42, W * 0.9, "rgba(255,60,170,.28)");
  glow(W * 0.08, H * 0.08, W * 0.6, "rgba(70,120,255,.32)");
  glow(W * 0.95, H * 0.9, W * 0.7, "rgba(255,150,40,.2)");
  ctx.strokeStyle = "rgba(200,255,58,.45)";
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, W - 28, H - 28);
}

/** "EDC THAILAND" (라임 → 하늘색, 분홍 빛) */
function logo(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, align: CanvasTextAlign) {
  ctx.save();
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.font = "900 " + size + "px " + SANS;
  const w = ctx.measureText("EDC THAILAND").width;
  const x0 = align === "center" ? x - w / 2 : align === "right" ? x - w : x;
  const g = ctx.createLinearGradient(x0, 0, x0 + w, 0);
  g.addColorStop(0, LIME);
  g.addColorStop(1, CYAN);
  ctx.shadowColor = "rgba(255,79,216,.6)";
  ctx.shadowBlur = size * 0.25;
  ctx.fillStyle = g;
  ctx.fillText("EDC THAILAND", x, y);
  ctx.restore();
}

function title(ctx: CanvasRenderingContext2D, top: number, compact: boolean, day: FDay): number {
  if (compact) {
    logo(ctx, 60, top + 68, 54, "left");
    compactRight(ctx, day.short, top, 300, YELLOW);
    tagRow(ctx, top + 120, null, false, 20);
    return top + 150;
  }
  logo(ctx, W / 2, top + 90, 92, "center");
  tagRow(ctx, top + 140, "2026 · RHYTHM PARK · PHUKET", false, 24, YELLOW);
  return top + 176;
}

export const EDCTH_LOOK: MultiLook = {
  bg,
  title,
  time: "rgba(245,238,255,.8)",
  line: "rgba(245,238,255,.14)",
  fold: PINK,
  name: "#ffffff",
  nameSub: "rgba(245,238,255,.68)",
  labelBg: "rgba(21,6,48,.92)",
};
