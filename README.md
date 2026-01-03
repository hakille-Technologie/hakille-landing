# AI Model Builder

## Entraînement & Stockage

### Fonctionnalités Principales

#### Entraînement Flexible
✅ Option d'entraînement local ou sur GPU cloud
- Support pour l'entraînement sur machine locale
- Intégration avec des services GPU cloud pour l'accélération

#### Monitoring & Logs
✅ Gestion des logs et de la progression en temps réel
- Suivi détaillé de l'entraînement
- Visualisation de la progression
- Métriques en temps réel

#### Persistance des Modèles
✅ Sauvegarde des modèles pour réutilisation
- Stockage sécurisé des modèles entraînés
- Versioning des modèles
- Export et import facilités

### Infrastructure Cloud

Support multi-cloud pour l'hébergement et le déploiement :
- Amazon Web Services (AWS)
- Google Cloud Platform (GCP)
- Microsoft Azure

Ces services cloud permettent :
- L'entraînement distribué
- Le stockage évolutif
- Le déploiement automatisé

## Déploiement avec Vercel

Pour déployer l'application sur Vercel, suivez ces étapes :

1. **Installation de Vercel CLI** (si ce n'est pas déjà fait)
```bash
npm install -g vercel
```

2. **Connexion à votre compte Vercel**
```bash
vercel login
```

3. **Configuration des variables d'environnement**
Assurez-vous d'avoir configuré toutes les variables d'environnement nécessaires dans votre projet Vercel :
- VITE_FIREBASE_API_KEY
- VITE_FIREBASE_AUTH_DOMAIN
- VITE_FIREBASE_PROJECT_ID
- VITE_FIREBASE_STORAGE_BUCKET
- VITE_FIREBASE_MESSAGING_SENDER_ID
- VITE_FIREBASE_APP_ID

4. **Déploiement**

Pour un déploiement de développement (preview) :
```bash
vercel
```

Pour un déploiement en production :
```bash
vercel --prod
```

L'application sera automatiquement déployée et vous recevrez l'URL de votre application.

5. **Déploiements ultérieurs**
Chaque fois que vous poussez des modifications sur la branche principale, Vercel déploiera automatiquement les mises à jour.

Pour forcer un nouveau déploiement :
```bash
vercel deploy --prod
```

### Configuration du projet

Le fichier `vercel.json` est déjà configuré avec les paramètres suivants :
```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "outputDirectory": "dist",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

Cette configuration assure que :
- L'application est correctement construite avec Vite
- Les routes sont gérées correctement pour une SPA
- Les commandes de build et d'installation sont appropriées

## Docker Usage

### Development

Pour lancer l'application en mode développement avec Docker :

```bash
docker-compose up dev
```

L'application sera disponible sur http://localhost:5173

### Production

Pour construire et lancer l'application en production :

```bash
docker-compose up app
```

L'application sera disponible sur http://localhost:80

### Commandes utiles

- Reconstruire les images : `docker-compose build`
- Arrêter les conteneurs : `docker-compose down`
- Voir les logs : `docker-compose logs -f`
- Nettoyer les ressources : `docker-compose down -v --rmi all`
