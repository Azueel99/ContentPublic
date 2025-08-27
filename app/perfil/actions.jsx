"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function rememberName(formData) {
  const name = (formData.get("name") || "").toString().trim();
  if (!name) {
    redirect("/prefill?error=" + encodeURIComponent("Nombre requerido"));
  }

  const jar = await cookies();       // 👈 await
  jar.set("name", name, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    httpOnly: true,
    sameSite: "lax"
  });

 redirect("/perfil?ok=1");
}