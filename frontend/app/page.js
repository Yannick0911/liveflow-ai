"use client";

import { useState, useEffect } from 'react';
import { ShoppingBag, Box, AlertTriangle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import AddProductForm from '../components/AddProductForm';

export default function CataloguePage() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  const fetchProduits = async () => {
    try {
      setLoading(true);
      setFetchError(null);
      
      const { data, error } = await supabase
        .from('produits')
        .select('*')
        .order('created_at', { ascending: false });

      console.log("Debug Supabase - Data:", data, "Error:", error);

      if (error) {
        setFetchError(error);
        return; // Arrêter l'exécution ici en cas d'erreur API
      }
      
      setProduits(data || []);
    } catch (err) {
      console.error('Erreur lors du chargement du catalogue:', err);
      // Capture les erreurs réseau (CORS, offline...)
      setFetchError({ message: err.message || "Erreur inconnue lors du fetch." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduits();
  }, []);

  const formatPrice = (priceInCents) => {
    return (priceInCents / 100).toLocaleString('fr-FR', { style: 'currency', currency: 'XOF' }).replace('XOF', 'FCFA');
  };

  return (
    <main className="p-4 max-w-md mx-auto min-h-[80vh]">
      <header className="mb-6 pt-6 flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Catalogue</h1>
        <p className="text-sm font-medium text-gray-500">Gestion de vos stocks en direct</p>
      </header>

      <section className="pb-28">
        <AddProductForm onProductAdded={fetchProduits} />

        {loading ? (
          <div className="text-center text-sm font-medium text-gray-500 mt-10">Synchronisation du catalogue...</div>
        ) : fetchError ? (
          <div className="bg-red-50 border border-red-500 rounded-2xl p-6 shadow-sm mt-4">
            <div className="flex items-center gap-3 mb-3 text-red-700">
              <AlertTriangle size={24} strokeWidth={2.5} />
              <h2 className="text-base font-bold">Erreur Supabase</h2>
            </div>
            <div className="text-sm text-red-700 font-medium break-words space-y-1">
              <p><strong>Message :</strong> {fetchError.message}</p>
              {fetchError.details && <p><strong>Détails :</strong> {fetchError.details}</p>}
              {fetchError.hint && <p><strong>Indice :</strong> {fetchError.hint}</p>}
            </div>
          </div>
        ) : produits.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {produits.map((produit) => (
              <article 
                key={produit.id} 
                className={`flex flex-col bg-white rounded-2xl shadow-sm overflow-hidden transition-all border border-gray-100 ${
                  produit.quantite_disponible === 0 
                    ? 'opacity-60 grayscale-[50%]' 
                    : ''
                }`}
              >
                <div className="w-full aspect-square bg-gray-50 flex items-center justify-center border-b border-gray-50">
                  {produit.image_url ? (
                    <img src={produit.image_url} alt={produit.nom_produit} className="w-full h-full object-cover" />
                  ) : (
                    <ShoppingBag size={32} className="text-gray-300" strokeWidth={1.5} />
                  )}
                </div>
                
                <div className="p-4 flex flex-col flex-1">
                  <h2 className="text-sm font-bold text-gray-800 line-clamp-1 mb-1">{produit.nom_produit}</h2>
                  
                  <div className="mt-auto flex flex-col gap-1">
                    <div className="text-lg font-extrabold text-accent">
                      {formatPrice(produit.prix)}
                    </div>
                    <div className={`flex items-center gap-1.5 text-xs font-semibold ${produit.quantite_disponible === 0 ? 'text-red-500' : 'text-gray-500'}`}>
                      <Box size={14} strokeWidth={2.5} />
                      <span>{produit.quantite_disponible} en stock</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-sm border border-gray-100 mt-4">
            <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <ShoppingBag size={32} strokeWidth={1.5} className="text-blue-600" />
            </div>
            <span className="text-base font-bold text-gray-800">Aucun produit</span>
            <span className="text-sm text-gray-500 mt-1">Ajoutez votre premier article.</span>
          </div>
        )}
      </section>
    </main>
  );
}
