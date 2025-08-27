import { finishSignup } from "../actions";

export default async function Confirm({ searchParams }) {
  const sp = (await searchParams) || {};
  const { name = "", email = "" } = sp;

  return (
    <main>
      <h1>Confirmar</h1>
      <p><strong>Nombre:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>

      <form action={finishSignup}>
        <input type="hidden" name="name" value={name} />
        <input type="hidden" name="email" value={email} />
        <button type="submit">Confirmar y enviar</button>
      </form>

      <p className="muted"><a href="/signup">Volver a editar</a></p>
    </main>
  );
}
