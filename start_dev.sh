#!/bin/bash

# Couleurs pour le terminal
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}==========================================${NC}"
echo -e "${BLUE}    Lancement de LiveFlow AI (DEV)        ${NC}"
echo -e "${BLUE}==========================================${NC}"

# 1. Démarrage du frontend Next.js en arrière-plan
echo -e "\n${GREEN}[1/2] Démarrage du Tableau de Bord (Next.js)...${NC}"
cd frontend && npm run dev &
FRONTEND_PID=$!

# 2. Instructions de test End-to-End
echo -e "\n${YELLOW}[2/2] Configuration Webhook Meta Requise :${NC}"
echo -e "      ----------------------------------------"
echo -e "      Afin que l'API WhatsApp Cloud puisse frapper votre agent IA (n8n),"
echo -e "      vous devez ouvrir un tunnel sécurisé local."
echo -e "      "
echo -e "      ${GREEN}▶ Ouvrez un NOUVEAU terminal et exécutez :${NC}"
echo -e "      ${BLUE}ngrok http 5678${NC}"
echo -e "      "
echo -e "      ${GREEN}▶ Copiez l'URL HTTPS générée par ngrok${NC}"
echo -e "      et collez-la dans 'Meta for Developers' > WhatsApp > Configuration."
echo -e "      (Chemin final : https://votre-url-ngrok.com/webhook/whatsapp-incoming)"
echo -e "\n${BLUE}==========================================${NC}"
echo -e "🌐 Dashboard PWA  : ${GREEN}http://localhost:3000${NC}"
echo -e "⚙️  Orchestrateur  : ${GREEN}http://localhost:5678${NC}"
echo -e "${YELLOW}Pour arrêter l'environnement, pressez Ctrl+C.${NC}\n"

# Empêcher le script de se fermer en attendant le processus Next.js
wait $FRONTEND_PID
