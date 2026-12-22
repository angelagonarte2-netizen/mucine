"use client";
import { useRouter } from "next/navigation";
import { categorias, pesos } from "@/content/sitio";
import { elegir } from "./carrito";

export default function Planes() {
  const router = useRouter();
  return (
    <ul className="planes">
      {categorias.map((c) => (
        <li key={c.id} className={`plan ${c.id}`}>
          <h3>{c.nombre}</h3>
          <p className="precio">{pesos(c.precio)} <small>COP</small></p>
          <p>{c.para}</p>
          <p className="requisito"><strong>Requisito</strong>{c.requisito}</p>
          <button className="boton" onClick={() => { elegir(c.id); router.push("/carrito"); }}>Añadir al carrito<span className="oculto">: {c.nombre}</span></button>
        </li>
      ))}
    </ul>
  );
}
