import { Cinta, Franja } from "@/components/Bloques";
import Imagen from "@/components/Imagen";
import { actividades } from "@/content/sitio";

export const metadata = { title: "Actividades" };

export default function Pagina() {
  return (
    <>
      <Franja titulo="Lo que hacemos" foto="/fotos/director.jpg" />
      {actividades.map((a) => (
        <section key={a.titulo} className="actividad">
          <div className="marco"><Imagen foto={a.foto} /></div>
          <div className="texto"><h2>{a.titulo}</h2><p>{a.texto}</p></div>
        </section>
      ))}
      <section className="seccion sin-fondo"><h2>Cine silente, música nueva</h2></section>
      <Cinta />
    </>
  );
}
