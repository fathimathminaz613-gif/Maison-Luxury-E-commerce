import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { useReveal } from '../hooks/use-reveal';
import { useCart } from '../context/cart-context';
import { supabase } from '../lib/supabase';

// Local Assets for Fallback/Initial Setup
import pBlouse from '../assets/product-blouse.jpg';
import pDress from '../assets/product-dress.jpg';
import pTrousers from '../assets/product-trousers.jpg';
import pNecklace from '../assets/product-necklace.jpg';
import pEarrings from '../assets/product-earrings.jpg';
import pBag from '../assets/product-bag.jpg';
import pScarf from '../assets/product-scarf.jpg';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  img: string;
  tag: string;
}

const fallbackProducts: Product[] = [
  { id: 1, name: "Silk Crepe Blouse", category: "Clothing", price: 295, img: pBlouse, tag: "New" },
  { id: 2, name: "Linen Midi Dress", category: "Clothing", price: 450, img: pDress, tag: "Best Seller" },
  { id: 3, name: "High-Rise Trousers", category: "Clothing", price: 340, img: pTrousers, tag: "" },
  { id: 4, name: "Gold Pendant Necklace", category: "Jewelry", price: 1200, img: pNecklace, tag: "Limited" },
  { id: 5, name: "Gold Hoop Earrings", category: "Jewelry", price: 550, img: pEarrings, tag: "" },
  { id: 6, name: "Luxury Leather Bag", category: "Accessories", price: 890, img: pBag, tag: "Best Seller" },
  { id: 7, name: "Patterned Silk Scarf", category: "Accessories", price: 185, img: pScarf, tag: "" },
  { id: 8, name: "Classic Cotton Tee", category: "Clothing", price: 95, img: pBlouse, tag: "" },
];

export const FeaturedProducts: React.FC = () => {
  const [filter, setFilter] = useState("All");
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  const categories = ["All", "Clothing", "Jewelry", "Accessories"];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('id', { ascending: true });

        if (error) throw error;

        if (data && data.length > 0) {
          // Strict filter to ensure only fully detailed products are shown
          const validProducts = data.filter(p => 
            p.name && p.name.trim().length > 0 && 
            p.img && p.img.trim().length > 0 && 
            p.price > 0
          );
          
          if (validProducts.length > 0) {
            setProducts(validProducts);
          }
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        // We stay with fallbackProducts which were already set as initial state
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = filter === "All" 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <section className="py-32 px-8 lg:px-20 bg-secondary/40">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-muted-foreground">The essentials</p>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight">Most Loved Pieces</h2>
          </div>
          
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 text-[10px] uppercase tracking-widest border transition-all duration-500 ${
                  filter === cat 
                    ? "bg-primary text-background border-primary" 
                    : "border-primary/10 hover:border-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
          {filteredProducts.map((product, index) => (
            <ProductCard 
              key={`${product.id}-${index}`} 
              product={product} 
              delay={index * 80} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProductCard: React.FC<{ product: Product, delay: number }> = ({ product, delay }) => {
  const revealRef = useReveal();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addItem } = useCart();

  const handleWishlist = () => {
    const newState = !isWishlisted;
    setIsWishlisted(newState);
    if (newState) {
      toast.success(`${product.name} added to wishlist!`);
    } else {
      toast.info(`${product.name} removed from wishlist.`);
    }
  };

  const handleQuickAdd = () => {
    const defaultSize = product.category === "Clothing" ? "S" : "One Size";
    
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      size: defaultSize,
      qty: 1
    });

    toast.success(`${product.name} added to your bag!`, {
      description: `Default size ${defaultSize} selected.`
    });
  };

  return (
    <div 
      ref={revealRef as any}
      className="group space-y-4 reveal"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-white">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.img} 
            alt={product.name} 
            className="w-full h-full object-cover img-zoom"
          />
        </Link>
        
        {product.tag && (
          <span className="absolute top-4 left-4 bg-background px-3 py-1 text-[8px] uppercase tracking-widest font-bold shadow-soft">
            {product.tag}
          </span>
        )}

        <button 
          onClick={handleWishlist}
          className={`absolute top-4 right-4 p-2.5 bg-background rounded-full shadow-soft opacity-0 group-hover:opacity-100 transition-all duration-500 ${isWishlisted ? 'text-rose' : 'text-primary'}`}
        >
          <Heart size={14} fill={isWishlisted ? "currentColor" : "none"} />
        </button>

        {/* Quick Add Bar */}
        <div className="absolute inset-x-0 bottom-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-editorial bg-background/90 backdrop-blur-sm border-t border-primary/5">
          <button 
            onClick={handleQuickAdd}
            className="w-full py-3 bg-primary text-background text-[10px] uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 hover:bg-gold transition-colors duration-500"
          >
            <Plus size={14} /> Quick Add
          </button>
        </div>
      </div>

      <div className="flex justify-between items-start pt-2">
        <Link to={`/product/${product.id}`} className="space-y-1">
          <p className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground">{product.category}</p>
          <h4 className="font-serif text-lg tracking-wide hover:text-gold transition-colors">{product.name}</h4>
        </Link>
        <p className="font-sans text-sm font-medium tracking-tight">₹{product.price}</p>
      </div>
    </div>
  );
};

