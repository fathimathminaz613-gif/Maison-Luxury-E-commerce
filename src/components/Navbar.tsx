import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag } from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { useCart } from '../context/cart-context';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "New In", href: "/#hero" },
    { name: "Clothing", href: "/#categories" },
    { name: "Jewelry", href: "/#shop" },
    { name: "Accessories", href: "/#shop" },
    { name: "Sale", href: "/#shop" },
    { name: "Journal", href: "/#newsletter" },
  ];

  const handleIconClick = (name: string) => {
    toast.info(`${name} feature coming soon!`, {
      description: "We are currently perfecting this refined experience."
    });
  };

  return (
    <nav
      className={clsx(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 px-8 flex items-center justify-between",
        isScrolled ? "bg-background/85 backdrop-blur-md shadow-soft py-4" : "bg-transparent"
      )}
    >
      {/* Left Navigation */}
      <div className="hidden lg:flex items-center gap-8 flex-1">
        {navLinks.slice(0, 3).map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-[11px] uppercase tracking-[0.2em] font-medium underline-grow"
          >
            {link.name}
          </a>
        ))}
      </div>

      {/* Center Logo */}
      <div className="flex-1 flex justify-center">
        <Link to="/" className="text-2xl md:text-3xl font-serif tracking-[0.4em] font-medium">
          MAISON
        </Link>
      </div>

      {/* Right Navigation & Icons */}
      <div className="flex items-center gap-8 flex-1 justify-end">
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.slice(3).map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.2em] font-medium underline-grow"
            >
              {link.name}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-5">
          <button onClick={() => handleIconClick("Search")} className="hover:opacity-60 transition-opacity"><Search size={20} strokeWidth={1.5} /></button>
          <Link to="/login" className="hidden sm:block hover:opacity-60 transition-opacity"><User size={20} strokeWidth={1.5} /></Link>
          <button onClick={() => handleIconClick("Wishlist")} className="hidden sm:block hover:opacity-60 transition-opacity"><Heart size={20} strokeWidth={1.5} /></button>
          <Link to="/cart" className="relative hover:opacity-60 transition-opacity">
            <ShoppingBag size={20} strokeWidth={1.5} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-background text-[8px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-bold">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};
