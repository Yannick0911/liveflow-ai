"use client";

import { useState, useRef } from 'react';
import { Plus, X, Loader2, UploadCloud } from 'lucide-react';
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

      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('produits_images')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('produits_images')
          .getPublicUrl(filePath);

        image_url = publicUrlData.publicUrl;
      }

      const prixCentimes = parseInt(formData.prix) * 100;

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

      setIsOpen(false);
      setFormData({ nom_produit: '', prix: '', quantite: '' });
      setFile(null);
      if (onProductAdded) onProductAdded();

    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de l'enregistrement.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="w-full mb-6 bg-accent hover:bg-accent-hover text-white shadow-lg shadow-blue-600/30 transition-all rounded-2xl p-4 flex items-center justify-center gap-3 font-bold text-base active:scale-[0.98]"
      >
        <Plus size={24} strokeWidth={2.5} />
        <span>Ajouter un produit</span>
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 bg-white border border-gray-100 shadow-xl rounded-3xl p-6 relative">
      <button 
        type="button" 
        onClick={() => setIsOpen(false)}
        className="absolute top-5 right-5 text-gray-400 hover:text-gray-800 transition-colors bg-gray-50 rounded-full p-1.5"
      >
        <X size={20} strokeWidth={2.5} />
      </button>
      
      <h2 className="text-xl font-extrabold text-gray-900 mb-6">Nouveau produit</h2>

      {error && <p className="text-red-500 font-medium text-sm mb-4 bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1.5">Nom du produit</label>
          <input 
            required
            type="text" 
            value={formData.nom_produit}
            onChange={(e) => setFormData({...formData, nom_produit: e.target.value})}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all shadow-sm"
            placeholder="Ex: Robe de soirée..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">Prix (FCFA)</label>
            <input 
              required
              type="number" 
              min="0"
              value={formData.prix}
              onChange={(e) => setFormData({...formData, prix: e.target.value})}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all shadow-sm"
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5">Stock initial</label>
            <input 
              required
              type="number" 
              min="0"
              value={formData.quantite}
              onChange={(e) => setFormData({...formData, quantite: e.target.value})}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all shadow-sm"
              placeholder="1"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1.5">Image de référence</label>
          <div className="flex items-center gap-3 w-full">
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
              className="w-full flex items-center justify-center gap-2 bg-gray-50 border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all rounded-xl px-4 py-4 text-sm font-bold text-gray-600"
            >
              <UploadCloud size={20} className="text-blue-500" />
              <span className="truncate">{file ? file.name : "Importer une photo"}</span>
            </button>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full mt-4 bg-accent hover:bg-accent-hover text-white py-3.5 rounded-xl text-sm font-extrabold transition-all shadow-md flex items-center justify-center gap-2 active:scale-[0.98]"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : "Enregistrer au catalogue"}
        </button>
      </div>
    </form>
  );
}
