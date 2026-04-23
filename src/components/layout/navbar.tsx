"use client";

import Link from 'next/link';
import { SprayCan, Menu, X, Globe, ShoppingCart, Search } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useState } from 'react';
import { useCart } from '@/context/cart-context';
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

const brandTitleLabels = {
  en: 'shibel',
  es: 'shibel',
  zh: 'shibel',
  fr: 'shibel',
  de: 'shibel',
};

const languageSwitcherLabels = {
  en: 'Language',
  es: 'Idioma',
  zh: '语言',
  fr: 'Langue',
  de: 'Sprache',
};

type SupportedLanguages = 'en' | 'es' | 'zh' | 'fr' | 'de';

const Navbar = () => {
  const navItems: NavItem[] = [
    { href: '/', labelKey: 'home' },
    { href: '/products', labelKey: 'products' },
    { href: '/recommendations', labelKey: 'recommendations' },
    { href: '/contact', labelKey: 'contact' },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguages>('en');
  const { totalItems } = useCart();
  const router = useRouter();

  const handleLanguageChange = (lang: string) => {
    if (['en', 'es', 'zh', 'fr', 'de'].includes(lang)) {
      setCurrentLanguage(lang as SupportedLanguages);
    }
  };

  const languageOptions: { value: SupportedLanguages; label: string }[] = [
    { value: 'en', label: 'English (US)' },
    { value: 'es', label: 'Español' },
    { value: 'zh', label: '中文 (简体)' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' },
  ];

  const LanguageSwitcherItems = () => (
    <DropdownMenuRadioGroup value={currentLanguage} onValueChange={handleLanguageChange}>
      <DropdownMenuLabel>{languageSwitcherLabels[currentLanguage]}</DropdownMenuLabel>
      <DropdownMenuSeparator />
      {languageOptions.map((lang) => (
        <DropdownMenuRadioItem key={lang.value} value={lang.value}>
          {lang.label}
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
  );

  const getLabel = (labelKey: keyof typeof navLabels) => {
    return navLabels[labelKey]?.[currentLanguage] || navLabels[labelKey]?.['en'] || labelKey.toString();
  };
  
  const getBrandTitle = () => {
    return brandTitleLabels[currentLanguage] || brandTitleLabels['en'];
  }

  return (
    <header className="bg-primary shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-2">
            <SprayCan className="h-8 w-8 text-accent" />
            <span className="font-headline text-3xl font-bold text-accent-foreground">
              {getBrandTitle()}
            </span>
          </Link>
          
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
                    {languageOptions.find(l => l.value === currentLanguage)?.label.split(' ')[0] || languageSwitcherLabels[currentLanguage]}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <LanguageSwitcherItems />
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </nav>

          <div className="md:hidden flex items-center">
            <Link href="/cart" className="relative mr-4 p-2">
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
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] bg-primary text-primary-foreground p-6">
                {/* ... existing mobile sheet content ... */}
                <div className="flex justify-between items-center mb-8">
                    <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                        <SprayCan className="h-7 w-7 text-accent" />
                        <span className="font-headline text-2xl font-bold text-accent-foreground">
                           {getBrandTitle()}
                        </span>
                    </Link>
                    <SheetClose asChild>
                         <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-accent">
                            <X className="h-6 w-6" />
                            <span className="sr-only">Close menu</span>
                        </Button>
                    </SheetClose>
                </div>
                <nav className="flex flex-col space-y-4">
                  {navItems.map((item) => (
                    <SheetClose asChild key={item.labelKey}>
                      <Link
                        href={item.href}
                        className="font-body text-xl hover:text-accent transition-colors duration-300 py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {getLabel(item.labelKey)}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
