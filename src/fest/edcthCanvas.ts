// EDC THAILAND 2026 "내 라인업" 배경화면 (공연 시간이 아직 없어 표 대신 무대별 알약 목록)
//  - 날 하나 또는 3일 전체. 무대 색 칩 아래에 고른 아티스트를 (사진 동그라미 + 이름) 알약으로 줄바꿈하며 늘어놓는다
//  - 글자 크기는 화면에 다 들어가는 가장 큰 값으로 자동 (64 → 18), 줄마다 가운데 정렬
//  - 잠금화면 시계 자리를 비우는 옵션(lock), 사진 빼기(noPhoto)
import { canvas, fitFont, hexA, margins, RATIO_H, rr, SANS, tagRow, type Img, type Ratio } from "./festCanvas";
import type { FDay, FItem, FStage } from "./types";

export interface EdcThOpt {
  ratio: Ratio;
  lock: boolean;
  noPhoto: boolean;
  days: FDay[];
  stages: FStage[];
  /** 고른 칸 (날·무대 순서대로) */
  picks: FItem[];
  photos: Map<string, Img>;
}

const DAY_EN: Record<string, string> = { fri: "FRIDAY", sat: "SATURDAY", sun: "SUNDAY" };
const LIME = "#c8ff3a", CYAN = "#46e6ff", PINK = "#ff4fd8";

function background(ctx: CanvasRenderingContext2D, W: number, H: number) {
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
  glow(W * 0.5, H * 0.42, W * 0.9, "rgba(255,60,170,.32)");
  glow(W * 0.08, H * 0.08, W * 0.6, "rgba(70,120,255,.35)");
  glow(W * 0.95, H * 0.9, W * 0.7, "rgba(255,150,40,.22)");
}

interface Pill { it: FItem; w: number }
interface Line { pills: Pill[]; w: number }

/** 글자 크기 s 로 배치했을 때 필요한 높이와 줄 정보 */
function plan(ctx: CanvasRenderingContext2D, o: EdcThOpt, s: number, maxW: number) {
  const ph = o.noPhoto ? 0 : Math.round(s * 1.5);
  const padX = Math.round(s * 0.6), gap = Math.round(s * 0.45), rowH = Math.round(Math.max(ph, s * 1.25) + s * 0.5);
  const chipH = Math.round(s * 1.25), dayH = o.days.length > 1 ? Math.round(s * 1.6) : 0;
  ctx.font = `800 ${s}px ${SANS}`;
  const blocks: { day: FDay; stages: { st: FStage; lines: Line[] }[] }[] = [];
  let h = 0;
  for (const d of o.days) {
    const dp = o.picks.filter((i) => i.day === d.id);
    if (!dp.length) continue;
    const stages: { st: FStage; lines: Line[] }[] = [];
    h += dayH;
    for (const st of o.stages) {
      const sp = dp.filter((i) => i.stage === st.key);
      if (!sp.length) continue;
      const lines: Line[] = [{ pills: [], w: 0 }];
      let x = 0;
      for (const it of sp) {
        const tw = Math.min(ctx.measureText(it.en).width, maxW - ph - padX * 3);
        const w = (ph ? ph + Math.round(s * 0.35) : 0) + tw + padX * 2;
        if (x > 0 && x + w > maxW) {
          lines.push({ pills: [], w: 0 });
          x = 0;
        }
        const ln = lines[lines.length - 1];
        ln.pills.push({ it, w });
        ln.w = x + w;
        x += w + gap;
      }
      stages.push({ st, lines });
      h += chipH + Math.round(s * 0.45) + lines.length * (rowH + Math.round(s * 0.25)) + Math.round(s * 0.55);
    }
    blocks.push({ day: d, stages });
    h += Math.round(s * 0.4);
  }
  return { h, blocks, ph, padX, gap, rowH, chipH, dayH };
}

function circlePhoto(ctx: CanvasRenderingContext2D, img: Img, cx: number, cy: number, r: number) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  const s = Math.min(img.w, img.h);
  ctx.drawImage(img.color, (img.w - s) / 2, Math.max(0, (img.h - s) * 0.25), s, s, cx - r, cy - r, r * 2, r * 2);
  ctx.restore();
}

