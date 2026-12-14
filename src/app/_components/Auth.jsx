"use client";
import "./Auth.css";
import AuthLoginForm from "./AuthLoginForm";
import AuthSignupForm from "./AuthSignupForm";
import { useState } from "react";

// Permet de basculer entre les formulaires de connexion et d'inscription.
const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="Auth">
      <div className="auth-tabs" role="group" aria-label="Type d'accès">
        <button
          onClick={() => setIsLogin(true)}
          type="button"
          className={`auth-tab ${isLogin ? "is-active" : ""}`}
          aria-pressed={isLogin}
        >
          Connexion
        </button>
        <button
          onClick={() => setIsLogin(false)}
          type="button"
          className={`auth-tab ${!isLogin ? "is-active" : ""}`}
          aria-pressed={!isLogin}
        >
          Inscription
        </button>
      </div>

      {isLogin ? <AuthLoginForm /> : <AuthSignupForm />}
    </div>
  );
};
export default Auth;
