import { startSignup } from "./actions";

export default async function Signup({ searchParams }) {
  const sp = (await searchParams) || {};
  return (
    <main>
      <h1>Registro — Paso 1</h1>
      {sp.error && <p className="msg-error">{sp.error}</p>}
      {sp.ok && <p className="msg-ok">¡Listo {sp.name}! ✅</p>}

      <form action={startSignup}>
        <input name="name" placeholder="Nombre" required />
        <input type="email" name="email" placeholder="Correo" required />
        <button type="submit">Continuar</button>
      </form>
    </main>
  );
}