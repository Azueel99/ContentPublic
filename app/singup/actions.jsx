"use server";

import { redirect } from "next/navigation";

export async function startSignup(formData) {
  const name  = (formData.get("name")  || "").toString().trim();
  const email = (formData.get("email") || "").toString().trim();

  if (!name)  redirect("/signup?error=" + encodeURIComponent("Nombre requerido"));
  if (!email.includes("@"))
    redirect("/singup?error=" + encodeURIComponent("Email inválido"));

  redirect(`/singup/confirm?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`);
}

export async function finishSignup(formData) {
  const name  = (formData.get("name")  || "").toString().trim();
  const email = (formData.get("email") || "").toString().trim();
  // guardar en DB / enviar mail...
  redirect(`/singup?ok=1&name=${encodeURIComponent(name)}`);
}