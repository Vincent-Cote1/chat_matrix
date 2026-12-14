"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const getErrorMessage = (error, fallback) =>
  error instanceof Error && error.message ? error.message : fallback;

export const signupAction = async (_previousState, formData) => {
  const email = formData.get("email");
  const name = formData.get("username");
  const password = formData.get("password");

  try {
    await auth.api.signUpEmail({
      body: {
        name,
        email,
        password,
      },
    });
  } catch (error) {
    console.error("[SIGNUP ERROR]", error);
    return {
      error: getErrorMessage(error, "Impossible de créer le compte."),
    };
  }

  redirect("/chat");
};


export const signinAction = async (_previousState, formData) => {
  const email = formData.get("email");
  const password = formData.get("password");

  try {
    await auth.api.signInEmail({
      body: {
        email,
        password,
        rememberMe: true,
      },
      headers: await headers(),
    });
  } catch (error) {
    console.error("[SIGNIN ERROR]", error);
    return {
      error: getErrorMessage(error, "Impossible de se connecter."),
    };
  }

  redirect("/chat");
};

// Étape 7 — Termine la session Better Auth de l'utilisateur courant.
export const signOutAction = async () => {
  await auth.api.signOut({
    // This endpoint requires session cookies.
    headers: await headers(),
  });
};
