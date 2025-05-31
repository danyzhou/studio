
"use client";

import Link from 'next/link';
import { SprayCan, Menu, X, Globe, Check } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useState, useEffect } from 'react';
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

const Navbar = () => {
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/recommendations', label: 'Recommendations' },
    { href: '/contact', label: 'Contact' },
    { href: '/admin/dashboard', label: 'Admin' },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en'); // 'en', 'es', 'zh', 'fr', 'de'

  // Placeholder for language change logic
  // In a real app, this would update a global state/context and potentially redirect or reload content
  const handleLanguageChange = (lang: string) => {
    setCurrentLanguage(lang);
    console.log(`Language changed to: ${lang}`);
    // Here you would typically use a library like next-intl or react-i18next to change the locale
    // For example: router.push(pathname, { locale: lang });
  };

  const languageOptions = [
    { value: 'en', label: 'English (US)' },
    { value: 'es', label: 'Español' },
    { value: 'zh', label: '中文 (简体)' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' },
  ];

  const LanguageSwitcherItems = () => (
    <DropdownMenuRadioGroup value={currentLanguage} onValueChange={handleLanguageChange}>
      <DropdownMenuLabel>选择语言</DropdownMenuLabel>
      <DropdownMenuSeparator />
      {languageOptions.map((lang) => (
        <DropdownMenuRadioItem key={lang.value} value={lang.value}>
          {lang.label}
        </DropdownMenuRadioItem>
      ))}
    </DropdownMenuRadioGroup>
  );

  return (
    <header className="bg-primary shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-2">
            <SprayCan className="h-8 w-8 text-accent" />
            <span className="font-headline text-3xl font-bold text-accent-foreground">Scent Boutique</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-body text-lg text-primary-foreground hover:text-accent transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="text-primary-foreground hover:text-accent px-2">
                  <Globe className="h-5 w-5 mr-1" />
                  {languageOptions.find(l => l.value === currentLanguage)?.label.split(' ')[0] || 'Language'}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <LanguageSwitcherItems />
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <div className="md:hidden flex items-center">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                 <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-accent mr-2">
                  <Globe className="h-5 w-5" />
                  <span className="sr-only">Change language</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <LanguageSwitcherItems />
              </DropdownMenuContent>
            </DropdownMenu>
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary-foreground hover:text-accent">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] bg-primary text-primary-foreground p-6">
                <div className="flex justify-between items-center mb-8">
                    <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                        <SprayCan className="h-7 w-7 text-accent" />
                        <span className="font-headline text-2xl font-bold text-accent-foreground">Scent Boutique</span>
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
                    <SheetClose asChild key={item.label}>
                      <Link
                        href={item.href}
                        className="font-body text-xl hover:text-accent transition-colors duration-300 py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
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
