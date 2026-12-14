
"use client";

import { useEffect, useState } from "react";
import PostsList from "./PostsList";

function mergeMessages(currentMessages, incomingMessages) {
  // L'identifiant d'événement évite d'afficher deux fois le même message.
  const messagesById = new Map(
    currentMessages.map(message => [message.event_id, message])
  );

  for (const message of incomingMessages) {
    messagesById.set(message.event_id, message);
  }

  if (messagesById.size === currentMessages.length) {
    return currentMessages;
  }

  return Array.from(messagesById.values());
}

export default function MessagesLive({
  initialMessages,
  initialCursor
}) {
  // Les messages initiaux viennent du rendu serveur; les suivants sont ajoutés par la synchronisation.
  const [messages, setMessages] = useState(initialMessages);

  useEffect(() => {
    // Fusionne aussi les messages reçus lors d'un rafraîchissement serveur.
    setMessages(currentMessages =>
      mergeMessages(currentMessages, initialMessages)
    );
  }, [initialMessages]);

  useEffect(() => {
    let active = true;
    let cursor = initialCursor;
    let retryDelay = 1000;
    const controller = new AbortController();

    // Interroge l'API avec le curseur courant et réessaie si une synchronisation échoue.
    async function syncMessages() {
      while (active) {
        try {
          const url = cursor
            ? `/api/matrix/sync?since=${encodeURIComponent(cursor)}`
            : "/api/matrix/sync";

          const response = await fetch(url, { signal: controller.signal });
          const data = await response.json();

          if (!response.ok) {
            // Inclut le statut HTTP pour faciliter le diagnostic côté navigateur.
            throw new Error(
              data.error
                ? `${data.error} (HTTP ${response.status})`
                : `Erreur Matrix (HTTP ${response.status})`
            );
          }

          if (!active) break;

          // Déduplique les événements Matrix avant de les ajouter à la liste affichée.
          setMessages(previous => {
            return mergeMessages(previous, data.messages);
          });

          cursor = data.nextBatch;
          retryDelay = 1000;

        } catch (error) {
          if (!active) break;

          console.error(error);
          // Espace les tentatives en cas d'erreur, jusqu'à 30 secondes entre deux essais.
          await new Promise(resolve => setTimeout(resolve, retryDelay));
          retryDelay = Math.min(retryDelay * 2, 30000);
        }
      }
    }

    syncMessages();

    return () => {
      active = false;
      // Annule la requête en cours lorsque le composant est démonté ou relancé.
      controller.abort();
    };
  }, [initialCursor]);

  return <PostsList allMessages={messages} />;
}
