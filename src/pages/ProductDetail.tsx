import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, Heart, Share2, ShieldCheck, Truck, RefreshCcw, Loader2 } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { AnnouncementBar } from '../components/AnnouncementBar';
import { Recommendations } from '../components/Recommendations';
import { useCart } from '../context/cart-context';
import { supabase } from '../lib/supabase';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  img: string;
  images: string[];
  tag: string;
  description: string;
}

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeImage, setActiveImage] = useState<string>("");
  const { addItem, totalItems } = useCart();

  useEffect(() => {
    const fetchProductData = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        // 1. Fetch current product
        const { data: productData, error: productError } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single();

        if (productError) throw productError;
        
        if (productData) {
          setProduct(productData);
          setActiveImage(productData.img);
          
          // 2. Fetch recommendations from same category
          const { data: recData, error: recError } = await supabase
            .from('products')
            .select('*')
            .eq('category', productData.category)
            .neq('id', id)
            .limit(5);

          if (!recError && recData) {
            setRecommendations(recData);
          }
        }
      } catch (error: any) {
        console.error('Error fetching product details:', error);
        toast.error("Product not found");
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
    window.scrollTo(0, 0);
  }, [id]);

  const sizes = product?.category === "Clothing" ? ["XS", "S", "M", "L", "XL"] : ["One Size"];

  const handleAddToCart = () => {
    if (!product) return;
    
    const sizeToUse = product.category === "Clothing" ? selectedSize : "One Size";
    
    if (!sizeToUse && product.category === "Clothing") {
      toast.error("Please select a size", {
        description: "Choose your perfect fit to proceed."
      });
      return;
    }

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      size: sizeToUse,
      qty: 1
    });

    toast.success(`${product.name} added to your bag!`, {
      description: `Size: ${sizeToUse}`
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-4">
        <Loader2 className="animate-spin text-gold" size={40} />
        <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground animate-pulse">Retrieving Luxury...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center space-y-8">
        <div className="space-y-4 text-center">
          <h2 className="text-4xl font-serif">Product Not Found</h2>
          <p className="text-muted-foreground font-light">The piece you're looking for might have been archived.</p>
        </div>
        <Link to="/" className="bg-primary text-background px-10 py-4 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-all">
          Explore Collection
        </Link>
      </div>
    );
  }

  const allImages = product.images && product.images.length > 0 
    ? product.images 
    : [product.img];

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
          <Link to="/cart" className="relative hover:text-gold transition-colors">
            <ShoppingBag size={18} strokeWidth={1.5} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-background text-[7px] w-3.5 h-3.5 flex items-center justify-center rounded-full font-bold">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12 md:py-20 space-y-32">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Image Gallery */}
          <div className="space-y-6 animate-fade-in">
            <div className="aspect-[3/4] overflow-hidden bg-white shadow-soft">
              <img src={activeImage} alt={product.name} className="w-full h-full object-cover img-zoom" />
            </div>
            
            {allImages.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {allImages.map((image, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(image)}
                    className={`aspect-square overflow-hidden border-2 transition-all ${activeImage === image ? 'border-gold' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={image} alt={`view ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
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
              {product.description || "Crafted with the finest materials and exceptional attention to detail, this piece embodies the timeless elegance of Maison."}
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
                  const sizeToUse = product.category === "Clothing" ? selectedSize : "One Size";
                  if (!sizeToUse && product.category === "Clothing") {
                    toast.error("Please select a size");
                    return;
                  }
                  const phoneNumber = "918714469891";
                  const message = encodeURIComponent(`Hello Maison, I would like to buy the ${product.name} (Size: ${sizeToUse}) for ₹${product.price}.`);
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

        {/* Recommendations Section */}
        <Recommendations products={recommendations} currentProductId={product.id} />
      </main>
    </div>
  );
};

export default ProductDetail;
