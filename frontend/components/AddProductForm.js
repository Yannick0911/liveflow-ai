"use client";

import { useState, useRef } from 'react';
import { Upload, X, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function AddProductForm({ onProductAdded }) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  
  const [formData, setFormData] = useState({
    nom_produit: '',
    prix: '',
    quantite: ''
  });

  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let image_url = null;

      // 1. Upload de l'image vers Supabase Storage
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('produits_images')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        // Récupération de l'URL publique absolue
        const { data: publicUrlData } = supabase.storage
          .from('produits_images')
          .getPublicUrl(filePath);

        image_url = publicUrlData.publicUrl;
      }

      // Conversion monétaire stricte (prix en centimes pour la BDD)
      const prixCentimes = parseInt(formData.prix) * 100;

      // 2. Insertion dans la base de données relationnelle
      // Note: Utilisation de l'ID de boutique généré dans notre fichier de test seed.sql
      const { error: dbError } = await supabase
        .from('produits')
        .insert([{
          boutique_id: '11111111-1111-1111-1111-111111111111',
          nom_produit: formData.nom_produit,
          prix: prixCentimes,
          quantite_disponible: parseInt(formData.quantite),
          image_url: image_url
        }]);

      if (dbError) throw dbError;

      // Remise à zéro et fermeture
      setIsOpen(false);
      setFormData({ nom_produit: '', prix: '', quantite: '' });
      setFile(null);
      if (onProductAdded) onProductAdded();

    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de l'enregistrement de l'image ou du produit.");
    } finally {
      setLoading(false);
    }
  };

  // État minimaliste (fermé)
  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="w-full mb-6 border border-dashed border-border bg-surface hover:bg-surfaceHover transition-colors rounded-xl p-4 flex flex-col items-center justify-center text-gray-400 text-sm"
      >
        <Upload size={20} className="mb-2" />
        <span>Ajouter un nouveau produit</span>
      </button>
    );
  }

  // État étendu (formulaire)
  return (
    <form onSubmit={handleSubmit} className="mb-8 border border-border bg-surface rounded-xl p-5 relative">
      <button 
        type="button" 
        onClick={() => setIsOpen(false)}
        className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
      >
        <X size={18} />
      </button>
      
      <h2 className="text-lg font-serif mb-4">Nouveau produit</h2>

      {error && <p className="text-red-400 text-xs mb-4">{error}</p>}

      <div className="space-y-4">
        <div>
          <label className="block text-xs text-gray-400 mb-1">Nom du produit</label>
          <input 
            required
            type="text" 
            value={formData.nom_produit}
            onChange={(e) => setFormData({...formData, nom_produit: e.target.value})}
            className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent text-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Prix (FCFA)</label>
            <input 
              required
              type="number" 
              min="0"
              value={formData.prix}
              onChange={(e) => setFormData({...formData, prix: e.target.value})}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Stock disponible</label>
            <input 
              required
              type="number" 
              min="0"
              value={formData.quantite}
              onChange={(e) => setFormData({...formData, quantite: e.target.value})}
              className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1">Image de référence (Pour analyse IA)</label>
          <div className="flex items-center gap-3">
            <input 
              type="file" 
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />
            <button 
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 bg-background border border-border hover:border-gray-500 transition-colors rounded-lg px-4 py-2 text-sm text-foreground"
            >
              <Upload size={16} />
              <span className="truncate max-w-[150px]">{file ? file.name : "Sélectionner une image"}</span>
            </button>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full mt-2 bg-accent hover:bg-accent-hover text-white py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : "Enregistrer au catalogue"}
        </button>
      </div>
    </form>
  );
}
