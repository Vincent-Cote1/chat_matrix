
import { getServerSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import Chat from "../_components/Chat";
import { getMessagesAction } from "../_actions/messagesActions";
import { getMatrixConnection } from "../_data/accessToken";
import { getUserById } from "../_data/users";

// Étape 3 — Protège le salon, charge le premier lot Matrix et prépare les messages pour l'interface.
const ChatPage = async () => {
  const session = await getServerSession();

  if (!session?.user) { // si l'utilisateur n'est pas connecté, redirige vers la page de connexion
    redirect("/auth");
  }

  const matrixConnection = await getMatrixConnection(); // confirme que la connexion Matrix est possible 

  const syncResponse = await getMessagesAction(); // récupère les messages du salon Matrix et le curseur pour la prochaine synchronisation

  const events =
    syncResponse.rooms?.join?.[matrixConnection.roomID]?.timeline?.events ?? [];

  // Ne garde que les messages texte du salon et associe chaque expéditeur à un compte local.
  const messages = await Promise.all(
    events
      .filter(
        event =>
          event.type === "m.room.message" &&
          event.content?.msgtype === "m.text"
      )
      .map(async event => {
        const senderId = event.content.app_sender_id;

        const user = senderId
          ? await getUserById(senderId)
          : null;

        return {
          event_id: event.event_id,
          content: event.content,
          username: user?.name ?? "Utilisateur inconnu",
        };
      })
  );

  return (
    <Chat
      messages={messages}
      nextBatch={syncResponse.next_batch}
    />
  );
};

export default ChatPage;