export function renderEdcTh(o: EdcThOpt): HTMLCanvasElement {
  const H = RATIO_H[o.ratio];
  const [cv, ctx] = canvas(H);
  const W = cv.width;
  background(ctx, W, H);
  const [top, bottom] = margins(H, o.lock, 70, 150);
  const mx = 64, maxW = W - mx * 2;

  // 머리: EDC THAILAND 2026 · MY LINEUP · 날짜
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  let y = top + 92;
  const grad = ctx.createLinearGradient(W * 0.2, 0, W * 0.8, 0);
  grad.addColorStop(0, LIME);
  grad.addColorStop(1, CYAN);
  ctx.fillStyle = grad;
  fitFont(ctx, "EDC THAILAND", W - 160, 104, "900");
  ctx.shadowColor = hexA(PINK, 0.6);
  ctx.shadowBlur = 24;
  ctx.fillText("EDC THAILAND", W / 2, y);
  ctx.shadowBlur = 0;
  y += 62;
  ctx.fillStyle = "#ffe14d";
  ctx.font = `900 46px ${SANS}`;
  ctx.fillText("2026", W / 2, y);
  y += 54;
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 30px ${SANS}`;
  const sub = o.days.length === 1 ? `MY LINEUP · ${DAY_EN[o.days[0].id] ?? o.days[0].short} ${o.days[0].short.split(" ")[0]}` : "MY LINEUP · DEC 18 – 20";
  ctx.fillText(sub, W / 2, y);
  y += 22;
  ctx.font = `700 22px ${SANS}`;
  ctx.fillStyle = "rgba(255,255,255,.7)";
  ctx.fillText("RHYTHM PARK, PHUKET", W / 2, y + 16);
  y += 56;

  // 본문: 들어가는 가장 큰 글자 크기
  const avail = H - bottom - 40 - y;
  let s = 64, p = plan(ctx, o, s, maxW);
  while (s > 18 && p.h > avail) {
    s -= 2;
    p = plan(ctx, o, s, maxW);
  }
  // 남는 공간은 위아래로 나눠 가운데 쪽에
  y += Math.max(0, (avail - p.h) / 2.4);
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  for (const b of p.blocks) {
    if (p.dayH) {
      ctx.fillStyle = LIME;
      ctx.font = `900 ${Math.round(s * 1.05)}px ${SANS}`;
      ctx.textAlign = "center";
      ctx.fillText(`${DAY_EN[b.day.id] ?? ""} · ${b.day.short.split(" ")[0]}`, W / 2, y + p.dayH / 2);
      ctx.textAlign = "left";
      y += p.dayH;
    }
    for (const { st, lines } of b.stages) {
      // 무대 칩
      ctx.font = `900 ${Math.round(s * 0.7)}px ${SANS}`;
      const cw = ctx.measureText(st.name).width + s * 1.1;
      const cx0 = (W - cw) / 2;
      ctx.fillStyle = st.color;
      rr(ctx, cx0, y, cw, p.chipH, p.chipH / 2);
      ctx.fill();
      ctx.fillStyle = st.ink;
      ctx.fillText(st.name, cx0 + s * 0.55, y + p.chipH / 2 + 1);
      y += p.chipH + Math.round(s * 0.45);
      // 아티스트 알약
      for (const ln of lines) {
        let x = (W - ln.w) / 2;
        for (const { it, w } of ln.pills) {
          ctx.fillStyle = "rgba(10,4,28,.62)";
          rr(ctx, x, y, w, p.rowH, p.rowH / 2);
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = hexA(st.color, 0.85);
          ctx.stroke();
          let tx = x + p.padX;
          const img = p.ph ? o.photos.get(it.id) : undefined;
          if (p.ph) {
            const r = p.ph / 2, cx = x + p.padX * 0.55 + r, cy = y + p.rowH / 2;
            if (img) circlePhoto(ctx, img, cx, cy, r);
            else {
              ctx.fillStyle = hexA(st.color, 0.9);
              ctx.beginPath();
              ctx.arc(cx, cy, r, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = st.ink;
              ctx.font = `900 ${Math.round(s * 0.55)}px ${SANS}`;
              ctx.textAlign = "center";
              ctx.fillText(it.en.replace(/[^A-Z0-9Ø&+ÆÉËĒ]/gi, "").slice(0, 2).toUpperCase(), cx, cy + 1);
              ctx.textAlign = "left";
            }
            tx = x + p.padX * 0.55 + p.ph + Math.round(s * 0.35);
          }
          ctx.fillStyle = "#ffffff";
          ctx.font = `800 ${s}px ${SANS}`;
          const room = x + w - p.padX - tx;
          let name = it.en;
          while (name.length > 3 && ctx.measureText(name).width > room) name = name.slice(0, -2) + "…";
          ctx.fillText(name, tx, y + p.rowH / 2 + 1);
          x += w + p.gap;
        }
        y += p.rowH + Math.round(s * 0.25);
      }
      y += Math.round(s * 0.55);
    }
    y += Math.round(s * 0.4);
  }

  // 아래: FestLock 꼬리표
  tagRow(ctx, H - bottom / 2, null, false);
  cv.dataset.layout = "lineup";
  cv.dataset.picks = String(o.picks.length);
  return cv;
}
