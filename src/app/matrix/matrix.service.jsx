import { randomUUID } from "node:crypto"

const MATRIX_HOMESERVER =
    "https://matrix.org";

// Ces appels sont faits côté serveur afin de garder le jeton d'accès Matrix hors du navigateur.

// Vérifie le jeton en vérifiant si la connexion marche
export async function verifConnexionMatrix({ accessToken }) { //Vérifie la connexion Matrix en demandant l'identité du compte associé au jeton d'accès.
    const response = await fetch(`${MATRIX_HOMESERVER}/_matrix/client/v3/account/whoami`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${accessToken}`,
            }
        }
    )

    if (!response.ok) {
        const errorText = await response.text();

        console.log(response.status);
        console.log(errorText)
    }
    console.log(response)
    return response;
};

// Publie un message texte dans le salon et ajoute l'identifiant local de son auteur.
export async function envoieMessage({ accessToken, roomId, message, senderId }) {
    // L'identifiant unique sert de transaction Matrix pour cet envoi.

    const msgId = randomUUID(); //encrype l'ID du message

    const url = `https://matrix.org/_matrix/client/v3/rooms/` + `${encodeURIComponent(roomId)}/send/m.room.message/${msgId}`; // URL pour envoyer le message

    // Le corps de la requête ccontient le type de message, le texte et l'identifiant local de l'auteur.
    const response = await fetch(url, { method: "PUT", headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" }, body: JSON.stringify({ msgtype: "m.text", body: message, app_sender_id: senderId }) });


    const data = await response.json();

    if (!response.ok) { // si l'envoi échoue, log l'erreur côté serveur et renvoie une erreur côté client
        console.error("Erreur Matrix:", data);
        throw new Error(data.error || "Erreur lors de l'envoi");
    }

    return data; // retourne le contenu du message envoyé
}

// Lit les messages du salon. Le curseur since limite la réception aux événements récents.
export async function recevoirMessages({ accessToken, since }) {
    // délai maximal .
    const params = new URLSearchParams({
        timeout: "300"
    });

    if (since) { // si un curseur est fourni, l'ajoute aux paramètres pour récupérerles événements récents.
        params.set("since", since);
    }

    const url = `https://matrix.org/_matrix/client/v3/sync?${params}`; // URL pour synchroniser les messages du salon avec le serveur Matrix

    const response = await fetch(url, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${accessToken}`
        },
        cache: "no-store"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || "Erreur Matrix");
    }

    return data; // retourne les messages du salon et le curseur pour la prochaine synchronisation
}