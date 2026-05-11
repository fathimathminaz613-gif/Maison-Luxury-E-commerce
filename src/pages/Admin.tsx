import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Package, TrendingUp, Lock, Edit, Trash2, LayoutGrid, ShoppingBag, Eye, EyeOff, Upload } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { supabase } from '../lib/supabase';

interface Order {
  id: string;
  order_id: string;
  created_at: string;
  items: any[];
  total: number;
  status: string;
  customer_details: any;
}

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

const Admin: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'orders' | 'inventory' | 'analytics'>('orders');
  
  // Data States
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Product Form States
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({
    name: '',
    category: 'Clothing',
    price: 0,
    img: '',
    images: [],
    tag: '',
    description: ''
  });

  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    activeCustomers: 0,
    aov: 0,
    categorySales: {} as Record<string, number>
  });

  const isDbConfigured = !import.meta.env.VITE_SUPABASE_URL?.includes('your-project-id');

  useEffect(() => {
    const session = localStorage.getItem('maison_admin_session');
    if (session === 'true') {
      setIsAuthenticated(true);
      if (isDbConfigured) {
        fetchAllData();
      } else {
        setLoading(false);
        toast.error("Database Not Configured", {
          description: "Please set your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Vercel settings."
        });
      }
    }
  }, [isDbConfigured]);

  const fetchAllData = async () => {
    setLoading(true);
    await Promise.all([fetchOrders(), fetchProducts()]);
    setLoading(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'maison2026') {
      setIsAuthenticated(true);
      localStorage.setItem('maison_admin_session', 'true');
      toast.success('Access Granted', { description: 'Welcome to the Maison Admin Dashboard' });
      if (isDbConfigured) {
        fetchAllData();
      }
    } else {
      toast.error('Access Denied', { description: 'Incorrect administrator password' });
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('maison_admin_session');
    toast.info('Logged out safely');
  };

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      if (data) {
        setOrders(data);
        calculateStats(data);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const calculateStats = (data: Order[]) => {
    const totalRev = data.reduce((acc, order) => acc + order.total, 0);
    const catSales: Record<string, number> = {};
    
    data.forEach(order => {
      order.items.forEach((item: any) => {
        const cat = item.category || 'Uncategorized';
        catSales[cat] = (catSales[cat] || 0) + (item.price * item.qty);
      });
    });

    setStats({
      totalRevenue: totalRev,
      totalOrders: data.length,
      activeCustomers: new Set(data.map(o => o.customer_details?.name)).size,
      aov: data.length > 0 ? Math.round(totalRev / data.length) : 0,
      categorySales: catSales
    });
  };

  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId);

      if (error) throw error;
      toast.success(`Order status updated to ${newStatus}`);
      fetchOrders();
    } catch (error: any) {
      toast.error("Update failed", { description: error.message });
    }
  };

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('id', { ascending: true });

      if (error) throw error;
      if (data) setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isDbConfigured) {
      toast.error("Configuration Missing", { description: "You must add your Supabase keys to Vercel settings." });
      return;
    }

    try {
      if (!currentProduct.name || currentProduct.name.trim().length < 3) {
        toast.error("Invalid Name", { description: "Product name must be at least 3 characters long." });
        return;
      }

      if (!currentProduct.price || currentProduct.price <= 0) {
        toast.error("Invalid Price", { description: "Please enter a valid price greater than zero." });
        return;
      }

      setLoading(true);
      if (isEditing && currentProduct.id) {
        const { id, ...updateData } = currentProduct;
        const { error } = await supabase
          .from('products')
          .update(updateData)
          .eq('id', id);
        if (error) throw error;
        toast.success("Product Updated");
      } else {
        const { id, ...newData } = currentProduct;
        const { error } = await supabase
          .from('products')
          .insert([newData]);
        if (error) throw error;
        toast.success("Product Added");
      }
      setIsEditing(false);
      setCurrentProduct({ name: '', category: 'Clothing', price: 0, img: '', images: [], tag: '', description: '' });
      await fetchProducts();
    } catch (error: any) {
      toast.error("Operation Failed", { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    try {
      setLoading(true);
      const newImages: string[] = [...(currentProduct.images || [])];
      
      for (const file of Array.from(files)) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `product-images/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('products')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('products')
          .getPublicUrl(filePath);
          
        newImages.push(publicUrl);
      }

      setCurrentProduct({ 
        ...currentProduct, 
        images: newImages,
        img: newImages[0] 
      });
      toast.success(`${files.length} image(s) uploaded successfully`);
    } catch (error: any) {
      toast.error("Upload failed", { description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...(currentProduct.images || [])];
    newImages.splice(index, 1);
    setCurrentProduct({
      ...currentProduct,
      images: newImages,
      img: newImages[0] || ''
    });
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
      toast.success("Product Deleted");
      fetchProducts();
    } catch (error: any) {
      toast.error("Delete Failed", { description: error.message });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-secondary/30 flex items-center justify-center p-8">
        <Toaster position="top-center" richColors />
        <div className="w-full max-w-md bg-background p-12 shadow-elegant border border-primary/5 space-y-10 animate-scale-in">
          <div className="text-center space-y-4">
            <div className="inline-flex p-4 bg-primary/5 text-primary rounded-full mb-4">
              <Lock size={24} />
            </div>
            <h1 className="text-3xl font-serif tracking-widest">ADMIN SECURE</h1>
            <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Authorization Required</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.3em] font-bold text-foreground/70">Master Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent border-b border-primary/20 py-3 text-sm tracking-widest focus:outline-none focus:border-gold transition-colors pr-10"
                  placeholder="••••••••"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
            <button type="submit" className="w-full bg-primary text-background py-5 text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-gold transition-all duration-500 shadow-soft">
              Enter Dashboard
            </button>
          </form>
          
          <Link to="/" className="block text-center text-[9px] uppercase tracking-[0.2em] text-muted-foreground hover:text-gold transition-colors">
            Return to Live Site
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary/30 pb-20">
      <Toaster position="top-center" richColors />
      
      {/* Header */}
      <nav className="p-8 bg-background border-b border-primary/5 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] font-bold hover:text-gold transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Live Site
          </Link>
          <h1 className="text-xl font-serif tracking-[0.2em] hidden md:block">MAISON ADMIN</h1>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="flex gap-4 p-1 bg-secondary rounded-lg">
            <button 
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-all rounded-md ${activeTab === 'orders' ? 'bg-background shadow-soft' : 'text-muted-foreground'}`}
            >
              <ShoppingBag size={14} /> Orders
            </button>
            <button 
              onClick={() => setActiveTab('inventory')}
              className={`flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-all rounded-md ${activeTab === 'inventory' ? 'bg-background shadow-soft' : 'text-muted-foreground'}`}
            >
              <LayoutGrid size={14} /> Inventory
            </button>
            <button 
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-widest font-bold transition-all rounded-md ${activeTab === 'analytics' ? 'bg-background shadow-soft' : 'text-muted-foreground'}`}
            >
              <TrendingUp size={14} /> Analytics
            </button>
          </div>
          <button onClick={handleLogout} className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground hover:text-rose transition-colors">Logout</button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12 space-y-12">
        {activeTab === 'analytics' ? (
          <div className="space-y-12 animate-slide-up">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="bg-background p-8 shadow-soft border border-primary/5 space-y-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold">Revenue</p>
                <h3 className="text-3xl font-serif">₹{stats.totalRevenue.toLocaleString()}</h3>
                <div className="h-1 w-full bg-secondary overflow-hidden">
                  <div className="h-full bg-gold" style={{ width: '70%' }}></div>
                </div>
              </div>
              <div className="bg-background p-8 shadow-soft border border-primary/5 space-y-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold">Orders</p>
                <h3 className="text-3xl font-serif">{stats.totalOrders}</h3>
                <p className="text-[9px] text-emerald-600 font-bold uppercase tracking-widest">+12% from last month</p>
              </div>
              <div className="bg-background p-8 shadow-soft border border-primary/5 space-y-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold">Avg. Order Value</p>
                <h3 className="text-3xl font-serif">₹{stats.aov.toLocaleString()}</h3>
                <p className="text-[9px] text-muted-foreground uppercase tracking-widest">Global benchmark: ₹450</p>
              </div>
              <div className="bg-background p-8 shadow-soft border border-primary/5 space-y-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-bold">Conversion</p>
                <h3 className="text-3xl font-serif">3.4%</h3>
                <div className="h-1 w-full bg-secondary overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: '45%' }}></div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-background p-10 shadow-elegant border border-primary/5 space-y-8">
                <h3 className="text-xl font-serif tracking-wide">Revenue by Category</h3>
                <div className="space-y-6">
                  {Object.entries(stats.categorySales).map(([cat, val], idx) => {
                    const percentage = Math.round((val / (stats.totalRevenue || 1)) * 100);
                    return (
                      <div key={cat} className="space-y-2">
                        <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold">
                          <span>{cat}</span>
                          <span className="text-muted-foreground">₹{val.toLocaleString()} ({percentage}%)</span>
                        </div>
                        <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                          <div 
                            className="h-full transition-all duration-1000" 
                            style={{ 
                              width: `${percentage}%`,
                              backgroundColor: idx === 0 ? '#D4AF37' : idx === 1 ? '#1A1A1A' : '#E5D3C5' 
                            }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-background p-10 shadow-elegant border border-primary/5 flex flex-col justify-center items-center space-y-6 text-center">
                <div className="w-32 h-32 rounded-full border-[10px] border-secondary border-t-gold animate-spin-slow"></div>
                <div className="space-y-2">
                  <h3 className="text-xl font-serif tracking-wide">Sales Velocity</h3>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground leading-relaxed max-w-xs">
                    Your platform is processing an average of <span className="text-primary font-bold">{(stats.totalOrders / 7).toFixed(1)} orders per day</span> this week.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === 'orders' ? (
          <div className="bg-background shadow-elegant border border-primary/5 overflow-hidden animate-slide-up">
            <div className="p-8 border-b border-primary/5 flex justify-between items-center">
              <h2 className="text-xl font-serif tracking-wide">Customer Orders</h2>
              <button onClick={fetchOrders} className="text-[10px] uppercase tracking-widest font-bold hover:text-gold">Refresh</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-secondary/50 text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground border-b border-primary/5">
                    <th className="px-8 py-5">Order ID</th>
                    <th className="px-8 py-5">Customer</th>
                    <th className="px-8 py-5">Shipping Address</th>
                    <th className="px-8 py-5">Items</th>
                    <th className="px-8 py-5">Payment</th>
                    <th className="px-8 py-5">Total</th>
                    <th className="px-8 py-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/5">
                  {loading ? (
                    <tr><td colSpan={7} className="px-8 py-20 text-center text-muted-foreground animate-pulse text-[10px] uppercase tracking-widest">Syncing Orders...</td></tr>
                  ) : orders.map((order) => (
                    <tr key={order.id} className="hover:bg-secondary/20 transition-colors">
                      <td className="px-8 py-6 font-mono text-[10px] font-bold">{order.order_id}</td>
                      <td className="px-8 py-6">
                        <div className="space-y-1">
                          <p className="text-xs font-bold uppercase tracking-wider">{order.customer_details?.name || 'Anonymous'}</p>
                          <p className="text-[10px] text-muted-foreground">{order.customer_details?.phone}</p>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="space-y-1 max-w-xs">
                          <p className="text-[10px] text-muted-foreground line-clamp-2">
                            {order.customer_details?.address}, {order.customer_details?.city}, {order.customer_details?.pincode}
                          </p>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="space-y-1">
                          {order.items.map((item: any, i: number) => (
                            <p key={i} className="text-xs">{item.name} <span className="text-muted-foreground">x{item.qty}</span></p>
                          ))}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-[10px] uppercase tracking-widest font-bold bg-secondary px-2 py-1">
                          {order.customer_details?.payment_method || 'N/A'}
                        </span>
                      </td>
                      <td className="px-8 py-6 font-bold">₹{order.total}</td>
                      <td className="px-8 py-6">
                        <select 
                          value={order.status}
                          onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                          className={`text-[9px] uppercase tracking-widest font-bold rounded-full px-3 py-1 bg-transparent border border-primary/10 focus:outline-none ${order.status === 'completed' ? 'text-emerald-600' : 'text-amber-600'}`}
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12 animate-slide-up">
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-background p-8 shadow-elegant border border-primary/5 space-y-8">
                <h2 className="text-xl font-serif tracking-wide">{isEditing ? 'Modify Product' : 'Add New Product'}</h2>
                <form onSubmit={handleSaveProduct} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Product Name</label>
                    <input 
                      type="text" 
                      value={currentProduct.name}
                      onChange={(e) => setCurrentProduct({...currentProduct, name: e.target.value})}
                      className="w-full bg-transparent border-b border-primary/20 py-2 text-sm focus:outline-none focus:border-gold transition-colors"
                      placeholder="e.g. Silk Dress"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Category</label>
                      <select 
                        value={currentProduct.category}
                        onChange={(e) => setCurrentProduct({...currentProduct, category: e.target.value})}
                        className="w-full bg-transparent border-b border-primary/20 py-2 text-sm focus:outline-none focus:border-gold"
                      >
                        <option value="Clothing">Clothing</option>
                        <option value="Jewelry">Jewelry</option>
                        <option value="Accessories">Accessories</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Price (₹)</label>
                      <input 
                        type="number" 
                        min="0"
                        value={currentProduct.price}
                        onChange={(e) => setCurrentProduct({...currentProduct, price: Math.max(0, Number(e.target.value))})}
                        className="w-full bg-transparent border-b border-primary/20 py-2 text-sm focus:outline-none focus:border-gold"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Product Gallery</label>
                    <div className="grid grid-cols-4 gap-2">
                      {currentProduct.images?.map((url, idx) => (
                        <div key={idx} className="relative aspect-square bg-secondary group overflow-hidden border border-primary/5">
                          <img src={url} alt="" className="w-full h-full object-cover" />
                          <button 
                            type="button"
                            onClick={() => removeImage(idx)}
                            className="absolute top-1 right-1 p-1 bg-background shadow-soft text-rose opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 size={10} />
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="relative">
                      <input 
                        type="file" 
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        className="hidden" 
                        id="image-upload"
                        disabled={loading}
                      />
                      <label 
                        htmlFor="image-upload" 
                        className={`flex items-center justify-center gap-2 w-full py-6 border-2 border-dashed border-primary/10 hover:border-gold transition-colors cursor-pointer text-[10px] uppercase tracking-widest font-bold ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                      >
                        {loading ? 'Uploading...' : <><Upload size={14} /> Add Images</>}
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Main Image URL</label>
                    <input 
                      type="url" 
                      value={currentProduct.img}
                      onChange={(e) => setCurrentProduct({...currentProduct, img: e.target.value})}
                      className="w-full bg-transparent border-b border-primary/20 py-2 text-sm focus:outline-none focus:border-gold transition-colors"
                      placeholder="Paste Image URL"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Description</label>
                    <textarea 
                      value={currentProduct.description}
                      onChange={(e) => setCurrentProduct({...currentProduct, description: e.target.value})}
                      className="w-full bg-transparent border-b border-primary/20 py-2 text-sm focus:outline-none focus:border-gold transition-colors resize-none"
                      rows={3}
                    />
                  </div>
                  <div className="flex gap-4">
                    <button type="submit" className="flex-1 bg-primary text-background py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-gold transition-all">
                      {isEditing ? 'Update Product' : 'Save Product'}
                    </button>
                    {isEditing && (
                      <button 
                        type="button" 
                        onClick={() => { setIsEditing(false); setCurrentProduct({ name: '', category: 'Clothing', price: 0, img: '', images: [], tag: '', description: '' }); }}
                        className="px-6 border border-primary/10 text-[10px] uppercase tracking-widest font-bold hover:bg-rose hover:text-white transition-all"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </div>

            <div className="lg:col-span-2 bg-background shadow-elegant border border-primary/5 overflow-hidden">
              <div className="p-8 border-b border-primary/5 flex justify-between items-center">
                <h2 className="text-xl font-serif tracking-wide">Product Catalog</h2>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{products.length} Items Listed</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-secondary/50 text-[10px] uppercase tracking-[0.2em] font-bold text-muted-foreground border-b border-primary/5">
                      <th className="px-8 py-5">Item</th>
                      <th className="px-8 py-5">Category</th>
                      <th className="px-8 py-5">Price</th>
                      <th className="px-8 py-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary/5">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-secondary/10 transition-colors group">
                        <td className="px-8 py-4">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-12 bg-secondary flex-shrink-0 overflow-hidden">
                              <img src={p.img} alt="" className="w-full h-full object-cover" />
                            </div>
                            <p className="text-xs font-bold">{p.name}</p>
                          </div>
                        </td>
                        <td className="px-8 py-4 text-xs text-muted-foreground uppercase tracking-widest">{p.category}</td>
                        <td className="px-8 py-4 font-bold text-xs">₹{p.price}</td>
                        <td className="px-8 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button 
                              onClick={() => { setIsEditing(true); setCurrentProduct(p); }}
                              className="p-2 text-muted-foreground hover:text-gold transition-colors"
                            >
                              <Edit size={14} />
                            </button>
                            <button 
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-2 text-muted-foreground hover:text-rose transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Admin;
