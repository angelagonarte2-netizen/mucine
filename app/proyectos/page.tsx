import Link from "next/link";
import { Franja } from "@/components/Bloques";
import Imagen from "@/components/Imagen";
import { proyectos } from "@/content/sitio";

export const metadata = { title: "Proyectos" };

export default function Pagina() {
  return (
    <>
      <Franja titulo="Escúchanos en" foto="/fotos/proyectores.jpg" />
      <ul className="rejilla cuatro">
        {proyectos.map((p) => {
          const dentro = <><Imagen foto={p.foto} tinte /><span className="nombre">{p.titulo}<small>{p.tipo}</small><small>Música: {p.musica}</small></span></>;
          return <li key={p.titulo} className="ficha afiche">{p.compositor ? <Link href={`/compositores/${p.compositor}`}>{dentro}</Link> : dentro}</li>;
        })}
      </ul>
    </>
  );
}
