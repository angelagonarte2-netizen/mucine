"use client";
import { useEffect, useRef } from "react";

/* Mariposas amarillas: reposan cuando hay silencio, vuelan con la música y esquivan el cursor. */
type M = { x: number; y: number; vx: number; vy: number; casaX: number; casaY: number; talla: number; fase: number; ritmo: number };

function dibujar(c: CanvasRenderingContext2D, m: M, ala: number) {
  c.save();
  c.translate(m.x, m.y);
  c.rotate(Math.max(-0.7, Math.min(0.7, m.vx * 0.25)) + Math.sin(m.fase) * 0.15);
  c.scale(m.talla, m.talla);
  for (const lado of [-1, 1]) {
    c.save();
    c.scale(lado * ala, 1);
    c.beginPath();
    c.moveTo(0, -2); c.bezierCurveTo(4, -17, 20, -20, 21, -11); c.bezierCurveTo(21, -4, 10, 1, 0, 1);
    c.moveTo(0, 1); c.bezierCurveTo(9, 1, 16, 6, 13, 13); c.bezierCurveTo(10, 18, 3, 12, 0, 4);
    c.fillStyle = lado < 0 ? "#ffd23f" : "#f5bb22";
    c.fill();
    c.lineWidth = 1.1; c.strokeStyle = "#5a3606"; c.stroke();
    c.beginPath(); c.arc(15, -12, 1.8, 0, 7); c.fillStyle = "#5a3606"; c.fill();
    c.restore();
  }
  c.beginPath(); c.ellipse(0, 0, 1.3, 7, 0, 0, 7); c.fillStyle = "#241503"; c.fill();
  c.restore();
}

export default function Mariposas({ vuelan }: { vuelan: boolean }) {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const vuelo = useRef(vuelan);
  useEffect(() => { vuelo.current = vuelan; }, [vuelan]);

  useEffect(() => {
    const cv = lienzo.current!;
    const c = cv.getContext("2d")!;
    const zona = cv.parentElement!;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cursor = { x: -999, y: -999 };
    let ancho = 0, alto = 0, cuadro = 0, antes = 0;
    let todas: M[] = [];

    const medir = () => {
      const w = zona.clientWidth, h = zona.clientHeight;
      const d = Math.min(2, devicePixelRatio);
      cv.width = w * d; cv.height = h * d;
      c.setTransform(d, 0, 0, d, 0, 0);
      if (!todas.length) {
        const cuantas = w < 700 ? 16 : 34;
        todas = Array.from({ length: cuantas }, (_, i) => {
          const casaX = ((i + 0.5) / cuantas) * w + (Math.random() - 0.5) * 80;
          const casaY = h * (0.05 + Math.random() * (w < 700 ? 0.2 : 0.45));
          return { x: casaX, y: casaY, vx: 0, vy: 0, casaX, casaY, talla: 0.7 + Math.random() * (w < 700 ? 0.5 : 1), fase: Math.random() * 6, ritmo: 0.8 + Math.random() * 0.5 };
        });
      } else for (const m of todas) { m.casaX *= w / ancho; m.casaY *= h / alto; }
      ancho = w; alto = h;
      if (quieto || !cuadro) pintar();
    };
    const pintar = () => { c.clearRect(0, 0, ancho, alto); for (const m of todas) dibujar(c, m, 0.35 + 0.6 * Math.abs(Math.cos(m.fase))); };
    const paso = (t: number) => {
      const dt = Math.min(2, (t - antes) / 16.7 || 1);
      antes = t;
      for (const m of todas) {
        const dx = m.x - cursor.x, dy = m.y - cursor.y, lejos = Math.hypot(dx, dy) || 1;
        const susto = Math.max(0, 1 - lejos / 150);
        const activa = vuelo.current || susto > 0;
        const rapidez = Math.hypot(m.vx, m.vy);
        m.fase += dt * m.ritmo * (activa || rapidez > 0.5 ? 0.3 : 0.025);
        if (vuelo.current) {
          m.vx += dt * (Math.sin(t / 900 * m.ritmo + m.casaX) * 0.09 + (m.casaX - m.x) * 0.00012);
          m.vy += dt * (Math.cos(t / 700 * m.ritmo + m.casaY) * 0.09 + (alto * (ancho < 700 ? 0.15 : 0.38) - m.y) * (ancho < 700 ? 0.0012 : 0.0002));
        } else { m.vx += dt * (m.casaX - m.x) * 0.0012; m.vy += dt * (m.casaY - m.y) * 0.0012; }
        m.vx += dt * (dx / lejos) * susto * 0.9; m.vy += dt * (dy / lejos) * susto * 0.9;
        const freno = (vuelo.current ? 0.975 : 0.94) ** dt;
        m.vx *= freno; m.vy *= freno;
        m.x += m.vx * dt; m.y += m.vy * dt;
      }
      pintar();
      cuadro = requestAnimationFrame(paso);
    };
    const tam = new ResizeObserver(medir);
    tam.observe(zona);
    const ojo = new IntersectionObserver(([e]) => {
      if (quieto) return;
      if (e.isIntersecting && !cuadro) { antes = performance.now(); cuadro = requestAnimationFrame(paso); }
      else if (!e.isIntersecting) { cancelAnimationFrame(cuadro); cuadro = 0; }
    });
    ojo.observe(zona);
    const mover = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); cursor.x = e.clientX - r.left; cursor.y = e.clientY - r.top; };
    const salir = () => { cursor.x = cursor.y = -999; };
    zona.addEventListener("pointermove", mover);
    zona.addEventListener("pointerleave", salir);
    return () => { cancelAnimationFrame(cuadro); cuadro = 0; tam.disconnect(); ojo.disconnect(); zona.removeEventListener("pointermove", mover); zona.removeEventListener("pointerleave", salir); };
  }, []);
  return <canvas ref={lienzo} className="mariposas" aria-hidden="true" />;
}
