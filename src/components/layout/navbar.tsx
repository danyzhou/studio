
"use client";

import Link from 'next/link';
import { SprayCan, Menu, X, Globe, ShoppingCart, Search } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useState } from 'react';
import { useCart } from '@/context/cart-context';
import { useLanguage, type Language } from '@/context/language-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel
} from "@/components/ui/dropdown-menu";
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';

interface NavItem {
  href: string;
  labelKey: keyof typeof navLabels;
}

const navLabels = {
  home: { en: 'Home', es: 'Inicio', zh: '首页', fr: 'Accueil', de: 'Startseite' },
  products: { en: 'Products', es: 'Productos', zh: '产品', fr: 'Produits', de: 'Produkte' },
  recommendations: { en: 'Recommendations', es: 'Recomendaciones', zh: '推荐', fr: 'Recommandations', de: 'Empfehlungen' },
  contact: { en: 'Contact', es: 'Contacto', zh: '联系我们', fr: 'Contact', de: 'Kontakt' },
};

const languageSwitcherLabels = {
  en: 'Language',
  es: 'Idioma',
  zh: '语言',
  fr: 'Langue',
  de: 'Sprache',
};

const Navbar = () => {
  const navItems: NavItem[] = [
    { href: '/', labelKey: 'home' },
    { href: '/products', labelKey: 'products' },
    { href: '/recommendations', labelKey: 'recommendations' },
    { href: '/contact', labelKey: 'contact' },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const { totalItems } = useCart();
  const router = useRouter();

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang as Language);
  };

  const languageOptions: { value: Language; label: string }[] = [
    { value: 'en', label: 'English (US)' },
    { value: 'es', label: 'Español' },
    { value: 'zh', label: '中文 (简体)' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' },
  ];

  const getLabel = (labelKey: keyof typeof navLabels) => {
    return navLabels[labelKey]?.[language] || navLabels[labelKey]?.['en'] || labelKey.toString();
  };

  return (
    <header className="bg-primary shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-2 shrink-0">
            <SprayCan className="h-8 w-8 text-accent" />
            <span className="font-headline text-3xl font-bold text-accent-foreground">
              shibel
            </span>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.labelKey}
                href={item.href}
                className="font-body text-lg text-primary-foreground hover:text-accent transition-colors duration-300"
              >
                {getLabel(item.labelKey)}
              </Link>
            ))}
            
            <div className="flex items-center space-x-2 ml-4">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-accent" onClick={() => router.push('/products')}>
                <Search className="h-5 w-5" />
              </Button>
              
              <Link href="/cart" className="relative group p-2">
                <ShoppingCart className="h-6 w-6 text-primary-foreground group-hover:text-accent transition-colors" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 px-1.5 py-0.5 min-w-[1.25rem] h-5 flex items-center justify-center bg-accent text-accent-foreground text-[10px]">
                    {totalItems}
                  </Badge>
                )}
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="text-primary-foreground hover:text-accent px-2">
                    <Globe className="h-5 w-5 mr-1" />
                    {languageOptions.find(l => l.value === language)?.label.split(' ')[0] || languageSwitcherLabels[language]}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuRadioGroup value={language} onValueChange={handleLanguageChange}>
                    <DropdownMenuLabel>{languageSwitcherLabels[language]}</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {languageOptions.map((lang) => (
                      <DropdownMenuRadioItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </nav>

          {/* Mobile Nav Trigger & Actions */}
          <div className="md:hidden flex items-center space-x-1">
            <Button variant="ghost" size="icon" className="text-primary-foreground" onClick={() => router.push('/products')}>
                <Search className="h-5 w-5" />
            </Button>
            <Link href="/cart" className="relative p-2">
                <ShoppingCart className="h-6 w-6 text-primary-foreground" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-1 -right-1 px-1.5 py-0.5 min-w-[1.25rem] h-5 flex items-center justify-center bg-accent text-accent-foreground text-[10px]">
                    {totalItems}
                  </Badge>
                )}
            </Link>
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-accent">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-primary text-primary-foreground p-0 border-none">
                <SheetHeader className="p-6 text-left border-b border-white/10">
                    <div className="flex justify-between items-center">
                        <SheetTitle className="text-accent-foreground font-headline text-2xl">Menu</SheetTitle>
                        <SheetClose className="text-primary-foreground hover:text-accent">
                            <X className="h-6 w-6" />
                        </SheetClose>
                    </div>
                </SheetHeader>
                <div className="flex flex-col h-full">
                    <nav className="flex flex-col p-6 space-y-4">
                      {navItems.map((item) => (
                        <Link
                          key={item.labelKey}
                          href={item.href}
                          className="font-body text-xl hover:text-accent transition-colors duration-300 py-2 border-b border-white/5"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {getLabel(item.labelKey)}
                        </Link>
                      ))}
                    </nav>
                    <div className="mt-auto p-6 bg-black/10">
                        <p className="text-xs uppercase tracking-widest text-primary-foreground/50 mb-4">{languageSwitcherLabels[language]}</p>
                        <div className="grid grid-cols-2 gap-2">
                            {languageOptions.map((lang) => (
                                <Button 
                                    key={lang.value} 
                                    variant={language === lang.value ? "secondary" : "ghost"}
                                    className="justify-start h-9 text-xs"
                                    onClick={() => handleLanguageChange(lang.value)}
                                >
                                    {lang.label.split(' ')[0]}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
