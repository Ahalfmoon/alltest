import type { ResultTheme } from "./result-themes";

export interface LeaderboardEntry {
  name: string;
  symbol: string;
  raw: number;
  pct: number;
  rank: number;
  isMine: boolean;
}

export interface ResultCardData {
  quizName: string;
  name: string;
  title: string;
  quote: string;
  match: number;
  symbol: string;
  rank: number;
  topPercent: string;
  percentile: number;
  certId: string;
  comparisonLabel: string;
  leaderboard: LeaderboardEntry[];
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
  const s = w / 1080; // scale factor

  // --- Top badges: rank + top % + alignment ---
  ctx.textAlign = "center";

  let y = margin + 72 * s;

  const rankBadge = `#${data.rank} of ${data.leaderboard.length}`;
  const topBadge = data.topPercent;
  const alignBadge = `${data.match}% ALIGNMENT`;

  const badges = [
    { text: rankBadge, bg: theme.accent, fg: theme.bg, bold: true },
    { text: topBadge, bg: "transparent", fg: theme.text, bold: true, border: theme.text },
    { text: alignBadge, bg: "transparent", fg: theme.subtext, bold: false },
  ];

  ctx.font = `900 ${28 * s}px Nunito, sans-serif`;
  const gap = 16 * s;
  const totalW = badges.reduce((acc, b) => {
    const textW = ctx.measureText(b.text).width;
    const padW = b.border ? (textW + 40 * s) : textW + 48 * s;
    return acc + padW;
  }, 0) + gap * (badges.length - 1);

  let bx = cx - totalW / 2;
  for (const b of badges) {
    const textW = ctx.measureText(b.text).width;
    const padH = 46 * s;
    const padW = b.border ? textW + 40 * s : textW + 48 * s;
    if (b.bg !== "transparent") {
      ctx.fillStyle = b.bg;
      ctx.beginPath();
      ctx.roundRect(bx, y - padH / 2, padW, padH, padH / 2);
      ctx.fill();
    }
    if (b.border) {
      ctx.strokeStyle = b.border;
      ctx.lineWidth = 3 * s;
      ctx.beginPath();
      ctx.roundRect(bx, y - padH / 2, padW, padH, padH / 2);
      ctx.stroke();
    }
    ctx.fillStyle = b.fg;
    ctx.font = `${b.bold ? 900 : 700} ${b.bold ? 24 : 22}${s}px Nunito, sans-serif`;
    ctx.fillText(b.text, bx + padW / 2, y + 8 * s);
    bx += padW + gap;
  }

  y += 72 * s;

  // --- Big symbol ---
  ctx.font = `${180 * s}px sans-serif`;
  ctx.fillStyle = theme.text;
  ctx.fillText(data.symbol, cx, y + 130 * s);

  y += 170 * s;

  // --- Name ---
  ctx.font = `900 ${78 * s}px Nunito, sans-serif`;
  ctx.fillStyle = theme.text;
  wrapTextCenter(ctx, data.name, cx, y, cardW * 0.86, 90 * s);

  y += 80 * s;

  // --- Title ---
  ctx.font = `italic 500 ${34 * s}px Nunito, sans-serif`;
  ctx.fillStyle = theme.subtext;
  wrapTextCenter(ctx, `"${data.title}"`, cx, y, cardW * 0.82, 46 * s);

  y += 70 * s;

  // --- Quote ---
  ctx.font = `italic 600 ${28 * s}px Nunito, sans-serif`;
  ctx.fillStyle = theme.text;
  wrapTextCenter(ctx, `"${data.quote}"`, cx, y, cardW * 0.78, 40 * s);

  y += 78 * s;

  // --- Leaderboard section ---
  const lbTop = y;
  const lbLabelH = 36 * s;
  const rowH = 66 * s;
  const lbRows = data.leaderboard.length;
  const lbTotalH = lbLabelH + lbRows * rowH + 16 * s;
  const lbX = margin + 40 * s;
  const lbW = cardW - 80 * s;

  // Label row background
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.beginPath();
  ctx.roundRect(lbX, lbTop, lbW, lbTotalH, 20 * s);
  ctx.fill();

  // Label
  ctx.textAlign = "left";
  ctx.font = `800 ${22 * s}px Nunito, sans-serif`;
  ctx.fillStyle = theme.subtext;
  ctx.fillText("FULL LEADERBOARD", lbX + 20 * s, lbTop + lbLabelH - 8 * s);

  const maxRaw = Math.max(...data.leaderboard.map((e) => e.raw));
  const barAreaX = lbX + 60 * s;
  const barAreaW = lbW - 100 * s;

