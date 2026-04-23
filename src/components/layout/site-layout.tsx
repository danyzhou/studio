
import type { ReactNode } from 'react';
import Navbar from './navbar';
import Footer from './footer';
import WhatsappButton from './whatsapp-button';

interface SiteLayoutProps {
  children: ReactNode;
}

const SiteLayout = ({ children }: SiteLayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <Footer />
      {/* 全站客服图标 */}
      <WhatsappButton />
    </div>
  );
};

export default SiteLayout;
