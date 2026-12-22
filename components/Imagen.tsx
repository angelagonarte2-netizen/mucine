type Props = { foto: string; alt?: string; tinte?: boolean; encuadre?: string; pronto?: boolean };

export default function Imagen({ foto, alt = "", tinte, encuadre, pronto }: Props) {
  const img = <img className="imagen" src={foto} alt={alt} loading={pronto ? "eager" : "lazy"} style={encuadre ? { objectPosition: encuadre } : undefined} />;
  return tinte ? <span className="tinte">{img}</span> : img;
}
