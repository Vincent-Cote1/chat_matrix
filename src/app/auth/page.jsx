import Auth from "../_components/Auth";
import { getUsersCount } from "../_data/users";
export const dynamic = "force-dynamic";

export default async function Home() {
  const usersCount = await getUsersCount();
  const pluriel = usersCount > 1 ? "s" : "";

  return (
    <main className="auth-page">
      <section className="auth-intro">
        <a className="auth-brand" href="/" aria-label="Clavardage, accueil">
          <span className="auth-brand-mark">
            c<span>.</span>
          </span>
          <span className="auth-brand-label">
            Espace
            <br />
            de clavardage
          </span>
        </a>

        <div className="auth-intro-copy">
          <p className="auth-eyebrow">Une communauté, en direct</p>
          <h1 className="auth-title">
            Créer.
            <br />
            Connecter.
            <br />
            <em>Clavarder.</em>
          </h1>
          <p className="auth-description">
            Retrouvez votre équipe dans un espace simple, vivant et relié à
            Matrix.
          </p>
        </div>

        <div className="auth-footnote">
          <span aria-hidden="true" />
          Pensé pour les conversations qui comptent
        </div>
      </section>

      <section className="auth-panel" aria-labelledby="auth-heading">
        <div className="auth-card">
          <p className="auth-eyebrow">Bienvenue</p>
          <h2 className="auth-card-heading" id="auth-heading">
            Rejoindre le clavardage
          </h2>
          <p className="auth-card-copy">
            Connectez-vous ou créez un compte pour poursuivre la conversation.
          </p>
          <p className="auth-count">
            <strong>{usersCount}</strong>
            utilisateur{pluriel} inscrit{pluriel}
          </p>
          <Auth />
        </div>
      </section>
    </main>
  );
}
