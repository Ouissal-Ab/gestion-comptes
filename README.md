\# Gestion des Comptes et Transactions — React + Apollo Client



\## Objectif du TP



Développer une application web en \*\*React\*\* qui consomme une \*\*API GraphQL\*\* (backend Spring Boot `banque-service`) à l'aide d'\*\*Apollo Client\*\*. L'application permet de :



\- créer et afficher des comptes bancaires (courant ou épargne) ;

\- ajouter des transactions (dépôts et retraits) et consulter leur historique ;

\- exécuter des \*\*requêtes\*\* GraphQL pour lire les données et des \*\*mutations\*\* pour les modifier ;

\- proposer une interface claire et responsive grâce à \*\*Tailwind CSS\*\*.



\## Captures d'écran



\### 1. Dépôt sur un compte



!\[Dépôt](Screenshots/Image1.png)



Un compte courant (ID 1, solde de 1000 €) a été créé via le formulaire « Créer un compte » et apparaît dans la liste des comptes. Un \*\*dépôt de 200 €\*\* a ensuite été effectué : le message « Transaction ajoutée avec succès » s'affiche, et la transaction apparaît en vert dans l'historique.



\### 2. Retrait sur un compte



!\[Retrait](Screenshots/Image2.png)



Un \*\*retrait de 200 €\*\* a été effectué sur le même compte. L'historique affiche maintenant les deux opérations : le dépôt en vert (+200 €) et le retrait en rouge (−200 €), ce qui permet de les distinguer d'un coup d'œil.



> \*\*Remarque :\*\* la mise à jour du solde après une transaction et la date de création sont gérées par le backend (`banque-service`), qui ne les calcule pas actuellement. C'est pourquoi le solde reste à 1000 € et la date affiche 01/01/1970. Le frontend affiche fidèlement les données renvoyées par l'API.

