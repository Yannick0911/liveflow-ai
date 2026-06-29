-- ==============================================================================
-- PROJET : LiveFlow AI - Configuration des Politiques RLS (Développement PWA)
-- ==============================================================================
-- AVERTISSEMENT : Ces politiques ultra-permissives sont conçues pour faciliter le 
-- développement de la PWA et les tests de connexion via la clé Anonyme (anon key).
-- En environnement de production définitif, elles devront être restreintes 
-- (ex: auth.uid() = boutique_id) si l'authentification Auth Supabase est activée.
-- ==============================================================================

-- 1. Règles RLS pour le Catalogue (table 'produits')
ALTER TABLE produits ENABLE ROW LEVEL SECURITY;

-- Autoriser la lecture de tous les produits par n'importe qui (Accès PWA)
CREATE POLICY "Lecture publique des produits autorisée"
ON produits FOR SELECT
USING (true);

-- Autoriser l'ajout de nouveaux produits via le formulaire Frontend
CREATE POLICY "Insertion publique des produits autorisée"
ON produits FOR INSERT
WITH CHECK (true);

-- ==============================================================================
-- 2. Règles RLS pour la Messagerie (table 'clients_ecom')
-- ==============================================================================

ALTER TABLE clients_ecom ENABLE ROW LEVEL SECURITY;

-- Autoriser la lecture pour afficher la liste des clients dans le dashboard
CREATE POLICY "Lecture publique des clients autorisée"
ON clients_ecom FOR SELECT
USING (true);

-- Autoriser la modification (Spécifique pour le basculement "Contrôle IA / Humain")
-- Le USING (true) permet de trouver la ligne, et le CHECK optionnel vérifie la modif.
CREATE POLICY "Mise à jour publique des clients autorisée"
ON clients_ecom FOR UPDATE
USING (true);
