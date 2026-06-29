import { Search, Inbox } from 'lucide-react';

export default function MessageriePage() {
  return (
    <main className="p-6 max-w-md mx-auto h-full flex flex-col min-h-[80vh]">
      {/* En-tête de la messagerie */}
      <header className="mb-6 pt-4">
        <h1 className="text-2xl font-serif font-medium tracking-tight">Messagerie</h1>
        <p className="text-sm text-gray-400 mt-1">Conversations LiveFlow AI</p>
      </header>

      {/* Barre de recherche luxueuse */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
        <input 
          type="text" 
          placeholder="Rechercher une discussion..." 
          className="w-full bg-surface border border-border rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white placeholder-gray-500"
        />
      </div>

      {/* État vide de la boîte de réception */}
      <div className="flex-1 flex flex-col items-center justify-center pt-10">
        <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center mb-4">
          <Inbox size={28} className="text-gray-400" strokeWidth={1.5} />
        </div>
        <h2 className="text-base font-medium">Boîte de réception vide</h2>
        <p className="text-sm text-gray-400 mt-2 text-center max-w-[200px] leading-relaxed">
          Les nouvelles requêtes WhatsApp apparaîtront ici.
        </p>
      </div>
    </main>
  );
}
