/**
 * Monsoon soundscape — synthesised live with the Web Audio API.
 * No audio files: layered filtered noise (rain bed + roof patter + gusts),
 * random droplet "plinks", and rolling distant thunder.
 */

type Ctx = AudioContext;

function makeNoise(ctx: Ctx, kind: "white" | "pink" | "brown", seconds = 6) {
  const len = ctx.sampleRate * seconds;
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    if (kind === "white") {
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    } else if (kind === "pink") {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.969 * b2 + w * 0.153852;
        b3 = 0.8665 * b3 + w * 0.3104856;
        b4 = 0.55 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.016898;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
        b6 = w * 0.115926;
      }
    } else {
      let last = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      }
    }
  }
  return buf;
}

class Monsoon {
  private ctx: Ctx | null = null;
  private master!: GainNode;
  private sfx!: GainNode;
  private brown!: AudioBuffer;
  private running = false;
  private volume = 0.55;
  private thunderOn = true;
  private dropTimer: number | undefined;
  private thunderTimer: number | undefined;
  private sources: AudioScheduledSourceNode[] = [];

  get isRunning() {
    return this.running;
  }

  private build() {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    this.ctx = ctx;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    comp.connect(ctx.destination);

    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(comp);

    this.sfx = ctx.createGain();
    this.sfx.gain.value = 0.5;
    this.sfx.connect(comp);

    const pink = makeNoise(ctx, "pink");
    const white = makeNoise(ctx, "white");
    this.brown = makeNoise(ctx, "brown", 8);

    const loop = (buf: AudioBuffer) => {
      const s = ctx.createBufferSource();
      s.buffer = buf;
      s.loop = true;
      this.sources.push(s);
      return s;
    };

    // 1 · the steady wash of rain
    const bed = loop(pink);
    const bedHP = ctx.createBiquadFilter();
    bedHP.type = "highpass";
    bedHP.frequency.value = 380;
    const bedLP = ctx.createBiquadFilter();
    bedLP.type = "lowpass";
    bedLP.frequency.value = 7800;
    const bedG = ctx.createGain();
    bedG.gain.value = 0.95;
    bed.connect(bedHP).connect(bedLP).connect(bedG).connect(this.master);

    // 2 · low body / distant rumble of the storm
    const body = loop(this.brown);
    const bodyLP = ctx.createBiquadFilter();
    bodyLP.type = "lowpass";
    bodyLP.frequency.value = 320;
    const bodyG = ctx.createGain();
    bodyG.gain.value = 0.45;
    body.connect(bodyLP).connect(bodyG).connect(this.master);

    // 3 · patter on the tin roof, swelling slowly like gusts
    const patter = loop(white);
    const patBP = ctx.createBiquadFilter();
    patBP.type = "bandpass";
    patBP.frequency.value = 3100;
    patBP.Q.value = 0.7;
    const patG = ctx.createGain();
    patG.gain.value = 0.11;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoG = ctx.createGain();
    lfoG.gain.value = 0.07;
    lfo.connect(lfoG).connect(patG.gain);
    lfo.start();
    this.sources.push(lfo);
    patter.connect(patBP).connect(patG).connect(this.master);

    this.sources.forEach((s) => {
      if (s !== lfo) s.start();
    });
  }

  private plink() {
    const ctx = this.ctx;
    if (!ctx || !this.running) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    const f = 900 + Math.random() * 2600;
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(f * (0.6 + Math.random() * 0.5), t + 0.07);
    const g = ctx.createGain();
    const peak = 0.015 + Math.random() * 0.05;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09 + Math.random() * 0.07);
    const pan = ctx.createStereoPanner();
    pan.pan.value = Math.random() * 2 - 1;
    osc.connect(g).connect(pan).connect(this.master);
    osc.start(t);
    osc.stop(t + 0.2);
    this.dropTimer = window.setTimeout(() => this.plink(), 70 + Math.random() * 380);
  }

  private thunder() {
    const ctx = this.ctx;
    if (!ctx || !this.running) return;
    if (this.thunderOn) {
      const t = ctx.currentTime;
      const src = ctx.createBufferSource();
      src.buffer = this.brown;
      src.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(260, t);
      lp.frequency.exponentialRampToValueAtTime(70, t + 7);
      const g = ctx.createGain();
      const peak = 0.9 + Math.random() * 0.5;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.5 + Math.random() * 0.6);
      g.gain.setValueAtTime(peak * 0.8, t + 1.2);
      g.gain.exponentialRampToValueAtTime(peak * 0.5, t + 2.4);
      g.gain.exponentialRampToValueAtTime(peak * 0.7, t + 3);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 7.5);
      const pan = ctx.createStereoPanner();
      pan.pan.value = Math.random() * 1.2 - 0.6;
      src.connect(lp).connect(g).connect(pan).connect(this.master);
      src.start(t, Math.random() * 4);
      src.stop(t + 8);
    }
    this.thunderTimer = window.setTimeout(() => this.thunder(), 22000 + Math.random() * 28000);
  }

  async start() {
    if (!this.ctx) this.build();
    const ctx = this.ctx!;
    if (ctx.state === "suspended") await ctx.resume();
    this.running = true;
    const t = ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.linearRampToValueAtTime(this.volume, t + 3);
    window.clearTimeout(this.dropTimer);
    window.clearTimeout(this.thunderTimer);
    this.plink();
    this.thunderTimer = window.setTimeout(() => this.thunder(), 9000 + Math.random() * 9000);
  }

  stop() {
    this.running = false;
    window.clearTimeout(this.dropTimer);
    window.clearTimeout(this.thunderTimer);
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t);
    this.master.gain.linearRampToValueAtTime(0, t + 1.4);
  }

  setVolume(v: number) {
    this.volume = v;
    if (this.ctx && this.running) {
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(this.master.gain.value, t);
      this.master.gain.linearRampToValueAtTime(v, t + 0.25);
    }
  }

  setThunder(on: boolean) {
    this.thunderOn = on;
  }

  /** little paper "tick" for UI interactions */
  tick(freq = 1400) {
    const ctx = this.ctx;
    if (!ctx || !this.running) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = "triangle";
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(freq * 0.5, t + 0.05);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    o.connect(g).connect(this.sfx);
    o.start(t);
    o.stop(t + 0.1);
  }

  /** counter bell — played when a slip is sent down the belt */
  ding() {
    const ctx = this.ctx;
    if (!ctx || !this.running) return;
    const t = ctx.currentTime;
    [1318.5, 2637, 3951].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = f;
      const g = ctx.createGain();
      const peak = [0.3, 0.12, 0.05][i];
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.9 - i * 0.4);
      o.connect(g).connect(this.sfx);
      o.start(t);
      o.stop(t + 2);
    });
  }
}

export const monsoon = new Monsoon();
