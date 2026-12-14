"use client";

import { useActionState } from "react";
import { signupAction } from "../_actions/authActions";
import ErrorMsg from "./ErrorMsg";

const AuthSignupForm = () => {
  const [state, formAction] = useActionState(signupAction, { error: "" });

  return (
    <form action={formAction} className="auth-form">
        <ErrorMsg message={state.error} />
        <div className="auth-field">
          <label htmlFor="fld_email">
            Courriel
          </label>
          <input
            type="email"
            id="fld_email"
            placeholder="nom@exemple.com"
            name="email"
          />
        </div>
        <div className="auth-field">
          <label htmlFor="fld_pwd">
            Mot de passe
          </label>
          <input
            type="password"
            id="fld_pwd"
            placeholder="Votre mot de passe"
            name="password"
          />
        </div>
        <div className="auth-field">
          <label htmlFor="fld_username">
            Nom d'utilisateur
          </label>
          <input
            type="text"
            id="fld_username"
            placeholder="Votre nom d'utilisateur"
            name="username"
          />
        </div>

      <button className="auth-submit">
        <span>Créer mon compte</span>
        <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
};
export default AuthSignupForm;
