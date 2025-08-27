"use server";

import { redirect } from "next/navigation";

export async function echo(formData) {
console.log(formData); 
  const nombre = (formData.get("nombre") || "").toString().trim();
  const message = nombre ? `Hola, ${nombre}!` : "Hola!";
  redirect(`/eco?message=${encodeURIComponent(message)}`);
}