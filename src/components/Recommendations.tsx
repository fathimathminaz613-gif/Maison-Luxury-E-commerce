import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { useReveal } from '../hooks/use-reveal';
import { useCart } from '../context/cart-context';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  img: string;
  tag: string;
}

interface RecommendationsProps {
  products: Product[];
  currentProductId: number;
}

export const Recommendations: React.FC<RecommendationsProps> = ({ products, currentProductId }) => {
  const filtered = products.filter(p => p.id !== currentProductId).slice(0, 4);

  if (filtered.length === 0) return null;

  return (
    <section className="py-20 border-t border-primary/5 animate-fade-in">
      <div className="space-y-12">
        <div className="space-y-4">
          <p className="text-[10px] uppercase tracking-[0.4em] font-semibold text-muted-foreground text-center">Complete the look</p>
          <h2 className="text-3xl font-serif text-center tracking-tight">Recommended for You</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {filtered.map((product, index) => (
            <RecommendationCard 
              key={product.id} 
              product={product} 
              delay={index * 100} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const RecommendationCard: React.FC<{ product: Product, delay: number }> = ({ product, delay }) => {
  const revealRef = useReveal();
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const defaultSize = product.category === "Clothing" ? "S" : "One Size";
    
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      size: defaultSize,
      qty: 1
    });

    toast.success(`${product.name} added to bag`, {
      description: `Default size ${defaultSize} selected.`
    });
  };

  return (
    <div 
      ref={revealRef as any}
      className="group space-y-4 reveal"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-white shadow-sm border border-primary/5">
        <Link to={`/product/${product.id}`} onClick={() => window.scrollTo(0, 0)}>
          <img 
            src={product.img} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>
        
        <div className="absolute inset-x-0 bottom-0 p-3 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-background/90 backdrop-blur-sm">
          <button 
            onClick={handleQuickAdd}
            className="w-full py-2 bg-primary text-background text-[9px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-gold transition-colors"
          >
            <Plus size={12} /> Quick Add
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <Link to={`/product/${product.id}`} onClick={() => window.scrollTo(0, 0)}>
          <h4 className="font-serif text-sm tracking-wide hover:text-gold transition-colors line-clamp-1">{product.name}</h4>
        </Link>
        <p className="text-xs font-medium tracking-tight">₹{product.price}</p>
      </div>
    </div>
  );
};
