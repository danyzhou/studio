import Link from 'next/link';
import { SprayCan } from 'lucide-react';

const Navbar = () => {
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/recommendations', label: 'Recommendations' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="bg-primary shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-2">
            <SprayCan className="h-8 w-8 text-accent" />
            <span className="font-headline text-3xl font-bold text-accent-foreground">Scent Boutique</span>
          </Link>
          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-body text-lg text-primary-foreground hover:text-accent transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {/* Mobile menu button can be added here */}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
