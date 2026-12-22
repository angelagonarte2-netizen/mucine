"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { macondo, noticias } from "@/content/sitio";
import { alSonarOtro, avisar } from "@/lib/audio";
import Imagen from "./Imagen";
import Mariposas from "./Mariposas";

/* Hojas de plátano: lado, altura (%), tamaño, giro y tono. Quedan dentro del verde. */
const HOJAS: ["izq" | "der", number, number, number, string][] = [
  ["izq", 4, 0.8, 22, "#0e443c"], ["izq", 34, 0.6, -12, "#12524a"],
  ["der", 2, 0.9, 26, "#0e443c"], ["der", 40, 0.65, -8, "#12524a"],
];
const NERVIOS = "M0 0H446" + Array.from({ length: 12 }, (_, i) => `M${50 + i * 30} 0l34-${i < 9 ? 62 : 34}M${50 + i * 30} 0l34 ${i < 9 ? 62 : 34}`).join("");

function Selva() {
  return (
    <div className="selva" aria-hidden="true">
      {HOJAS.map(([lado, alto, talla, giro, color], i) => (
        <div key={i} className={`rama ${lado}`} style={{ top: `${alto}%`, "--talla": talla, "--giro": `${giro}deg` } as CSSProperties}>
          <svg className="hoja" viewBox="0 -106 446 212">
            <path fill={color} d="M0 0C60-70 170-104 290-88l-14 26 40-20c50 12 96 40 136 82-40 42-86 70-136 82l-40-20 14 26C170 104 60 70 0 0z" />
            <path stroke="#04150e" strokeOpacity=".45" strokeWidth="3" fill="none" d={NERVIOS} />
          </svg>
        </div>
      ))}
    </div>
  );
}

export default function Noticias() {
  const seccion = useRef<HTMLElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const silenciada = useRef(false); // la persona pidió silencio: no volver a sonar sola
  const rampa = useRef<ReturnType<typeof setInterval>>(undefined);
  const [suena, setSuena] = useState(false);
  const [avance, setAvance] = useState(0);
  const [falla, setFalla] = useState(false);

  function volumen(meta: number, fin?: () => void) {
    clearInterval(rampa.current);
    rampa.current = setInterval(() => {
      const a = audio.current;
      if (!a) return clearInterval(rampa.current);
      const v = a.volume + Math.sign(meta - a.volume) * 0.05;
      a.volume = Math.max(0, Math.min(1, Math.abs(meta - v) < 0.05 ? meta : v));
      if (a.volume === meta) { clearInterval(rampa.current); fin?.(); }
    }, 45);
  }
  async function sonar() {
    const a = audio.current;
    if (!a) return false;
    clearInterval(rampa.current);
    if (a.paused) a.volume = 0;
    try { await a.play(); } catch (e) {
      // NotAllowedError: el navegador exige un clic antes de sonar.
      if (e instanceof DOMException && e.name === "NotSupportedError") setFalla(true);
      return false;
    }
    avisar("noticias");
    volumen(0.8);
    return true;
  }
  const callar = () => { if (audio.current && !audio.current.paused) volumen(0, () => audio.current?.pause()); };

  useEffect(() => {
    let presente = false;
    const intentar = () => { if (presente && !silenciada.current && audio.current?.paused && !audio.current.ended) void sonar(); };
    // Suena cuando la sección cruza el centro de la pantalla.
    const ojo = new IntersectionObserver(([e]) => { presente = e.isIntersecting; if (presente) intentar(); else callar(); }, { rootMargin: "-45% 0px -45% 0px" });
    if (seccion.current) ojo.observe(seccion.current);
    // Si el navegador bloqueó el sonido, empieza con el primer clic o tecla.
    const gesto = (e: Event) => { if (!(e.target as Element | null)?.closest?.(".disco")) intentar(); };
    const oculto = () => { if (document.hidden) audio.current?.pause(); };
    window.addEventListener("click", gesto);
    window.addEventListener("keydown", gesto);
    document.addEventListener("visibilitychange", oculto);
    const soltar = alSonarOtro("noticias", callar);
    return () => { ojo.disconnect(); soltar(); clearInterval(rampa.current); window.removeEventListener("click", gesto); window.removeEventListener("keydown", gesto); document.removeEventListener("visibilitychange", oculto); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="noticias" aria-labelledby="noticias">
      <article ref={seccion} className="macondo">
        <Selva />
        <Mariposas vuelan={suena} />
        <div className="relato">
          <h2 id="noticias" className="antetitulo">Noticias</h2>
          <h3>{macondo.titulo}</h3>
        </div>
        <div className="disco">
          <img src={macondo.caratula} alt="Carátula de la banda sonora de Cien años de soledad" />
          <div><strong>{macondo.pieza}</strong>{macondo.autor}<br />Fragmento de 30 segundos</div>
          <progress max={1} value={avance} aria-label="Avance del fragmento" />
          <div className="fila">
            {falla ? <span>El fragmento no está disponible.</span> : (
              <button className="boton" onClick={() => { if (suena) { silenciada.current = true; callar(); } else { silenciada.current = false; void sonar(); } }}>{suena ? "Silenciar" : "Escuchar"}</button>
            )}
            <a className="enlace" href={macondo.enlace} target="_blank" rel="noreferrer">Oír completa en Apple Music</a>
          </div>
          <audio ref={audio} src={macondo.audio} preload="metadata"
            onPlay={() => setSuena(true)} onPause={() => setSuena(false)} onError={() => { setSuena(false); setFalla(true); }}
            onTimeUpdate={(e) => setAvance(e.currentTarget.currentTime / (e.currentTarget.duration || 30))} />
        </div>
      </article>
      <div className="notas">
        {noticias.map((n) => (
          <article key={n.titulo} className="nota-prensa">
            <div className="marco"><Imagen foto={n.foto} tinte />{n.credito && <a className="credito" href={n.credito.url} target="_blank" rel="noreferrer">{n.credito.texto}</a>}</div>
            <div className="cuerpo"><h3>{n.titulo}</h3><p className="dato">{n.dato}</p><p>{n.texto}</p><Link className="enlace" href={`/compositores/${n.perfil}`}>Perfil de {n.nombre}</Link></div>
          </article>
        ))}
      </div>
    </section>
  );
}
