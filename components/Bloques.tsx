import Link from "next/link";
import { ViewTransition } from "react";
import { cineconciertos, compositores, type Compositor } from "@/content/sitio";
import Imagen from "./Imagen";

export function Franja({ titulo, nivel = 1, foto, encuadre }: { titulo: string; nivel?: 1 | 2; foto: string; encuadre?: string }) {
  const H = nivel === 1 ? "h1" : "h2";
  return <section className="franja"><Imagen foto={foto} encuadre={encuadre} pronto={nivel === 1} /><H>{titulo}</H></section>;
}

export function Compositores({ lista = compositores, cargo = false }: { lista?: Compositor[]; cargo?: boolean }) {
  return (
    <ul className="rejilla tres">
      {lista.map((c) => (
        <li key={c.slug} className="ficha">
          <Link href={`/compositores/${c.slug}`}>
            <ViewTransition name={`retrato-${c.slug}`} share="morph" default="none"><Imagen foto={c.foto} encuadre={c.encuadre} tinte /></ViewTransition>
            <span className="nombre">{c.nombre}<small>{cargo ? c.junta : c.oficio}</small></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Cinta() {
  return (
    <ul className="cinta" tabIndex={0} aria-label="Cineconciertos de Mucine">
      {cineconciertos.map((c) => (
        <li key={c.titulo}>
          <div className="marco"><Imagen foto={c.foto} tinte /></div>
          <div className="dato"><b>{c.cuando}</b><h3>{c.titulo}</h3><p>{c.texto}</p></div>
        </li>
      ))}
    </ul>
  );
}
