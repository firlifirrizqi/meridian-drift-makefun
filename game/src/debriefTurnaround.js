// Debrief turnaround: the same turnaround numbers, kept on the CHART
// COMPLETE screen as the final receipt — last landing grade, what refuel
// and repair would have cost, and the next contract the pilot never got
// to. Proof the run ended with the books still open.
export function drawDebriefTurnaround(ctx, state) {
  const turn = state.turnaround;
  const x = 60;
  const y = 556;
  const w = 600;
  const h = 108;
  ctx.fillStyle = 'rgba(6, 18, 34, 0.85)';
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 8);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('▣ LAST TURNAROUND', x + 16, y + 26);
  const planet = turn && turn.planet ? turn.planet : 'Lembayung';
  const grade = turn && turn.grade ? turn.grade : (state.grade || 'S');
  const refuel = turn ? turn.refuel : 95;
  const repair = turn ? turn.repair : 36;
  const next = turn && turn.next ? turn.next : 'Storm Recon +130 cr';
  ctx.fillStyle = '#d9f7ef';
  ctx.font = '13px monospace';
  ctx.fillText('Landing on ' + planet + ' — grade ' + grade, x + 16, y + 50);
  ctx.fillStyle = '#7fa8a0';
  ctx.fillText('Refuel to full ' + refuel + ' cr  ·  Repair hull ' + repair + ' cr', x + 16, y + 72);
  ctx.fillStyle = '#5eead4';
  ctx.fillText('Next contract waiting: ' + next, x + 16, y + 94);
}
