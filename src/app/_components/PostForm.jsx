'use client';
import { authClient } from "@/lib/auth-client";
import { createMessageAction } from "../_actions/messagesActions";
const PostForm = () => {
  const session = authClient.useSession();

  return (
    <footer className="chat-composer">
      <span className="composer-user">{session.data?.user.name}</span>
      <form action={createMessageAction} className="composer-form">
        <label className="sr-only" htmlFor="chat-message-input">
          Votre message
        </label>
        <input
          id="chat-message-input"
          type="text"
          className="composer-input"
          placeholder="Écrivez votre message..."
          name="message"
          required
        />
        <button className="composer-submit">
          <span>Envoyer</span>
          <span aria-hidden="true">↗</span>
        </button>
      </form>
      <p className="composer-note">Les messages sont envoyés dans le salon Matrix.</p>
    </footer>
  );
};
export default PostForm;
