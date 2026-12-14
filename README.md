# Fonctionnement de l'application

## Présentation

Cette application est un clavardage construit avec Next.js. Better Auth gère les comptes locaux et les sessions. Matrix transporte et conserve les messages dans un salon par l'API.

Les utilisateurs locaux partagent la même connexion Matrix et le même salon. Chaque message contient aussi l'identifiant local de l'auteur, ça permet d'afficher son nom dans l'application.

## logique des messages 

L'utilisateur se connecte avec son compte local.

La page `/chat` vérifie la session, ce connecte au compte matrix et reçois les messages du salon.

Le formulaire d'envoie de messages donne le contenu du message à une action serveur. Elle ajoute l'identifiant de l'utilisateur local au message et l'envoie à Matrix.

Le navigateur appelle `/api/matrix/sync` avec un marque page(curseur) pour seulement recevoir les nouveaux messages avec un délait de 30 secondes maximum entre chaque exécution.

Le naviguateur vérifie qu’il n’a pas déjà reçu le message pour éviter des messages en double, puis affiche le message et le nom de la personne qui l’a envoyé.

## Données et sécurité

Better Auth gère les comptes locaux.

Drizzle accède à la base de données, avec les utilisateurs locaux et les indentifiants pour la connexion Matrix.

Les messages du clavardage sont 100% sauvegarder dans matrix, aucune sauvegarde de messages locale

Le navigateur utilise une route API `/api/matrix/sync`, qui vérifie la session locale avant de récupérer les messages.

## Fichiers principaux

- `src/app/chat/page.jsx` Vérifie la session et charge les messages initiaux affiché dans le clavardage.
- `src/app/_actions/messagesActions.js` Envoie un message et récupère les messages initiaux.
- `src/app/matrix/matrix.service.jsx` Communication avec l'API Matrix.
- `src/app/api/matrix/sync/route.js` Fournit les nouveaux messages au navigateur.
- `src/app/_components/MessagesLive.jsx` Synchronise les messages et gère le marque page(curseur) côté navigateur.
- `src/app/_components/PostsList.jsx` et `Post.jsx` Affichent l'interface des messages.
