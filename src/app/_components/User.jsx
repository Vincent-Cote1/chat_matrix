'use client';
import { authClient } from "@/lib/auth-client";
const User = ({ nom, id }) => {
  const session = authClient.useSession();
  const isAuthUser = id === session.data?.user.id;

  return (
    <li className={`user-item ${isAuthUser ? "is-current" : ""}`}>
      <span className="presence-dot" aria-hidden="true" />
      <span className="user-name">{nom}</span>
      {isAuthUser && <span className="user-you">Vous</span>}
    </li>
  );
};
export default User;
