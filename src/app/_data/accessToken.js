import { db } from "@/db";
import { matrixConnection } from "@/db/schema/schema";
import "server-only";

// Lit la connexion Matrix côté serveur; le jeton ne doit pas être exposé au navigateur.
export const getMatrixConnection = async () => {
  const [connection] = await db
    .select()
    .from(matrixConnection);

  return connection;
};