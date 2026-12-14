import { getServerSession } from "@/lib/auth";
import { signOutAction } from "../_actions/authActions";

const Profil = async () => {

  return (
    <div>
      <button
        onClick={signOutAction}
        type="button"
        className="quiet-button"
      >
        Déconnexion
      </button>
    </div>
  );
};
export default Profil;
