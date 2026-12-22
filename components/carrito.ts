"use client";
import { useSyncExternalStore } from "react";
import { categorias, type CategoriaId } from "@/content/sitio";

// Solo se guarda la categoría elegida; los datos personales nunca quedan en el navegador.
const CLAVE = "mucine-carrito";
const EVENTO = "mucine-carrito";

const leer = () => {
  try { return localStorage.getItem(CLAVE); } catch { return null; }
};
const suscribir = (cb: () => void) => {
  window.addEventListener(EVENTO, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(EVENTO, cb); window.removeEventListener("storage", cb); };
};
export function elegir(id: CategoriaId | null) {
  if (id) localStorage.setItem(CLAVE, id);
  else localStorage.removeItem(CLAVE);
  window.dispatchEvent(new Event(EVENTO));
}
export function useCarrito() {
  const id = useSyncExternalStore(suscribir, leer, () => null);
  return categorias.find((c) => c.id === id) ?? null;
}
