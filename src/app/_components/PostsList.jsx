
import Post from "./Post";

// Étape 4 — Convertit chaque événement Matrix normalisé en ligne de message.
const PostsList = ({ allMessages }) => {
  return (
    <section className="chat-feed" aria-label="Messages du salon" aria-live="polite">
      <h2 className="feed-heading">Conversation</h2>
      {allMessages.length === 0 ? (
        <div className="empty-state">
          <h2>Le salon est prêt.</h2>
          <p>Les nouveaux messages apparaîtront ici. Lancez la conversation.</p>
        </div>
      ) : (
        allMessages.map((m) => (
          <Post
            key={m.event_id}
            message={m.content.body}
            username={m.username}
          />
        ))
      )}
    </section>
  );
};

export default PostsList;
