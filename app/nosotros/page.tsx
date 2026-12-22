import Link from "next/link";
import { Compositores, Franja } from "@/components/Bloques";
import { compositores, nosotros, sitio } from "@/content/sitio";

export const metadata = { title: "Nosotros" };

export default function Pagina() {
  return (
    <>
      <Franja titulo="Qué es Mucine" foto="/fotos/teatro.jpg" />
      <section className="seccion manifiesto">
        <p className="grande">{nosotros.intro}</p>
        <div>{nosotros.texto.map((t) => <p key={t}>{t}</p>)}<Link className="boton" href="/membresias">Ver membresías</Link></div>
      </section>
      <section>
        <h2 className="titulo-rejilla">Junta directiva 2026–2027</h2>
        <Compositores lista={compositores.filter((c) => c.junta)} cargo />
      </section>
      <section className="seccion" id="contacto">
        <h2>Contacto</h2>
        <p>¿Buscas música original para tu película? Escríbenos.</p>
        <p>{sitio.correo}</p>
        <p><a className="enlace" href={sitio.instagram} target="_blank" rel="noreferrer">@mucine_co en Instagram</a></p>
      </section>
    </>
  );
}
