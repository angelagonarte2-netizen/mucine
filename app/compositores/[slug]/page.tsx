import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import Imagen from "@/components/Imagen";
import { compositores } from "@/content/sitio";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => compositores.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: compositores.find((c) => c.slug === slug)?.nombre };
}

export default async function Perfil({ params }: Props) {
  const { slug } = await params;
  const i = compositores.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  const c = compositores[i];
  const total = compositores.length;
  const antes = compositores[(i + total - 1) % total];
  const sigue = compositores[(i + 1) % total];
  return (
    <>
      <article className="perfil">
        <div className="retrato">
          <ViewTransition name={`retrato-${c.slug}`} share="morph" default="none">
            <Imagen foto={c.foto} encuadre={c.encuadre} alt={c.provisional ? "" : `Retrato de ${c.nombre}`} pronto />
          </ViewTransition>
          {c.provisional && <small>Imagen provisional. Falta el retrato.</small>}
        </div>
        <div className="info">
          {c.junta && <p className="cargo">{c.junta}, junta directiva 2026–2027</p>}
          <h1>{c.nombre}</h1>
          <p className="oficio">{c.oficio}</p>
          <div className="bio">{c.bio.map((t) => <p key={t}>{t}</p>)}</div>
          {c.enlaces && <p className="links">{c.enlaces.map((e) => <a key={e.url} className="enlace" href={e.url} target="_blank" rel="noreferrer">{e.texto}</a>)}</p>}
        </div>
      </article>
      <section className="seccion">
        <h2>Créditos</h2>
        <ul className="creditos">{c.creditos.map((k) => <li key={k.titulo}><strong>{k.titulo}</strong><span>{k.detalle}</span></li>)}</ul>
      </section>
      <nav className="vecinos" aria-label="Otros compositores">
        <Link href={`/compositores/${antes.slug}`}><small>Anterior</small>{antes.nombre}</Link>
        <Link href={`/compositores/${sigue.slug}`}><small>Siguiente</small>{sigue.nombre}</Link>
      </nav>
    </>
  );
}
