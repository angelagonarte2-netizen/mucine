import Link from "next/link";
import { Cinta, Compositores, Franja } from "@/components/Bloques";
import Escena from "@/components/Escena";
import Noticias from "@/components/Noticias";
import Planes from "@/components/Planes";
import Portada from "@/components/Portada";

export default function Inicio() {
  return (
    <>
      <Portada />
      <Escena />
      <Noticias />
      <Franja titulo="Los compositores" nivel={2} foto="/fotos/violines-taller.jpg" />
      <Compositores />
      <section className="seccion sin-fondo"><h2>Cine silente, música nueva</h2><Link className="enlace" href="/actividades">Ver las actividades</Link></section>
      <Cinta />
      <section className="seccion">
        <h2>Haz parte de Mucine</h2>
        <Planes />
        <p><Link className="enlace" href="/membresias">Cómo funciona la membresía</Link></p>
      </section>
    </>
  );
}
