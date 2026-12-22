"use client";
import { useEffect, useRef, useState } from "react";
import { escena } from "@/content/sitio";
import { alSonarOtro, avisar, sonarClima, type Clima } from "@/lib/audio";
import Imagen from "./Imagen";

export default function Escena() {
  const [clima, setClima] = useState<Clima | null>(null);
  const parar = useRef<(() => void) | null>(null);
  const pantalla = useRef<HTMLDivElement>(null);

  function elegir(c: Clima | null) {
    parar.current?.();
    if (c) avisar("escena");
    parar.current = c ? sonarClima(c) : null;
    setClima(c);
  }
  // La música se detiene al salir de la sección, cambiar de pestaña o de página.
  useEffect(() => {
    const callar = () => { parar.current?.(); parar.current = null; setClima(null); };
    const ojo = new IntersectionObserver(([e]) => { if (!e.isIntersecting && parar.current) callar(); });
    if (pantalla.current) ojo.observe(pantalla.current);
    const oculto = () => { if (document.hidden) callar(); };
    document.addEventListener("visibilitychange", oculto);
    const soltar = alSonarOtro("escena", callar);
    return () => { soltar(); ojo.disconnect(); document.removeEventListener("visibilitychange", oculto); parar.current?.(); parar.current = null; };
  }, []);

  return (
    <section className="seccion escena">
      <h2>{escena.titulo}</h2>
      <p>{escena.texto}</p>
      <div className="climas" role="group" aria-label="Música de la escena">
        {escena.climas.map((c) => <button key={c.id} aria-pressed={clima === c.id} onClick={() => elegir(clima === c.id ? null : c.id)}>{c.nombre}</button>)}
        {clima && <button onClick={() => elegir(null)}>Silencio</button>}
      </div>
      <div ref={pantalla} className={`pantalla ${clima ?? ""}`}>
        <Imagen foto={escena.foto} alt="Sala de cine antigua y vacía, con la pantalla en blanco" />
        <p className="subtitulo" aria-live="polite">{escena.climas.find((c) => c.id === clima)?.subtitulo}</p>
      </div>
    </section>
  );
}
