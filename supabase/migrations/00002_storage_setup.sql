-- ==============================================================================
-- PROJET : LiveFlow AI - Configuration Storage Supabase
-- ==============================================================================

-- 1. Création du bucket public 'produits_images' pour le RAG Multimodal
INSERT INTO storage.buckets (id, name, public)
VALUES ('produits_images', 'produits_images', true)
ON CONFLICT (id) DO NOTHING;

-- 2. Configuration des policies de sécurité (RLS) sur les objets de stockage

-- Autoriser la lecture publique (Le frontend et Gemini vision ont besoin d'y accéder)
CREATE POLICY "Images des produits accessibles publiquement"
ON storage.objects FOR SELECT
USING ( bucket_id = 'produits_images' );

-- Autoriser l'insertion (Upload via le Dashboard PWA)
-- Note : En production, conditionner via "auth.role() = 'authenticated'"
CREATE POLICY "Upload autorisé pour les images de produits"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'produits_images' );
