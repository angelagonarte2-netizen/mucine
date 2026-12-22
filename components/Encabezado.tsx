"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { menu } from "@/content/sitio";
import { useCarrito } from "./carrito";
import Logo from "./Logo";

export default function Encabezado() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const cantidad = useCarrito() ? 1 : 0;
  const cerrar = () => setAbierto(false);
  return (
    <header className="encabezado" onKeyDown={(e) => e.key === "Escape" && cerrar()}>
      <Link href="/" onClick={cerrar} aria-label="Mucine, inicio"><Logo /></Link>
      <nav id="menu" className={abierto ? "abierto" : ""} aria-label="Principal">
        {menu.map((m) => (
          <Link key={m.href} href={m.href} onClick={cerrar} aria-current={ruta === m.href ? "page" : undefined}>{m.texto}</Link>
        ))}
      </nav>
      <Link href="/carrito" onClick={cerrar} className="icono-carrito" aria-label={`Carrito, ${cantidad} ${cantidad === 1 ? "membresía" : "membresías"}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M2 3h3l3 12h11l3-8H6" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /></svg>
        <span>{cantidad}</span>
      </Link>
      <button className="boton-menu" aria-expanded={abierto} aria-controls="menu" onClick={() => setAbierto(!abierto)}>{abierto ? "Cerrar" : "Menú"}</button>
    </header>
  );
}
