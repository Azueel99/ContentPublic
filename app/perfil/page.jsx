import { rememberName } from "./actions";
import { cookies } from "next/headers";

export default async function Prefil({ searchParams }) {
  const sp = (await searchParams) || {};
  const jar = await cookies();                     // 👈 await
  const saved = jar.get("name")?.value || "";

  return (
    <main>
      <h1>Recordarme con cookies</h1>
      {sp.error && <p className="msg-error">{sp.error}</p>}
      {sp.ok && <p className="msg-ok">Guardado ✅</p>}

      <form action={rememberName}>
        <input name="name" placeholder="Tu nombre" defaultValue={saved} required />
        <button type="submit">Guardar</button>
      </form>
    </main>
  );
}