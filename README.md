# LiveFlow AI

Agent WhatsApp piloté par IA pour la gestion de commandes et de catalogue produit : les messages clients reçus via l'API WhatsApp Cloud sont traités par un workflow n8n (avec une étape de vision Gemini pour les médias), et un tableau de bord web permet de suivre commandes, clients et catalogue en s'appuyant sur Supabase comme backend de données.

## Stack technique

- **Frontend** : Next.js 14 + React 18, Tailwind CSS (`frontend/`)
- **Orchestration agent** : n8n — workflow exporté dans `n8n/liveflow_whatsapp_agent.json` (réception des messages WhatsApp Cloud, traitement média/vision Gemini)
- **Backend / données** : Supabase — migrations SQL et seed dans `supabase/migrations/` et `supabase/seed.sql`
- **Intégration** : API WhatsApp Cloud (Meta for Developers)

## Installation et lancement local

Prérequis : Node.js, un compte Supabase (URL + clé anon du projet), un compte n8n (local ou cloud) important le workflow `n8n/liveflow_whatsapp_agent.json`, et [ngrok](https://ngrok.com/) pour exposer le webhook n8n en développement.

1. Installer les dépendances du frontend :
   ```bash
   cd frontend
   npm install
   ```
2. Configurer les variables d'environnement du frontend dans `frontend/.env.local` :
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```
3. Depuis la racine du dépôt, lancer :
   ```bash
   ./start_dev.sh
   ```
   Ce script démarre le tableau de bord Next.js sur `http://localhost:3000`.
4. Dans un **second terminal**, ouvrir le tunnel HTTPS requis par l'API WhatsApp Cloud pour atteindre le webhook n8n (orchestrateur attendu sur `http://localhost:5678`) :
   ```bash
   ngrok http 5678
   ```
   Copier l'URL HTTPS générée et la renseigner dans Meta for Developers > WhatsApp > Configuration, avec le chemin `https://votre-url-ngrok.com/webhook/whatsapp-incoming`.

Le lancement de n8n lui-même (import du workflow `n8n/liveflow_whatsapp_agent.json`) et l'application des migrations Supabase (`supabase/migrations/`) ne sont pas automatisés par `start_dev.sh` et sont à effectuer séparément selon votre environnement n8n/Supabase.

## Déploiement

Aucun déploiement en production n'est référencé dans ce dépôt à ce jour.
