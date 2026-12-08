import type { ResultTheme } from "./result-themes";

export interface ResultCardData {
  quizName: string;
  name: string;
  title: string;
  quote: string;
  match: number;
  symbol: string;
}

export function downloadResultImage(
  theme: ResultTheme,
  data: ResultCardData,
  orientation: "square" | "portrait" = "square"
) {
  const isSquare = orientation === "square";
  const w = isSquare ? 1080 : 1000;
  const h = isSquare ? 1080 : 1500;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, w, h);

  const margin = Math.round(w * 0.06);
  const cardW = w - margin * 2;
  const cardH = h - margin * 2;
  const grad = ctx.createLinearGradient(0, margin, cardW, cardH);
  grad.addColorStop(0, theme.cardColors[0]);
  grad.addColorStop(1, theme.cardColors[1]);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(margin, margin, cardW, cardH, 48);
  ctx.fill();

  const cx = w / 2;
  let y = margin + cardH * 0.12;
  const s = w / 1080; // scale text relative to width

  ctx.textAlign = "center";
  ctx.fillStyle = theme.subtext;
  ctx.font = `700 ${26 * s}px Nunito, sans-serif`;
  ctx.fillText(data.quizName.toUpperCase(), cx, y);

  y += cardH * 0.13;
  ctx.font = `${150 * s}px sans-serif`;
  ctx.fillText(data.symbol, cx, y + 40 * s);

  y += cardH * 0.22;
  ctx.fillStyle = theme.text;
  ctx.font = `900 ${92 * s}px Nunito, sans-serif`;
  ctx.fillText(data.name, cx, y);

  y += 64 * s;
  ctx.fillStyle = theme.subtext;
  ctx.font = `italic 500 ${38 * s}px Nunito, sans-serif`;
  ctx.fillText(data.title, cx, y);

  y += 96 * s;
  const badgeText = `${data.match}% MATCH`;
  ctx.font = `800 ${34 * s}px Nunito, sans-serif`;
  const badgeW = ctx.measureText(badgeText).width + 72 * s;
  const badgeH = 72 * s;
  ctx.fillStyle = theme.accent;
  ctx.beginPath();
  ctx.roundRect(cx - badgeW / 2, y - badgeH / 2, badgeW, badgeH, badgeH / 2);
  ctx.fill();
  ctx.fillStyle = theme.bg;
  ctx.fillText(badgeText, cx, y + 12 * s);

  y += cardH * 0.14;
  ctx.fillStyle = theme.text;
  ctx.font = `italic 600 ${40 * s}px Nunito, sans-serif`;
  wrapText(ctx, `"${data.quote}"`, cx, y, cardW * 0.8, 56 * s);

  ctx.fillStyle = theme.subtext;
  ctx.font = `600 ${26 * s}px Nunito, sans-serif`;
  ctx.fillText("which character are you? · alltest", cx, h - margin - 48 * s);

  const link = document.createElement("a");
  link.download = `${data.name.toLowerCase().replace(/\s+/g, "-")}-result-${theme.id}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(" ");
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = word;
      y += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, y);
}
