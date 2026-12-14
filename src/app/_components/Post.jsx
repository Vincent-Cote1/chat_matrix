'use client';

const Post = ({ message, username }) => {
  return (
    <article className="message-item">
      <span className="message-avatar" aria-hidden="true">
        {username?.[0]?.toUpperCase() ?? "?"}
      </span>
      <div className="message-content">
        <h3 className="message-author">{username}</h3>
        <p className="message-text">{message}</p>
      </div>
    </article>
  );
};
export default Post;
