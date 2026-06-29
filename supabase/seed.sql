-- Nettoyage préventif des données existantes (Idéal pour des environnements de test)
TRUNCATE TABLE paniers_temporaires, clients_ecom, produits, boutiques RESTART IDENTITY CASCADE;

-- 1. Insertion de la Boutique de test (Utilisation d'UUID déterministes pour faciliter les tests)
INSERT INTO boutiques (id, nom_boutique, numero_whatsapp)
VALUES (
    '11111111-1111-1111-1111-111111111111', 
    'Boutique Abidjan Test', 
    '+2250102030405'
);

-- 2. Insertion des Produits de test
-- Note: Les prix sont saisis en centimes (x100) pour correspondre au formatage du front-end en FCFA (2500000 = 25000 FCFA)
INSERT INTO produits (id, boutique_id, nom_produit, description, prix, quantite_disponible, image_url)
VALUES 
(
    '22222222-2222-2222-2222-222222222222', 
    '11111111-1111-1111-1111-111111111111', 
    'Robe de Soirée Rouge', 
    'Élégante robe de soirée rouge avec finitions premium, parfaite pour les galas.', 
    2500000, 
    5, 
    'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&q=80&w=400&h=400'
),
(
    '33333333-3333-3333-3333-333333333333', 
    '11111111-1111-1111-1111-111111111111', 
    'Sac en Cuir Noir', 
    'Sac en cuir véritable finition mate, idéal pour le quotidien.', 
    1500000, 
    2, 
    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=400&h=400'
);

-- 3. Insertion du Client de test
-- Le champ bot_actif est à true : le webhook routera les requêtes vers l'Agent Gemini
INSERT INTO clients_ecom (id, boutique_id, telephone, nom, bot_actif)
VALUES (
    '44444444-4444-4444-4444-444444444444', 
    '11111111-1111-1111-1111-111111111111', 
    '+2250908070605', 
    'Client Test VIP', 
    true
);
