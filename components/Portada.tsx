"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { inicio } from "@/content/sitio";
import { activar, armonico, FUNDAMENTAL } from "@/lib/audio";
import Imagen from "./Imagen";

/*
  Ocho cuerdas: los ocho primeros armónicos de Do. La fundamental está abajo.
  La cuerda n vibra en n partes iguales, como una cuerda real.
*/
const CUERDAS = [8, 7, 6, 5, 4, 3, 2, 1];
const NOMBRES = ["Do", "Do", "Sol", "Do", "Mi", "Sol", "Si bemol", "Do"];
const ALTURAS = CUERDAS.map((_, i) => 0.08 + i * 0.058);
const PUNTOS = 97;
const reposo = (y: number) => `M0 ${Math.round(y * 1000)}L1000 ${Math.round(y * 1000)}`;
const onda = (y: number, n: number, d: number) => {
  let p = "";
  for (let k = 0; k < PUNTOS; k++) p += `${k ? "L" : "M"}${((k * 1000) / (PUNTOS - 1)).toFixed(1)} ${(y + d * Math.sin((n * Math.PI * k) / (PUNTOS - 1))).toFixed(1)}`;
  return p;
};

export default function Portada() {
  const [actual, setActual] = useState(0);
  const [pausa, setPausa] = useState(false);
  const [sonido, setSonido] = useState(false);
  const lineas = useRef<(SVGPathElement | null)[]>([]);
  const estado = useRef(ALTURAS.map(() => ({ amp: 0, t0: 0 })));
  const rotulos = useRef<(HTMLSpanElement | null)[]>([]);
  const cuadro = useRef(0);
  const previo = useRef<number | null>(null);
  const total = inicio.portada.length;

  useEffect(() => {
    if (pausa || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActual((a) => (a + 1) % total), 6000);
    return () => clearInterval(t);
  }, [pausa, total]);

  function dibujar(ahora: number) {
    let vivas = false;
    estado.current.forEach((c, i) => {
      if (!c.amp) return;
      const s = Math.max(0, (ahora - c.t0) / 1000);
      const a = c.amp * Math.exp(-s * 1.7);
      const y = ALTURAS[i] * 1000;
      if (a < 0.5) { c.amp = 0; rotulos.current[i]?.style.setProperty("opacity", "0"); lineas.current[i]?.setAttribute("d", reposo(ALTURAS[i])); return; }
      vivas = true;
      lineas.current[i]?.setAttribute("d", onda(y, CUERDAS[i], a * Math.cos(s * (22 + CUERDAS[i] * 5))));
      rotulos.current[i]?.style.setProperty("opacity", String(Math.min(1, (a / c.amp) * 1.6)));
    });
    cuadro.current = vivas ? requestAnimationFrame(dibujar) : 0;
  }
  function vibrar(i: number, amp: number) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    estado.current[i] = { amp, t0: performance.now() };
    if (!cuadro.current) cuadro.current = requestAnimationFrame(dibujar);
  }
  function rasgueo(suena: boolean) {
    return ALTURAS.map((_, k) => {
      const i = ALTURAS.length - 1 - k;
      return setTimeout(() => { vibrar(i, 20); if (suena) armonico(CUERDAS[i], 0.8); }, 170 * k);
    });
  }
  useEffect(() => {
    const espera = setTimeout(() => rasgueo(false), 500);
    return () => { clearTimeout(espera); cancelAnimationFrame(cuadro.current); cuadro.current = 0; };
    // El rasgueo de bienvenida ocurre una sola vez.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function mover(e: PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const y = (e.clientY - r.top) / r.height;
    const antes = previo.current;
    previo.current = y;
    if (antes === null) return;
    ALTURAS.forEach((h, i) => {
      if ((antes < h) === (y < h)) return;
      const fuerza = Math.min(1, 0.45 + Math.abs(y - antes) * 8);
      vibrar(i, 26 * fuerza);
      if (sonido) armonico(CUERDAS[i], fuerza);
    });
  }

  return (
    <section className={`portada ${pausa ? "quieta" : ""}`} onPointerMove={mover} onPointerLeave={() => { previo.current = null; }}>
      {inicio.portada.map((f, i) => <div key={f} className={`capa ${i === actual ? "visible" : ""}`}><Imagen foto={f} pronto={i === 0} /></div>)}
      <svg className="cuerdas" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        {ALTURAS.map((y, i) => <path key={y} ref={(el) => { lineas.current[i] = el; }} d={reposo(y)} />)}
      </svg>
      <div className="rotulos" aria-hidden="true">
        {ALTURAS.map((y, i) => <span key={y} ref={(el) => { rotulos.current[i] = el; }} style={{ top: `${y * 100}%` }}>{NOMBRES[CUERDAS[i] - 1]}, armónico {CUERDAS[i]}, {Math.round(FUNDAMENTAL * CUERDAS[i])} Hz</span>)}
      </div>
      <h1>{inicio.titulo}</h1>
      <div className="controles">
        <button onClick={() => setPausa(!pausa)}>{pausa ? "Reanudar fotos" : "Pausar fotos"}</button>
        <button className="sonido" aria-pressed={sonido} onClick={() => { if (!sonido) { activar(); rasgueo(true); } setSonido(!sonido); }}>{sonido ? "Silenciar cuerdas" : "Tocar las cuerdas"}</button>
      </div>
    </section>
  );
}
