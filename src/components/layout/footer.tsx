import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-6">
          <p className="font-headline text-xl">Scent Boutique</p>
          <p className="text-sm">Your destination for exquisite fragrances.</p>
        </div>
        <div className="flex justify-center space-x-6 mb-6">
          <a href="#" aria-label="Facebook" className="hover:text-accent transition-colors duration-300">
            <Facebook size={24} />
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-accent transition-colors duration-300">
            <Instagram size={24} />
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-accent transition-colors duration-300">
            <Twitter size={24} />
          </a>
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Scent Boutique. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
