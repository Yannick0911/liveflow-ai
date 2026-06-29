-- ==============================================================================
-- PROJET : LiveFlow AI - Architecture Base de données (PostgreSQL / Supabase)
-- ==============================================================================

-- Activation de l'extension pg_cron (nécessaire pour la planification)
CREATE EXTENSION IF NOT EXISTS pg_cron;

-- ==============================================================================
-- 1. Modélisation de l'entité Boutiques et Clients
-- ==============================================================================

CREATE TABLE IF NOT EXISTS boutiques (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nom_boutique TEXT NOT NULL,
    numero_whatsapp TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS clients_ecom (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    boutique_id UUID NOT NULL REFERENCES boutiques(id) ON DELETE CASCADE,
    telephone TEXT NOT NULL,
    nom TEXT,
    bot_actif BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE (boutique_id, telephone)
);

-- ==============================================================================
-- 2. Modélisation du Catalogue et des Stocks
-- ==============================================================================

CREATE TABLE IF NOT EXISTS produits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    boutique_id UUID NOT NULL REFERENCES boutiques(id) ON DELETE CASCADE,
    nom_produit TEXT NOT NULL,
    description TEXT,
    prix INTEGER NOT NULL DEFAULT 0,
    quantite_disponible INTEGER NOT NULL DEFAULT 0 CHECK (quantite_disponible >= 0),
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==============================================================================
-- 3. Logique de Réservation Temporaire (Gestion des conflits)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS paniers_temporaires (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID NOT NULL REFERENCES clients_ecom(id) ON DELETE CASCADE,
    produit_id UUID NOT NULL REFERENCES produits(id) ON DELETE CASCADE,
    quantite INTEGER NOT NULL CHECK (quantite > 0),
    expire_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==============================================================================
-- 4. Fonction PostgreSQL : Libération des paniers expirés
-- ==============================================================================

CREATE OR REPLACE FUNCTION liberer_paniers_expires()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
    WITH expired_carts AS (
        -- Suppression atomique des paniers et récupération des quantités
        DELETE FROM paniers_temporaires
        WHERE expire_at < NOW()
        RETURNING produit_id, quantite
    ),
    grouped_returns AS (
        -- Groupement en cas de paniers multiples pour le même produit
        SELECT produit_id, SUM(quantite) AS total_quantite_retour
        FROM expired_carts
        GROUP BY produit_id
    )
    -- Ré-incrémentation du stock dans la table des produits
    UPDATE produits p
    SET quantite_disponible = p.quantite_disponible + gr.total_quantite_retour
    FROM grouped_returns gr
    WHERE p.id = gr.produit_id;
END;
$$;

-- ==============================================================================
-- 5. Planification automatique avec pg_cron
-- ==============================================================================

SELECT cron.unschedule('job-liberer-paniers-liveflow');

SELECT cron.schedule(
    'job-liberer-paniers-liveflow', 
    '* * * * *', 
    $$SELECT liberer_paniers_expires()$$
);
