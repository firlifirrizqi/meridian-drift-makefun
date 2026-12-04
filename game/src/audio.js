// Procedural audio: every sound is synthesized with WebAudio — scan chimes,
// discovery flourishes, thrust hum. No audio files, no copyright, no network.
export function createAudio() {
  let ctx = null;
  function ensure() {
    if (ctx) return ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
    } catch {
      ctx = null;
    }
    return ctx;
  }
  function tone(freq, dur, type, gain, when) {
    const ac = ensure();
    if (!ac) return;
    const t0 = ac.currentTime + (when || 0);
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.08, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }
  return {
    ensure,
    scan() { tone(660, 0.5, 'sine', 0.06); tone(990, 0.4, 'sine', 0.05, 0.12); },
    discovery() { tone(523, 0.3, 'triangle', 0.09); tone(659, 0.3, 'triangle', 0.09, 0.1); tone(784, 0.5, 'triangle', 0.09, 0.2); },
    dock() { tone(392, 0.25, 'sine', 0.07); tone(523, 0.4, 'sine', 0.07, 0.12); },
    alarm() { tone(220, 0.3, 'square', 0.04); tone(220, 0.3, 'square', 0.04, 0.35); },
    click() { tone(880, 0.08, 'sine', 0.05); },
    win() {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.6, 'triangle', 0.09, i * 0.14));
    },
  };
}
