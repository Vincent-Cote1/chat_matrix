
import { NextResponse } from "next/server";

import { getServerSession } from "@/lib/auth";
import { getMatrixConnection } from "@/app/_data/accessToken";
import { recevoirMessages } from "@/app/matrix/matrix.service";
import { getUserById } from "@/app/_data/users";
export const dynamic = "force-dynamic";

export async function GET(request) { // fonction pour gérer la réception des messages depuis l'API Matrix
  try {

    const session = await getServerSession();

    if (!session?.user) { // si l'utilisateur n'est pas connecté, renvoyer une réponse 401
      return NextResponse.json(
        { error: "Non autorisé" },
        { status: 401 }
      );
    }


    const connection = await getMatrixConnection();

    if (!connection?.accessToken || !connection?.roomID) { // si la connexion Matrix marche pas, renvoyer une réponse 400
      return NextResponse.json(
        { error: "Connexion Matrix introuvable" },
        { status: 400 }
      );
    }

    // permet de récupérer les messages depuis un certain point
    const { searchParams } = new URL(request.url);
    const since = searchParams.get("since");

    // Récupère les événements Matrix apparus depuis la synchronisation précédente.
    const response = await recevoirMessages({
      accessToken: connection.accessToken,
      since,
    });


    const events = // récupère les événements du salon Matrix pour le roomID de la connexion
      response.rooms?.join?.[connection.roomID]?.timeline?.events ?? [];



    // Garde les messages texte et convertit l'identifiant local de l'auteur en nom affichable.
    const messages = await Promise.all(
      events
        .filter( // filtre les événements pour ne garder que les messages texte
          (event) =>
            event.type === "m.room.message" &&
            event.content?.msgtype === "m.text"
        )
        .map(async (event) => { // pour chaque événement, récupère l'identifiant de l'auteur et le nom de l'utilisateur correspondant
          const senderId = event.content.app_sender_id;
          const user = senderId // si l'identifiant de l'auteur existe, récupère l'utilisateur correspondant, sinon renvoie null
            ? await getUserById(senderId)
            : null;

          return {
            event_id: event.event_id,
            content: event.content,
            username: user?.name ?? "Utilisateur inconnu",
          };
        })
    );

    return NextResponse.json({ // retourne les messages et le curseur pour la prochaine synchronisation
      messages,
      nextBatch: response.next_batch,
    });

  } catch (error) { // si une erreur, log l'erreur et retourne une réponse 500
    console.error("Matrix Sync API Error:", error);

    // Le détail technique reste dans les journaux du serveur.
    return NextResponse.json(
      { error: "Erreur lors de la synchronisation Matrix" },
      { status: 500 }
    );
  }
}
