"use client";

import { useActionState } from "react";
import { signinAction } from "../_actions/authActions";
import ErrorMsg from "./ErrorMsg";

const AuthLoginForm = () => {
  const [state, formAction] = useActionState(signinAction, { error: "" });

  return (
    <form action={formAction} className="auth-form">
        <ErrorMsg message={state.error} />
        <div className="auth-field">
          <label htmlFor="fld_email">
            Courriel
          </label>
          <input
            type="text"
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

      <button className="auth-submit">
        <span>Rejoindre le clavardage</span>
        <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
};
export default AuthLoginForm;
