import { Compositores, Franja } from "@/components/Bloques";

export const metadata = { title: "Compositores" };

export default function Pagina() {
  return <><Franja titulo="Los compositores" foto="/fotos/violines-taller.jpg" /><Compositores /></>;
}
