"use client";

import { useState, useEffect } from 'react';
import { Search, Inbox, Bot, User, Phone } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export default function MessageriePage() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const { data, error } = await supabase
        .from('clients_ecom')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setClients(data || []);
    } catch (error) {
      console.error('Erreur lors du chargement des clients:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleBotStatus = async (clientId, currentStatus) => {
    try {
      // Mise à jour optimiste du frontend
      setClients(clients.map(c => 
        c.id === clientId ? { ...c, bot_actif: !currentStatus } : c
      ));

      // Mise à jour Supabase
      const { error } = await supabase
        .from('clients_ecom')
        .update({ bot_actif: !currentStatus })
        .eq('id', clientId);

      if (error) throw error;
    } catch (error) {
      console.error('Erreur lors de la mise à jour du statut:', error);
      // Revert en cas d'erreur
      fetchClients();
    }
  };

  const filteredClients = clients.filter(c => 
    (c.nom?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
    (c.telephone || '').includes(searchQuery)
  );

  return (
    <main className="p-6 max-w-md mx-auto h-full flex flex-col min-h-[80vh]">
      <header className="mb-6 pt-4">
        <h1 className="text-2xl font-serif font-medium tracking-tight">Messagerie</h1>
        <p className="text-sm text-gray-400 mt-1">Gérez le relais humain de LiveFlow</p>
      </header>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher une discussion..." 
          className="w-full bg-surface border border-border rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-white placeholder-gray-500"
        />
      </div>

      <div className="flex-1 flex flex-col gap-3 pb-10">
        {loading ? (
          <div className="text-center text-sm text-gray-500 mt-10">Chargement des conversations...</div>
        ) : filteredClients.length > 0 ? (
          filteredClients.map((client) => (
            <article key={client.id} className="border border-border bg-surface rounded-xl p-4 flex items-center justify-between hover:bg-surfaceHover transition-colors">
              <div className="flex flex-col">
                <h2 className="text-sm font-medium text-foreground">{client.nom || "Client Anonyme"}</h2>
                <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-400">
                  <Phone size={12} />
                  <span>{client.telephone}</span>
                </div>
              </div>
              <button 
                onClick={() => toggleBotStatus(client.id, client.bot_actif)}
                className={`p-2.5 rounded-full transition-all flex items-center justify-center ${
                  client.bot_actif 
                    ? 'bg-accent/10 text-accent hover:bg-accent/20 border border-accent/20' 
                    : 'bg-border text-foreground hover:bg-gray-700 border border-gray-600'
                }`}
                aria-label="Basculer IA / Humain"
              >
                {client.bot_actif ? <Bot size={18} strokeWidth={1.5} /> : <User size={18} strokeWidth={1.5} />}
              </button>
            </article>
          ))
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center pt-10">
            <div className="w-16 h-16 rounded-full bg-surface flex items-center justify-center mb-4">
              <Inbox size={28} className="text-gray-400" strokeWidth={1.5} />
            </div>
            <h2 className="text-base font-medium">Boîte de réception vide</h2>
            <p className="text-sm text-gray-400 mt-2 text-center max-w-[200px] leading-relaxed">
              Aucune requête correspondante.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
