
import ChatHeader from "./ChatHeader";
import PostForm from "./PostForm";
import UsersList from "./UsersList";
import ChatWrapper from "./chatWrapper";
import ChatHeaderWrapper from "./chatHeaderWrapper";
import MessagesLive from "./MessagesLive";
import { getAllUsers } from "../_data/users";

// Étape 4 — Assemble la liste des utilisateurs, l'en-tête, les messages en direct et le formulaire.
const Chat = async ({ messages, nextBatch }) => {
  const allUsers = await getAllUsers();

  return (
    <ChatWrapper>
      <UsersList allUsers={allUsers} />

      <main className="chat-main">
        <ChatHeaderWrapper>
          <ChatHeader />
        </ChatHeaderWrapper>

        <MessagesLive
          initialMessages={messages}
          initialCursor={nextBatch}
        />

        <PostForm />
      </main>
    </ChatWrapper>
  );
};

export default Chat;
