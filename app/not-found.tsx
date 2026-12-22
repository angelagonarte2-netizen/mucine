import Link from "next/link";

export default function NoEncontrada() {
  return <section className="seccion"><h1>No encontramos esta página</h1><p><Link className="boton" href="/">Volver al inicio</Link></p></section>;
}
