import { submitContacto } from "./action";

export default async function Contacto({ searchParams }) {
  // ¡IMPORTANTE! await a searchParams (API async en Next moderno)
  const sp = await searchParams || {};
  const ok = sp.ok;
  const error = sp.error;
  const nombre = sp.nombre;

  return (
    <main>
      <h1>Ejercicio 2 — Contacto</h1>

      {error && <p className="msg-error">{error}</p>}
      {ok && <p className="msg-ok">¡Gracias {nombre}! Te contactaremos pronto.</p>}

      <form action={submitContacto}>
        <input name="nombre" placeholder="Nombre" required />
        <input type="email" name="email" placeholder="Correo" required />
        <button type="submit">Enviar</button>
      </form>

      <p className="muted">
        Este form funciona sin JS. Usamos Post → Redirect → Get y mensajes por querystring.
      </p>
    </main>
  );
}