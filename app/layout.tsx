import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import Link from "next/link";
import Encabezado from "@/components/Encabezado";
import Logo from "@/components/Logo";
import { menu, sitio } from "@/content/sitio";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--fuente" });

export const metadata: Metadata = {
  title: { default: `Mucine | ${sitio.nombreLargo}`, template: "%s | Mucine" },
  description: "Mucine reúne a los compositores colombianos de música para cine.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CO" className={montserrat.variable}>
      <body>
        <a className="saltar" href="#contenido">Saltar al contenido</a>
        <Encabezado />
        <main id="contenido">{children}</main>
        <footer className="pie">
          <div><Logo /><p>{sitio.nombreLargo}</p></div>
          <nav aria-label="Pie de página">{menu.map((m) => <Link key={m.href} href={m.href}>{m.texto}</Link>)}</nav>
          <a href={sitio.instagram} target="_blank" rel="noreferrer">Instagram</a>
        </footer>
      </body>
    </html>
  );
}
