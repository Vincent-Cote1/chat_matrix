"use server";
import { envoieMessage, recevoirMessages } from "@/app/matrix/matrix.service"
import { getServerSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";;
import { getMatrixConnection } from "@/app/_data/accessToken";

// Envoie le formulaire au salon Matrix en associant le message à l'utilisateur local connecté.
export const createMessageAction = async (formData) => {
  const unMessage = formData.get("message");
  const session = await getServerSession();
  const matrixConnection = await getMatrixConnection();



  if (!session || !session.user) { // si l'utilisateur n'est pas connecté, log l'erreur et retourne
    console.log("[CREATE MESSAGE ACTION ERROR]", "utilisateur non connecté");
    return;
  }

  if (!matrixConnection?.accessToken) { // si la connexion Matrix marche pas, log l'erreur et retourne
    console.log("[CREATE MESSAGE ACTION ERROR]", "connexion matrix introuvable");
    return;
  }

  // L'identifiant local est conservé dans l'événement Matrix pour retrouver le nom de l'auteur.
  await envoieMessage({ accessToken: matrixConnection.accessToken, roomId: matrixConnection.roomID, message: unMessage, senderId: session.user.id });
  revalidatePath("/chat");
};

// Charge les messages initiaux; sans curseur, Matrix démarre une nouvelle synchronisation.
export async function getMessagesAction(since = null) {
  const session = await getServerSession();

  if (!session?.user) { // si l'utilisateur n'est pas connecté, log l'erreur et retourne
    throw new Error("Utilisateur non connecté");
  }

  const matrixConnection = await getMatrixConnection(); // confirme que la connexion Matrix est possible

  if (!matrixConnection?.accessToken) { // si la connexion Matrix marche pas, log l'erreur et retourne
    throw new Error("Connexion Matrix introuvable");
  }

  return await recevoirMessages({ // retourne les messages du salon et le curseur pour la prochaine synchronisation
    accessToken: matrixConnection.accessToken,
    since,
  });
}

