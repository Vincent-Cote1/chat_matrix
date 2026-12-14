import Profil from "./Profil";
import ThemeSwitcher from "./ThemeSwitcher";

const ChatHeader = () => {
  return (
    <>
      <div>
        <span className="room-label">Salon Matrix</span>
        <div className="room-title">
          <span aria-hidden="true">#</span>
          general
        </div>
      </div>
      <div className="chat-actions">
        <Profil />
        <ThemeSwitcher />
      </div>
    </>
  );
};
export default ChatHeader;
