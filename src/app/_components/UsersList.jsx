'use client';
import User from "./User";
const UsersList = ({allUsers}) => {
  return (
    <aside className="chat-sidebar" aria-label="Membres du clavardage">
      <a className="chat-brand" href="/chat" aria-label="Clavardage">
        <span className="chat-brand-mark">c<span>.</span></span>
        <span className="chat-brand-copy">
          <strong>Clavardage</strong>
          <small>Matrix · en direct</small>
        </span>
      </a>
      <div className="sidebar-heading">
        <div>
          <span className="chat-eyebrow">Communauté</span>
          <h2>Membres</h2>
        </div>
        <span className="user-count" aria-label={`${allUsers.length} membres`}>
          {allUsers.length}
        </span>
      </div>
      <ul className="user-list">
        {allUsers.map((u) => (
          <User key={u.id} nom={u.name} id={u.id} />
        ))}
      </ul>
    </aside>
  );
};
export default UsersList;
