# Ticket Tracker

Application de gestion de tickets de support, pour Android, iOS et le web.

**[Essayer la démo en ligne](https://bryandportofofiol.vercel.app/ticket-tracker/)** : aucune installation ni inscription. Les tickets restent dans votre navigateur.

![L'application sur téléphone : liste des tickets, création, suivi et note](docs/screens.png)

## Ce que fait l'application

- Créer, modifier et supprimer des tickets, avec une confirmation avant toute suppression
- Suivre chaque ticket : `Created`, `Under Assistance`, `Completed`, puis le rouvrir si besoin
- Assigner automatiquement le ticket à l'agent qui a le moins de tickets ouverts
- Rechercher et filtrer par statut
- Noter le support sur 5 une fois le ticket terminé
- Garder les tickets sur l'appareil, même après fermeture

## À tester en une minute

1. Touchez **New ticket**, activez **Assign automatically** et créez le ticket : un agent lui est attribué.
2. Touchez **Start**, puis **Complete**, et donnez une note.
3. Fermez et rouvrez l'application : le ticket est toujours là.
4. **Reset demo**, en bas de la liste, remet les tickets d'exemple.

## Lancer le projet

Il faut [Node.js](https://nodejs.org) 20 ou plus récent.

```bash
git clone https://github.com/leroy-signe/ticket-tracker.git
cd ticket-tracker
npm install
npm run web
```

Sur téléphone, lancez `npm start` et scannez le QR code avec [Expo Go](https://expo.dev/go). Le projet utilise Expo SDK 54 : prenez la version d'Expo Go qui correspond.

| Commande | Effet |
| --- | --- |
| `npm test` | Lance les tests |
| `npm run lint` | Vérifie le code |
| `npm run build:demo` | Génère la démo web dans `demo/index.html` |

## Organisation du code

- `App.js` : écran principal
- `src/tickets.js` : règles de gestion, sans interface
- `src/storage.js` : enregistrement sur l'appareil
- `src/components/` : formulaire, carte de ticket, fenêtres
- `__tests__/` : tests des règles et de l'interface

## Limites

C'est un projet de démonstration : pas de serveur ni de comptes, et les agents (Awa, Lina, Marc) sont fictifs. Les tickets ne sont pas partagés entre appareils.

## Technologies

React Native, Expo, AsyncStorage, Jest et React Native Testing Library.

Projet réalisé par [Tagam Signe Gildes Bryand](https://bryandportofofiol.vercel.app/).
