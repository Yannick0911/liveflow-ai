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
      setClients(clients.map(c => 
        c.id === clientId ? { ...c, bot_actif: !currentStatus } : c
      ));

      const { error } = await supabase
        .from('clients_ecom')
        .update({ bot_actif: !currentStatus })
        .eq('id', clientId);

      if (error) throw error;
    } catch (error) {
      console.error('Erreur lors de la mise à jour du statut:', error);
      fetchClients();
    }
  };

  const filteredClients = clients.filter(c => 
    (c.nom?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
    (c.telephone || '').includes(searchQuery)
  );

  return (
    <main className="p-4 max-w-md mx-auto h-full flex flex-col min-h-[80vh]">
      <header className="mb-6 pt-6 flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Messagerie</h1>
        <p className="text-sm font-medium text-gray-500">Gérez le relais humain de LiveFlow</p>
      </header>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher un client..." 
          className="w-full bg-white border border-gray-200 rounded-2xl pl-12 pr-4 py-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-all text-gray-900 placeholder-gray-400 shadow-sm"
        />
      </div>

      <div className="flex-1 flex flex-col gap-3 pb-28">
        {loading ? (
          <div className="text-center text-sm font-medium text-gray-500 mt-10">Chargement des conversations...</div>
        ) : filteredClients.length > 0 ? (
          filteredClients.map((client) => (
            <article key={client.id} className="bg-white border border-gray-100 shadow-sm rounded-2xl p-4 flex items-center justify-between hover:shadow-md transition-all">
              <div className="flex flex-col">
                <h2 className="text-base font-bold text-gray-900">{client.nom || "Client Anonyme"}</h2>
                <div className="flex items-center gap-1.5 mt-1 text-sm font-medium text-gray-500">
                  <Phone size={14} />
                  <span>{client.telephone}</span>
                </div>
              </div>
              <button 
                onClick={() => toggleBotStatus(client.id, client.bot_actif)}
                className={`p-3 rounded-xl transition-all flex items-center justify-center ${
                  client.bot_actif 
                    ? 'bg-blue-50 text-blue-600 border border-blue-100 hover:bg-blue-100' 
                    : 'bg-gray-100 text-gray-500 border border-gray-200 hover:bg-gray-200'
                }`}
                aria-label="Basculer IA / Humain"
              >
                {client.bot_actif ? <Bot size={22} strokeWidth={2} /> : <User size={22} strokeWidth={2} />}
              </button>
            </article>
          ))
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center pt-10">
            <div className="w-20 h-20 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center mb-4">
              <Inbox size={32} className="text-gray-400" strokeWidth={1.5} />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Boîte vide</h2>
            <p className="text-sm font-medium text-gray-500 mt-1 text-center max-w-[200px] leading-relaxed">
              Aucune requête correspondante.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
