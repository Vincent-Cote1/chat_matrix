import { db } from "@/db";
import { user } from "@/db/schema/auth-schema";
import { eq } from "drizzle-orm";
import "server-only";
import wait from "../_helpers/wait";

// Fournit la liste locale utilisée dans le panneau des utilisateurs du clavardage.
export const getAllUsers = async () => {
  wait(1);
  const users = await db.select().from(user).orderBy(user.name).limit(100);
  return users;
};

// Compte les comptes inscrits pour la page d'authentification.
export const getUsersCount = async () => {
  const allUsers = await getAllUsers();
  return allUsers.length;
};

// Résout l'identifiant local intégré à un événement Matrix en nom affichable.
export const getUserById = async (id) => {
  const [foundUser] = await db
    .select()
    .from(user)
    .where(eq(user.id, id));

  return foundUser;
};
