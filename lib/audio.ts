/* Todo el sonido se genera en el navegador (Web Audio): no hay archivos de audio. */
export type Clima = "tension" | "ternura" | "misterio";

let ctx: AudioContext | null = null;
let salida: GainNode;

function preparar() {
  if (!ctx) {
    ctx = new AudioContext();
    const comp = ctx.createDynamicsCompressor();
    salida = ctx.createGain();
    salida.gain.value = 0.5;
    // Sala: reverberación hecha con ruido que se apaga.
    const largo = ctx.sampleRate * 2.8;
    const ir = ctx.createBuffer(2, largo, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < largo; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / largo) ** 3;
    }
    const sala = ctx.createConvolver();
    sala.buffer = ir;
    const mojado = ctx.createGain();
    mojado.gain.value = 0.35;
    salida.connect(comp);
    salida.connect(sala).connect(mojado).connect(comp);
    comp.connect(ctx.destination);
  }
  void ctx.resume();
  return ctx;
}

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

function tocar(destino: AudioNode, midi: number, o: { forma?: OscillatorType; ataque?: number; dura?: number; vol?: number; brillo?: number } = {}) {
  const c = ctx!;
  const { forma = "triangle", ataque = 0.005, dura = 1.6, vol = 0.25, brillo = 2400 } = o;
  const t = c.currentTime;
  const g = c.createGain();
  const f = c.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.value = brillo;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + ataque);
  g.gain.exponentialRampToValueAtTime(0.0001, t + ataque + dura);
  for (const desvio of [-4, 4]) {
    const osc = c.createOscillator();
    osc.type = forma;
    osc.frequency.value = hz(midi);
    osc.detune.value = desvio;
    osc.connect(f);
    osc.start(t);
    osc.stop(t + ataque + dura + 0.05);
  }
  f.connect(g).connect(destino);
}

export function activar() { preparar(); }

/* Serie armónica sobre Do3: el armónico n vibra exactamente n veces más rápido que la fundamental. */
export const FUNDAMENTAL = 130.81;
export function armonico(n: number, fuerza = 1) {
  const c = preparar();
  const t = c.currentTime;
  const dura = 3.4 - n * 0.2;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.frequency.value = FUNDAMENTAL * n; // onda pura, sin desafinar
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime((0.42 * fuerza) / Math.sqrt(n), t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
  osc.connect(g).connect(salida);
  osc.start(t);
  osc.stop(t + dura + 0.05);
}

/* Solo suena una cosa a la vez: quien empieza avisa y los demás callan. */
export const avisar = (quien: string) => window.dispatchEvent(new CustomEvent("mucine-suena", { detail: quien }));
export function alSonarOtro(yo: string, callar: () => void) {
  const f = (e: Event) => { if ((e as CustomEvent<string>).detail !== yo) callar(); };
  window.addEventListener("mucine-suena", f);
  return () => window.removeEventListener("mucine-suena", f);
}

/* Toca un clima en bucle y devuelve la función que lo detiene. */
export function sonarClima(clima: Clima) {
  const c = preparar();
  const bus = c.createGain();
  bus.gain.setValueAtTime(0, c.currentTime);
  bus.gain.linearRampToValueAtTime(1, c.currentTime + 0.4);
  bus.connect(salida);
  let n = 0;
  const pasos: Record<Clima, [number, () => void]> = {
    tension: [230, () => {
      if (n % 16 === 0) for (const m of [33, 40, 41]) tocar(bus, m, { forma: "sawtooth", ataque: 1.4, dura: 3.4, vol: 0.13, brillo: 420 });
      tocar(bus, [57, 58, 57, 60, 57, 58, 57, 56][n % 8], { forma: "sawtooth", dura: 0.16, vol: n % 8 === 0 ? 0.15 : 0.08, brillo: 1300 });
      if (n % 32 === 24) tocar(bus, 87, { forma: "sine", ataque: 1, dura: 1.5, vol: 0.05 });
    }],
    ternura: [430, () => {
      const acorde = [[48, 60, 64, 67, 71], [45, 60, 64, 67, 72], [41, 60, 65, 69, 72], [43, 59, 62, 67, 74]][Math.floor(n / 8) % 4];
      if (n % 8 === 0) { tocar(bus, acorde[0], { forma: "sine", ataque: 0.3, dura: 3.6, vol: 0.2 }); for (const m of acorde.slice(1, 4)) tocar(bus, m, { ataque: 1.1, dura: 3, vol: 0.035, brillo: 900 }); }
      tocar(bus, acorde[[1, 2, 3, 4, 3, 2, 3, 2][n % 8]], { dura: 1.9, vol: 0.13 });
    }],
    misterio: [620, () => {
      if (n % 8 === 0) for (const m of [38, 50, 56]) tocar(bus, m, { ataque: 2, dura: 4.5, vol: 0.09, brillo: 600 });
      const nota = [74, null, 80, 78, null, 84, null, 82, 86, null, 80, null][n % 12];
      if (nota) tocar(bus, nota, { forma: "sine", dura: 2.8, vol: 0.11 });
    }],
  };
  const [ms, paso] = pasos[clima];
  const avanzar = () => { paso(); n++; };
  avanzar();
  const reloj = setInterval(avanzar, ms);
  return () => {
    clearInterval(reloj);
    bus.gain.cancelScheduledValues(c.currentTime);
    bus.gain.setTargetAtTime(0, c.currentTime, 0.12);
    setTimeout(() => bus.disconnect(), 900);
  };
}
