'use client';

import { Facebook, Instagram, Twitter } from 'lucide-react';
import { useState, useEffect } from 'react';

const Footer = () => {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-secondary text-secondary-foreground py-16 border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-10 max-w-xs mx-auto">
          <p className="font-headline text-3xl font-bold text-primary mb-2 tracking-tighter">shibel</p>
          <div className="w-12 h-1 bg-accent mx-auto mb-4 rounded-full opacity-30" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            Tu destino exclusivo para fragancias artesanales de lujo. Cada aroma cuenta una historia.
          </p>
        </div>
        
        <div className="flex justify-center space-x-8 mb-10">
          <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-accent transition-all transform hover:scale-125 duration-300">
            <Facebook size={26} />
          </a>
          <a href="#" aria-label="Instagram" className="text-muted-foreground hover:text-accent transition-all transform hover:scale-125 duration-300">
            <Instagram size={26} />
          </a>
          <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-accent transition-all transform hover:scale-125 duration-300">
            <Twitter size={26} />
          </a>
        </div>

        <div className="pt-8 border-t border-border/20">
          <p className="text-xs font-medium text-muted-foreground tracking-widest uppercase">
            &copy; {year || '2026'} shibel. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