  data.leaderboard.forEach((entry, i) => {
    const rowY = lbTop + lbLabelH + i * rowH + 10 * s;

    // Rank number
    ctx.textAlign = "center";
    ctx.font = `900 ${22 * s}px Nunito, sans-serif`;
    ctx.fillStyle = entry.isMine ? theme.accent : theme.subtext;
    ctx.fillText(String(entry.rank), lbX + 22 * s, rowY + 36 * s);

    // Symbol
    ctx.font = `${32 * s}px sans-serif`;
    ctx.fillStyle = theme.text;
    ctx.textAlign = "center";
    ctx.fillText(entry.symbol, lbX + 46 * s, rowY + 36 * s);

    // Name (truncate)
    ctx.textAlign = "left";
    ctx.font = `${entry.isMine ? 800 : 600} ${20 * s}px Nunito, sans-serif`;
    ctx.fillStyle = entry.isMine ? theme.text : theme.subtext;
    let displayName = entry.name;
    const nameMax = barAreaW * 0.42;
    let dw = ctx.measureText(displayName).width;
    if (dw > nameMax) {
      while (dw > nameMax - 30 * s && displayName.length > 4) {
        displayName = displayName.slice(0, -1);
        dw = ctx.measureText(displayName).width;
      }
      displayName = displayName.slice(0, -1) + "…";
    }
    ctx.fillText(displayName, barAreaX, rowY + 26 * s);

    // Score
    ctx.textAlign = "right";
    ctx.font = `900 ${18 * s}px Nunito, sans-serif`;
    ctx.fillStyle = entry.isMine ? theme.accent : theme.subtext;
    ctx.fillText(`${entry.raw}`, lbX + lbW - 12 * s, rowY + 26 * s);
    ctx.font = `700 ${14 * s}px Nunito, sans-serif`;
    ctx.fillStyle = theme.subtext;
    ctx.fillText(`pts`, lbX + lbW - 12 * s, rowY + 46 * s);

    // Bar track
    const barY = rowY + 42 * s;
    const barH = 10 * s;
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    ctx.beginPath();
    ctx.roundRect(barAreaX, barY, barAreaW, barH, barH / 2);
    ctx.fill();

    // Bar fill
    const barPct = maxRaw > 0 ? entry.raw / maxRaw : 0;
    const fillW = barAreaW * barPct;
    const barGrad = ctx.createLinearGradient(barAreaX, 0, barAreaX + fillW, 0);
    if (entry.isMine) {
      barGrad.addColorStop(0, theme.cardColors[0]);
      barGrad.addColorStop(1, theme.accent);
    } else {
      barGrad.addColorStop(0, "rgba(255,255,255,0.22)");
      barGrad.addColorStop(1, "rgba(255,255,255,0.12)");
    }
    ctx.fillStyle = barGrad;
    ctx.beginPath();
    ctx.roundRect(barAreaX, barY, Math.max(fillW, 4 * s), barH, barH / 2);
    ctx.fill();

    // "→ YOU" marker on mine
    if (entry.isMine) {
      ctx.textAlign = "right";
      ctx.font = `900 ${16 * s}px Nunito, sans-serif`;
      ctx.fillStyle = theme.accent;
      ctx.fillText("← YOU", barAreaX + fillW + 24 * s, barY + 14 * s);
    }
  });

  // --- Footer tag ---
  y = lbTop + lbTotalH + 42 * s;
  ctx.textAlign = "center";
  ctx.font = `700 ${22 * s}px Nunito, sans-serif`;
  ctx.fillStyle = theme.subtext;
  ctx.fillText(configureFooter(data, theme.text, s), cx, y);

  // Certificate line
  ctx.font = `800 ${17 * s}px Nunito, sans-serif`;
  ctx.fillStyle = theme.accent;
  ctx.fillText(
    `${data.percentile}th percentile (est.)  ·  certificate no. ${data.certId}`,
    cx,
    y + 34 * s
  );

  ctx.font = `600 ${18 * s}px Nunito, sans-serif`;
  ctx.fillStyle = theme.subtext;
  ctx.fillText("alltest — free personality quizzes", cx, h - margin - 42 * s);

  const link = document.createElement("a");
  link.download = `${data.name.toLowerCase().replace(/\s+/g, "-")}-result-${theme.id}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function configureFooter(data: ResultCardData, _text: string, _s: number): string {
  const label = data.comparisonLabel;
  if (label === "clear crowd favorite") return "you dominated this test 🏆";
  if (label === "just edged runner-up") return "you won — but barely 🔥";
  if (label === "neck-and-neck with runner-up") return "tied with your doppelgänger 🌀";
  if (label.startsWith("beats")) return `you ${label} · that counts`;
  if (label === "tied at the top") return "you share the crown 👑";
  return label;
}

function wrapTextCenter(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split(" ");
  let line = "";
  let lines = [""];
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(word);
      line = word;
    } else {
      line = test;
      lines[lines.length - 1] = line;
    }
  }
  lines.forEach((ln, i) => {
    ctx.fillText(ln, cx, y + i * lineHeight);
  });
}
