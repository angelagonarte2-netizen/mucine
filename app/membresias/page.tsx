import { Franja } from "@/components/Bloques";
import Planes from "@/components/Planes";

export const metadata = { title: "Membresías" };

const pasos = [
  ["Elige tu categoría", "Añade al carrito Senior, Adherente o Estudiante."],
  ["Cumple el requisito", "Para Senior, cuéntanos en qué edición del BIFF participaste o en qué película tienes crédito."],
  ["Deja tus datos", "Nombre, correo, teléfono y ciudad."],
  ["Paga", "Por transferencia o en línea. Mucine confirma el pago y activa tu membresía."],
];

export default function Pagina() {
  return (
    <>
      <Franja titulo="Haz parte" foto="/fotos/butacas.jpg" />
      <section className="seccion"><h2>Elige tu categoría</h2><Planes /></section>
      <section className="seccion">
        <h2>Cómo funciona</h2>
        <ol className="como">{pasos.map(([t, x], i) => <li key={t}><b>{i + 1}</b><div><h3>{t}</h3><p>{x}</p></div></li>)}</ol>
      </section>
    </>
  );
}
