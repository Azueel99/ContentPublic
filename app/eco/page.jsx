import { echo } from "./actions";

export default async function Eco({ searchParams }) {
  const message = await searchParams?.message;
  return (
    <main>
      <h1>Ejercicio A1 — Eco</h1>
      {message && <p className="msg-ok">{message}</p>}
      <form action={echo}>
        <input name="nombre" placeholder="Tu nombre" required />
        <button type="submit">Decir hola</button>
      </form>
      <p className="muted">El servidor hace redirect con el mensaje en el querystring.</p>
    </main> 
  );
}
