# PROJECT_STATUS.md

## Stack et décisions clés

Agent WhatsApp piloté par IA, orchestré via **n8n** (workflow
`liveflow_whatsapp_agent.json` exporté dans `n8n/`), avec **Supabase**
comme backend de données (dossier `supabase/` : `migrations/`, `seed.sql`),
et un tableau de bord **Next.js + Tailwind CSS** (`frontend/`).

**Décision d'intégration notable** : réception des messages entrants via
l'API WhatsApp Cloud (Meta for Developers), qui nécessite en développement
un tunnel HTTPS local (`ngrok http 5678`) pointant vers le webhook n8n
(`/webhook/whatsapp-incoming`) — pas d'exposition directe du port local.

## État actuel

- Le script `start_dev.sh` démarre le frontend Next.js en arrière-plan et
  rappelle la procédure ngrok à exécuter manuellement dans un second
  terminal — le lancement local n'est donc pas encore entièrement
  automatisé (étape ngrok manuelle par conception, ou faute d'un tunnel
  géré).
- Un workflow n8n complet existe déjà (`liveflow_whatsapp_agent.json`),
  ainsi que des migrations et un seed Supabase — la brique agent/données
  a une base concrète, pas seulement un squelette.

## En cours

Rien d'identifié comme actif au moment de la rédaction de ce fichier —
aucun document de suivi n'existait avant ce `PROJECT_STATUS.md` (pas de
README ni de fichier `*MEMORY*`/`*STATE*` trouvé à la racine).

## Bloquant / en attente d'une décision utilisateur

- **Absence de documentation projet préexistante** (pas de README) : la
  vision produit précise (au-delà de "agent WhatsApp IA piloté par n8n")
  n'est pas capturée ailleurs que dans le workflow n8n lui-même — à
  documenter si le projet prend de l'ampleur.
- **Dépendance à ngrok en développement** : fonctionnelle mais manuelle à
  chaque session de dev ; un tunnel plus permanent (Cloudflare Tunnel) est
  la même recommandation que celle déjà appliquée sur SoutraFood pour un
  besoin similaire.

## Dernière session

Première version de ce fichier, créée lors de la standardisation
`PROJECT_STATUS.md` sur les 10 projets du portefeuille (voir
`~/dev/CONSOLIDATION_REPORT.md`). Propagation des 3 fichiers de règles du
starter kit (`00`, `10`, `25`) dans la même session.
