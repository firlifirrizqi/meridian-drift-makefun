// Text wrap: the one place that decides where a line breaks. Every panel
// in the game wraps through here, so no label or log line can ever run
// past the edge of its box — a word that does not fit starts a new line,
// and a line that still does not fit is cut with an ellipsis, never silently.
export function wrapLines(ctx, text, maxWidth) {
  const words = String(text).split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  // A single word wider than the box still has to fit: trim it with '…'.
  return lines.map((l) => {
    if (ctx.measureText(l).width <= maxWidth) return l;
    let cut = l;
    while (cut.length > 1 && ctx.measureText(cut + '…').width > maxWidth) cut = cut.slice(0, -1);
    return cut + '…';
  });
}

// How tall a wrapped block is, so panels can size their rows before drawing.
export function wrappedHeight(lines, lineHeight) {
  return lines.length * lineHeight;
}

// Draw already-wrapped lines, top to bottom, at a fixed line height.
export function drawLines(ctx, lines, x, y, lineHeight) {
  let yy = y;
  for (const line of lines) {
    ctx.fillText(line, x, yy);
    yy += lineHeight;
  }
  return yy;
}
