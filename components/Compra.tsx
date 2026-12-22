"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { categorias, pago, pesos } from "@/content/sitio";
import { elegir, useCarrito } from "./carrito";

const pasos = ["Categoría", "Requisitos", "Tus datos", "Pago"];
const vacio = { via: "", detalle: "", enlace: "", institucion: "", nombre: "", correo: "", telefono: "", ciudad: "", metodo: "transferencia" };

export default function Compra() {
  const categoria = useCarrito();
  const [paso, setPaso] = useState(0);
  const [listo, setListo] = useState(false);
  const [d, setD] = useState(vacio);
  const titulo = useRef<HTMLHeadingElement>(null);
  const primera = useRef(true);
  // Si se vacía el carrito (también desde otra pestaña), se vuelve al inicio.
  const p = categoria ? paso : 0;

  useEffect(() => {
    if (primera.current) { primera.current = false; return; }
    titulo.current?.focus();
  }, [p, listo]);

  const campo = (k: keyof typeof vacio) => ({
    name: k, value: d[k],
    onChange: (e: { target: { value: string } }) => setD({ ...d, [k]: e.target.value }),
  });
  const seguir = (e: FormEvent) => {
    e.preventDefault();
    if (p < 3) setPaso(p + 1);
    else setListo(true);
  };
  const reiniciar = () => { elegir(null); setD(vacio); setPaso(0); setListo(false); };

  if (listo && categoria) return (
    <div className="compra final">
      <div>
        <h2 ref={titulo} tabIndex={-1}>Así terminará tu solicitud</h2>
        <p>{d.nombre}, elegiste la membresía {categoria.nombre} por {pesos(categoria.precio)}.</p>
        <p className="aviso">Esta es una maqueta: no se envió ninguna solicitud ni se hizo ningún cobro.</p>
        <h3>Qué pasará después</h3>
        <ol className="lista">
          {d.metodo === "transferencia" && <li>Haces la transferencia y envías el comprobante a Mucine.</li>}
          {categoria.id === "senior" && <li>Mucine revisa tu participación en el BIFF o tu crédito.</li>}
          <li>Mucine confirma el pago y activa tu membresía.</li>
        </ol>
        <button className="boton" onClick={reiniciar}>Empezar de nuevo</button>
      </div>
    </div>
  );

  return (
    <div className="compra">
      <div>
        <ol className="pasos">
          {pasos.map((t, i) => (
            <li key={t} aria-current={i === p ? "step" : undefined} className={i < p ? "hecho" : ""}>
              <button type="button" disabled={i >= p} onClick={() => setPaso(i)}><b>{i + 1}</b>{t}</button>
            </li>
          ))}
        </ol>
        <form onSubmit={seguir}>
          <h2 ref={titulo} tabIndex={-1}>{["Elige tu categoría", "Cumple el requisito", "Cuéntanos quién eres", "Elige cómo pagar"][p]}</h2>

          {p === 0 && (
            <fieldset><legend className="oculto">Categoría</legend>
              {categorias.map((c) => (
                <label key={c.id} className="opcion">
                  <input type="radio" name="categoria" required checked={categoria?.id === c.id} onChange={() => elegir(c.id)} />
                  <span><strong>{c.nombre}</strong>{c.requisito}</span><b>{pesos(c.precio)}</b>
                </label>
              ))}
            </fieldset>
          )}

          {p === 1 && categoria?.id === "senior" && <>
            <fieldset><legend>¿Cuál de los dos tienes? Con uno es suficiente.</legend>
              {[["biff", "Participé en el BIFF"], ["credito", "Tengo un crédito en una película"]].map(([v, t]) => (
                <label key={v} className="opcion"><input type="radio" name="via" required value={v} checked={d.via === v} onChange={() => setD({ ...d, via: v })} /><span><strong>{t}</strong></span></label>
              ))}
            </fieldset>
            {d.via && <>
              <label className="campo">{d.via === "biff" ? "¿En qué año y con qué obra o rol?" : "Película, año y tu crédito"}<input required {...campo("detalle")} /></label>
              <label className="campo">Enlace para verificarlo (opcional)<input type="url" placeholder="https://" {...campo("enlace")} /></label>
            </>}
            <p className="nota">Si no tienes ninguno de los dos, puedes volver al paso 1 y elegir Adherente.</p>
          </>}
          {p === 1 && categoria?.id === "adherente" && <p>Esta categoría no pide créditos ni haber participado en el BIFF. Puedes continuar.</p>}
          {p === 1 && categoria?.id === "estudiante" && <label className="campo">¿Dónde estudias?<input required {...campo("institucion")} /></label>}

          {p === 2 && <>
            <label className="campo">Nombre completo<input required autoComplete="name" {...campo("nombre")} /></label>
            <label className="campo">Correo<input required type="email" autoComplete="email" {...campo("correo")} /></label>
            <div className="dos">
              <label className="campo">Teléfono<input required type="tel" autoComplete="tel" {...campo("telefono")} /></label>
              <label className="campo">Ciudad<input required autoComplete="address-level2" {...campo("ciudad")} /></label>
            </div>
          </>}

          {p === 3 && categoria && <>
            <fieldset><legend className="oculto">Medio de pago</legend>
              {[["transferencia", "Transferencia bancaria", "Pagas desde tu banco y envías el comprobante."], ["linea", "PSE o tarjeta", "Pasarela de pagos por conectar."]].map(([v, t, s]) => (
                <label key={v} className="opcion"><input type="radio" name="metodo" value={v} checked={d.metodo === v} onChange={() => setD({ ...d, metodo: v })} /><span><strong>{t}</strong>{s}</span></label>
              ))}
            </fieldset>
            {d.metodo === "transferencia" && (
              <dl className="datos">
                <dt>Banco</dt><dd>{pago.banco}</dd><dt>Tipo</dt><dd>{pago.tipoCuenta}</dd><dt>Cuenta</dt><dd>{pago.numero}</dd><dt>Titular</dt><dd>{pago.titular}</dd><dt>Valor</dt><dd>{pesos(categoria.precio)}</dd>
              </dl>
            )}
            <p className="aviso">Maqueta: al terminar no se envía ni se cobra nada.</p>
          </>}

          <div className="acciones">
            {p > 0 && <button type="button" className="boton linea" onClick={() => setPaso(p - 1)}>Volver</button>}
            <button className="boton">{p < 3 ? "Continuar" : "Terminar solicitud"}</button>
          </div>
        </form>
      </div>
      <aside className="resumen" aria-label="Tu carrito">
        <h2>Tu carrito</h2>
        {categoria ? <>
          <p className="linea-precio"><span>Membresía {categoria.nombre}</span><span>{pesos(categoria.precio)}</span></p>
          <button type="button" className="quitar" onClick={() => { elegir(null); setPaso(0); }}>Quitar</button>
          <p className="linea-precio total"><span>Total</span><span>{pesos(categoria.precio)} COP</span></p>
        </> : <p>Está vacío. Elige una categoría para empezar.</p>}
      </aside>
    </div>
  );
}
