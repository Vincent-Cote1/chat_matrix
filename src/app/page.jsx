import { getServerSession } from "@/lib/auth"
import { redirect } from "next/navigation";
import { verifConnexionMatrix } from "@/app/matrix/matrix.service"
import { getMatrixConnection } from "./_data/accessToken";

// Contrôle la session et la connexion Matrix 
const HomePage = async () => {
  const session = await getServerSession();
  const matrixConnection = await getMatrixConnection();
  const accessToken = matrixConnection?.[0];
  const verif = await verifConnexionMatrix({ accessToken: accessToken?.accessToken });
  console.log(verif);


  console.log(session?.user.name);
  if (!session) {
    redirect(`./auth`);
  }

  return (
    <main className="entry-page">
      <h1>Accueil</h1>
    </main>
  );
};
export default HomePage;
