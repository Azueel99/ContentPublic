"use server";

import { redirect } from "next/navigation";

// Validación simple de email (suficiente para demo)
function isEmail(v) {
  return typeof v === "string" && /\S+@\S+\.\S+/.test(v);
}

export async function submitContacto(formData) {
  const nombre = (formData.get("nombre") || "").toString().trim();
  const email  = (formData.get("email")  || "").toString().trim();

  if (!nombre) {
    redirect(`/contacto?error=${encodeURIComponent("El nombre es obligatorio")}`);
  }
  if (!isEmail(email)) {
    redirect(`/contacto?error=${encodeURIComponent("Email inválido")}`);
  }

  // Aquí iría tu lógica real: guardar en DB, enviar correo, etc.
  // Si todo ok, PRG:
  redirect(`/contacto?ok=1&nombre=${encodeURIComponent(nombre)}`);
}