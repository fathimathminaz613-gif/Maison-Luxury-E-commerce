import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Heart, Share2, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { AnnouncementBar } from '../components/AnnouncementBar';
import pBlouse from '../assets/product-blouse.jpg';
import pDress from '../assets/product-dress.jpg';
import pTrousers from '../assets/product-trousers.jpg';
import pNecklace from '../assets/product-necklace.jpg';
import pEarrings from '../assets/product-earrings.jpg';
import pBag from '../assets/product-bag.jpg';
import pScarf from '../assets/product-scarf.jpg';

const products = [
  { id: 1, name: "Silk Crepe Blouse", category: "Clothing", price: 295, img: pBlouse, tag: "New", description: "This fluid silk blouse features a refined silhouette with a subtle sheen. Perfect for layering or as a standalone statement piece." },
  { id: 2, name: "Linen Midi Dress", category: "Clothing", price: 450, img: pDress, tag: "Best Seller", description: "Crafted from ethically sourced linen, this midi dress offers effortless elegance for warm summer afternoons." },
  { id: 3, name: "High-Rise Trousers", category: "Clothing", price: 340, img: pTrousers, tag: "", description: "Tailored to perfection, these high-rise trousers define the waist and provide a sophisticated drape." },
  { id: 4, name: "Gold Pendant Necklace", category: "Jewelry", price: 1200, img: pNecklace, tag: "Limited", description: "A timeless 18k gold pendant suspended from a delicate chain. A piece designed to be cherished for generations." },
  { id: 5, name: "Gold Hoop Earrings", category: "Jewelry", price: 550, img: pEarrings, tag: "", description: "Minimalist hoops with a premium finish. The ultimate accessory for a refined daily look." },
  { id: 6, name: "Luxury Leather Bag", category: "Accessories", price: 890, img: pBag, tag: "Best Seller", description: "Supple leather meets artisanal craftsmanship. This handbag is as functional as it is beautiful." },
  { id: 7, name: "Patterned Silk Scarf", category: "Accessories", price: 185, img: pScarf, tag: "", description: "An intricate pattern rendered in the finest silk. Elevate any ensemble with this versatile essential." },
  { id: 8, name: "Classic Cotton Tee", category: "Clothing", price: 95, img: pBlouse, tag: "", description: "The perfect foundation piece. Premium cotton with a modern, tailored fit." },
];

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === Number(id)) || products[0];
  const [selectedSize, setSelectedSize] = useState("");
  const [isWishlisted, setIsWishlisted] = useState(false);

  const sizes = product.category === "Clothing" ? ["XS", "S", "M", "L", "XL"] : ["One Size"];

  const handleAddToCart = () => {
    if (!selectedSize && product.category === "Clothing") {
      toast.error("Please select a size", {
        description: "Choose your perfect fit to proceed."
      });
      return;
    }
    toast.success(`${product.name} added to your bag!`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-center" richColors />
      <AnnouncementBar />
      
      {/* Header Navigation */}
      <nav className="p-8 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-50">
        <Link to="/" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold hover:text-gold transition-colors group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back
        </Link>
        <span className="text-2xl font-serif tracking-[0.4em]">MAISON</span>
        <div className="flex gap-6">
          <Share2 size={18} strokeWidth={1.5} className="cursor-pointer hover:text-gold transition-colors" />
          <Link to="/cart" className="relative">
            <ShoppingBag size={18} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 bg-primary text-background text-[7px] w-3 h-3 flex items-center justify-center rounded-full">2</span>
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Image Gallery */}
          <div className="space-y-6 animate-fade-in">
            <div className="aspect-[3/4] overflow-hidden bg-white shadow-soft">
              <img src={product.img} alt={product.name} className="w-full h-full object-cover img-zoom" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-secondary/30 overflow-hidden">
                <img src={product.img} alt="detail 1" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
              </div>
              <div className="aspect-square bg-secondary/30 overflow-hidden">
                <img src={product.img} alt="detail 2" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-12 sticky top-32 animate-slide-up">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-semibold">{product.category}</p>
                {product.tag && (
                  <span className="text-[8px] uppercase tracking-widest font-bold border border-gold px-2 py-0.5 text-gold">
                    {product.tag}
                  </span>
                )}
              </div>
              <h1 className="text-5xl md:text-6xl font-light tracking-tight">{product.name}</h1>
              <p className="text-2xl tracking-tighter">₹{product.price}</p>
            </div>

            <p className="text-muted-foreground font-light leading-relaxed text-lg max-w-lg">
              {product.description}
            </p>

            {/* Size Selection */}
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase tracking-[0.3em] font-bold">Select Size</label>
                <button className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground underline decoration-primary/20 underline-offset-4">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[60px] h-[60px] flex items-center justify-center text-xs tracking-widest border transition-all duration-500 ${
                      selectedSize === size 
                        ? "bg-primary text-background border-primary" 
                        : "border-primary/10 hover:border-primary"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-4 pt-8">
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 bg-primary text-background py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-all duration-500 shadow-elegant"
                >
                  Add to Bag
                </button>
                <button 
                  onClick={() => {
                    setIsWishlisted(!isWishlisted);
                    toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
                  }}
                  className={`p-5 border border-primary/10 flex items-center justify-center hover:bg-secondary transition-all ${isWishlisted ? 'text-rose' : 'text-primary'}`}
                >
                  <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} strokeWidth={1.5} />
                </button>
              </div>
              <button 
                onClick={() => {
                  if (!selectedSize && product.category === "Clothing") {
                    toast.error("Please select a size");
                    return;
                  }
                  const phoneNumber = "918714469891";
                  const message = encodeURIComponent(`Hello Maison, I would like to buy the ${product.name} (Size: ${selectedSize || 'One Size'}) for ₹${product.price}.`);
                  window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
                }}
                className="w-full border border-primary text-primary py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-primary hover:text-background transition-all duration-500 flex items-center justify-center gap-3"
              >
                Buy Now via WhatsApp
              </button>
            </div>

            {/* Features/Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-primary/5">
              <div className="flex items-start gap-4">
                <Truck size={20} strokeWidth={1} />
                <div className="space-y-1">
                  <p className="text-[9px] uppercase tracking-widest font-bold">Shipping</p>
                  <p className="text-[9px] text-muted-foreground uppercase tracking-widest leading-tight">Worldwide delivery within 3-5 days.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <RefreshCcw size={20} strokeWidth={1} />
                <div className="space-y-1">
                  <p className="text-[9px] uppercase tracking-widest font-bold">Returns</p>
                  <p className="text-[9px] text-muted-foreground uppercase tracking-widest leading-tight">Free returns within 30 days of purchase.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <ShieldCheck size={20} strokeWidth={1} />
                <div className="space-y-1">
                  <p className="text-[9px] uppercase tracking-widest font-bold">Guarantee</p>
                  <p className="text-[9px] text-muted-foreground uppercase tracking-widest leading-tight">Ethically sourced and crafted excellence.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
