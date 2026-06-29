import './globals.css';
import Link from 'next/link';
import { LayoutGrid, MessageSquare } from 'lucide-react';

export const metadata = {
  title: 'LiveFlow AI - Tableau de bord',
  description: 'Gestion intelligente e-commerce et messagerie WhatsApp',
  manifest: '/manifest.json',
  themeColor: '#0a0a0a',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0'
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-background text-foreground min-h-screen pb-20 font-sans selection:bg-accent selection:text-white">
        
        {/* Contenu principal de la page */}
        {children}

        {/* Bottom Navigation Fixe (Mobile-first) */}
        <nav className="fixed bottom-0 left-0 w-full bg-background/90 backdrop-blur-md border-t border-border z-50 px-6 py-4 flex justify-around items-center" style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>
          <Link href="/" className="flex flex-col items-center gap-1 text-gray-400 hover:text-foreground transition-colors">
            <LayoutGrid size={24} strokeWidth={1.5} />
            <span className="text-[10px] font-medium uppercase tracking-wider">Catalogue</span>
          </Link>
          <Link href="/messagerie" className="flex flex-col items-center gap-1 text-gray-400 hover:text-foreground transition-colors">
            <MessageSquare size={24} strokeWidth={1.5} />
            <span className="text-[10px] font-medium uppercase tracking-wider">Messagerie</span>
          </Link>
        </nav>

      </body>
    </html>
  );
}
