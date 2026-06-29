import { ShoppingBag, Plus } from 'lucide-react';

export default function CataloguePage() {
  return (
    <main className="p-6 max-w-md mx-auto">
      {/* En-tête du catalogue */}
      <header className="mb-8 pt-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-serif font-medium tracking-tight">Catalogue</h1>
          <p className="text-sm text-gray-400 mt-1">Gestion de vos stocks</p>
        </div>
        <button className="bg-accent hover:bg-accent-hover text-white p-3 rounded-full transition-transform active:scale-95 shadow-lg shadow-accent/20">
          <Plus size={20} strokeWidth={2} />
        </button>
      </header>

      {/* Grille de produits (État vide) */}
      <section className="grid grid-cols-2 gap-4">
        {/* Skeleton / Composant vide avec bordure fine */}
        <div className="border border-border bg-surface rounded-xl p-4 flex flex-col items-center justify-center text-center aspect-square opacity-60 border-dashed">
          <ShoppingBag size={32} strokeWidth={1} className="text-gray-500 mb-3" />
          <span className="text-xs text-gray-400">Aucun produit<br />pour l'instant</span>
        </div>
      </section>
    </main>
  );
}
