import './globals.css';
import Link from 'next/link';
import { LayoutGrid, MessageSquare } from 'lucide-react';

export const metadata = {
  title: 'LiveFlow AI - Tableau de bord',
  description: 'Gestion intelligente e-commerce et messagerie WhatsApp',
  manifest: '/manifest.json',
};

export const viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-background text-foreground min-h-screen pb-24 font-sans selection:bg-accent selection:text-white">
        
        {children}

        {/* Bottom Navigation Fixe (Mobile-first, Light Mode) */}
        <nav className="fixed bottom-4 left-4 right-4 bg-white shadow-xl rounded-2xl border border-gray-100 z-50 px-6 py-3 flex justify-around items-center" style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}>
          <Link href="/" className="flex flex-col items-center gap-1 text-gray-400 hover:text-accent focus:text-accent transition-colors">
            <LayoutGrid size={24} strokeWidth={2.5} className="text-inherit mb-0.5" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-inherit">Catalogue</span>
          </Link>
          <Link href="/messagerie" className="flex flex-col items-center gap-1 text-gray-400 hover:text-accent focus:text-accent transition-colors">
            <MessageSquare size={24} strokeWidth={2.5} className="text-inherit mb-0.5" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-inherit">Messagerie</span>
          </Link>
        </nav>

      </body>
    </html>
  );
}
