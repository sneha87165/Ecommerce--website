import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { 
  ShoppingCart, User, Plus, Edit2, Trash2, Search, X, ArrowRight, 
  CreditCard, Package, Truck, CheckCircle, Star 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Types
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  vendor: string;
  description: string;
  image: string;
  rating: number;
  stock: number;
}

interface CartItem extends Product {
  quantity: number;
}

interface Order {
  id: number;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
  trackingNumber: string;
}

// Initial Products Data (using generated images)
const initialProducts: Product[] = [
  {
    id: 1,
    name: "Premium Noise-Cancelling Headphones",
    price: 299,
    category: "Electronics",
    vendor: "TechNova",
    description: "Industry-leading noise cancellation with premium sound quality. 30-hour battery life and ultra-comfortable ear cushions.",
    image: "/images/headphones.jpg",
    rating: 4.8,
    stock: 45
  },
  {
    id: 2,
    name: "Luxury Leather Jacket",
    price: 189,
    category: "Fashion",
    vendor: "StyleHub",
    description: "Handcrafted from premium Italian leather. Timeless design with modern tailoring for the perfect fit.",
    image: "/images/leather-jacket.jpg",
    rating: 4.6,
    stock: 28
  },
  {
    id: 3,
    name: "Ceramic Pour-Over Coffee Set",
    price: 79,
    category: "Home & Kitchen",
    vendor: "HomeEssentials",
    description: "Elegant minimalist ceramic coffee set including pour-over dripper, carafe, and two matching mugs.",
    image: "/images/coffee-maker.jpg",
    rating: 4.9,
    stock: 67
  },
  {
    id: 4,
    name: "Titanium Smartwatch Pro",
    price: 349,
    category: "Electronics",
    vendor: "TechNova",
    description: "Advanced health tracking, GPS, and premium build quality. Sapphire crystal display with 2-week battery.",
    image: "/images/smartwatch.jpg",
    rating: 4.7,
    stock: 33
  },
  {
    id: 5,
    name: "Cashmere Wool Scarf",
    price: 65,
    category: "Fashion",
    vendor: "StyleHub",
    description: "Ultra-soft Mongolian cashmere in a versatile cream tone. Perfect weight for year-round elegance.",
    image: "/images/scarf.jpg",
    rating: 4.5,
    stock: 92
  },
  {
    id: 6,
    name: "Oak Wood Table Lamp",
    price: 95,
    category: "Home & Kitchen",
    vendor: "HomeEssentials",
    description: "Hand-turned solid oak base with premium linen shade. Creates beautiful ambient lighting.",
    image: "/images/table-lamp.jpg",
    rating: 4.4,
    stock: 41
  },
  {
    id: 7,
    name: "Luxury Organic Skincare Set",
    price: 128,
    category: "Beauty",
    vendor: "GlowBeauty",
    description: "Complete skincare routine featuring vitamin C, hyaluronic acid, and natural botanicals. Includes three 30ml bottles.",
    image: "/images/skincare.jpg",
    rating: 4.8,
    stock: 54
  },
  {
    id: 8,
    name: "Premium Wireless Earbuds",
    price: 179,
    category: "Electronics",
    vendor: "TechNova",
    description: "Studio-quality audio with adaptive noise cancellation and 24-hour battery in a compact charging case.",
    image: "/images/earbuds.jpg",
    rating: 4.6,
    stock: 76
  },
  {
    id: 9,
    name: "Stainless Steel French Press",
    price: 54,
    category: "Home & Kitchen",
    vendor: "HomeEssentials",
    description: "Double-walled insulated French press with premium stainless steel construction. Keeps coffee hot longer.",
    image: "/images/french-press.jpg",
    rating: 4.7,
    stock: 89
  },
  {
    id: 10,
    name: "Performance Running Sneakers",
    price: 135,
    category: "Sports",
    vendor: "ActiveGear",
    description: "Lightweight responsive cushioning with breathable engineered mesh. Ideal for long-distance runs.",
    image: "/images/sneakers.jpg",
    rating: 4.5,
    stock: 63
  },
  {
    id: 11,
    name: "Minimalist Ceramic Dinnerware Set",
    price: 112,
    category: "Home & Kitchen",
    vendor: "HomeEssentials",
    description: "Set of 4 dinner plates, salad plates, and bowls. Matte finish with elegant modern proportions.",
    image: "/images/dinnerware.jpg",
    rating: 4.9,
    stock: 37
  },
  {
    id: 12,
    name: "Cashmere Crewneck Sweater",
    price: 145,
    category: "Fashion",
    vendor: "StyleHub",
    description: "Ultra-soft Italian cashmere in a refined neutral tone. Timeless staple with exceptional drape.",
    image: "/images/sweater.jpg",
    rating: 4.8,
    stock: 29
  },
  {
    id: 13,
    name: "Premium Yoga Mat Set",
    price: 89,
    category: "Sports",
    vendor: "ActiveGear",
    description: "Non-slip natural rubber yoga mat with matching strap, blocks, and meditation accessories.",
    image: "/images/yoga-mat.jpg",
    rating: 4.6,
    stock: 51
  }
];

const categories = ["All", "Electronics", "Fashion", "Home & Kitchen", "Beauty", "Sports"];
const vendors = ["All", "TechNova", "StyleHub", "HomeEssentials", "GlowBeauty", "ActiveGear"];

// Main App Component
function App() {
  return (
    <Router>
      <NexusMarket />
    </Router>
  );
}

function NexusMarket() {
  // Global State
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('nexusProducts');
    return saved ? JSON.parse(saved) : initialProducts;
  });
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('nexusCart');
    return saved ? JSON.parse(saved) : [];
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('nexusOrders');
    return saved ? JSON.parse(saved) : [];
  });

  // UI State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // Form states for Checkout (Simulated Stripe)
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('nexusProducts', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('nexusCart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('nexusOrders', JSON.stringify(orders));
  }, [orders]);

  // Cart Functions
  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      if (existing) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateCartQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id ? { ...item, quantity: Math.min(newQuantity, item.stock) } : item
      )
    );
  };

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Product Modal
  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const closeProductModal = () => {
    setIsProductModalOpen(false);
    setSelectedProduct(null);
  };

  // Checkout Simulation (Stripe-like)
  const openCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
    setCheckoutSuccess(false);
    // Reset form
    setCardNumber('');
    setExpiry('');
    setCvv('');
    setCardName('');
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    setCheckoutSuccess(false);
    setCheckoutLoading(false);
  };

  const handleStripeCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!cardNumber || !expiry || !cvv || !cardName) {
      alert('Please fill in all payment fields');
      return;
    }
    if (cardNumber.replace(/\s/g, '').length !== 16) {
      alert('Please enter a valid 16-digit card number');
      return;
    }

    setCheckoutLoading(true);

    // Simulate Stripe API processing (2 seconds)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Create new order
    const newOrder: Order = {
      id: Date.now(),
      date: new Date().toISOString(),
      items: [...cart],
      total: cartTotal,
      status: 'Processing',
      trackingNumber: `NX${Math.floor(100000000 + Math.random() * 900000000)}`
    };

    setOrders(prev => [newOrder, ...prev]);
    
    // Clear cart and show success
    setCheckoutSuccess(true);
    setCheckoutLoading(false);
    clearCart();

    // Auto close after showing success
    setTimeout(() => {
      closeCheckout();
      // Auto navigate to buyer dashboard if needed, but handled in component
    }, 2200);
  };

  // Seller Dashboard Functions
  const addNewProduct = (newProduct: Omit<Product, 'id'>) => {
    const product: Product = {
      ...newProduct,
      id: Math.max(0, ...products.map(p => p.id)) + 1,
    };
    setProducts(prev => [...prev, product]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev =>
      prev.map(p => p.id === updatedProduct.id ? updatedProduct : p)
    );
  };

  const deleteProduct = (id: number) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    // Remove from cart too if present
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // Simulate order status updates (for realism in Buyer Dashboard)
  const updateOrderStatus = (orderId: number, newStatus: Order['status']) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      {/* Premium Navbar - Clean Apple/Amazon Aesthetic */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-lg border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 bg-zinc-900 rounded-xl flex items-center justify-center">
                <span className="text-white text-2xl font-semibold tracking-tighter">N</span>
              </div>
              <div>
                <div className="font-semibold text-2xl tracking-[-1.5px]">NexusMarket</div>
                <div className="text-[10px] text-zinc-500 -mt-1">MULTI-VENDOR MARKETPLACE</div>
              </div>
            </Link>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
              <Link to="/" className="hover:text-zinc-600 transition-colors">Shop</Link>
              <Link to="/seller" className="hover:text-zinc-600 transition-colors">Seller Dashboard</Link>
              <Link to="/buyer" className="hover:text-zinc-600 transition-colors">Buyer Dashboard</Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Search - Prominent like Amazon */}
            <div className="hidden md:block w-80">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search premium products..." 
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-2xl pl-11 py-2.5 text-sm focus:outline-none focus:border-zinc-400 transition-all"
                onChange={() => {
                    // Global search handled per page
                  }}
                />
                <Search className="absolute left-4 top-3 text-zinc-400" size={18} />
              </div>
            </div>

            {/* Account */}
            <div className="flex items-center gap-1 text-sm px-4 py-2 rounded-full hover:bg-zinc-100 transition-colors cursor-pointer">
              <User size={18} />
              <span className="hidden md:inline ml-1.5">Account</span>
            </div>

            {/* Cart */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 text-white rounded-2xl hover:bg-zinc-800 transition-all active:scale-[0.985]"
            >
              <ShoppingCart size={18} />
              <span className="font-medium">Cart</span>
              {cartCount > 0 && (
                <div className="bg-white text-zinc-900 text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </div>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content with Routes */}
      <div className="pt-20">
        <Routes>
          <Route 
            path="/" 
            element={
              <ProductGallery 
                products={products} 
                addToCart={addToCart} 
                openProductModal={openProductModal} 
              />
            } 
          />
          <Route 
            path="/seller" 
            element={
              <SellerDashboard 
                products={products} 
                addNewProduct={addNewProduct} 
                updateProduct={updateProduct} 
                deleteProduct={deleteProduct} 
              />
            } 
          />
          <Route 
            path="/buyer" 
            element={
              <BuyerDashboard 
                orders={orders} 
                updateOrderStatus={updateOrderStatus} 
              />
            } 
          />
        </Routes>

        <Footer />
      </div>

      {/* Shopping Cart Drawer - Elegant Slide-in */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-[60] flex justify-end">
            <div className="fixed inset-0 bg-black/40" onClick={() => setIsCartOpen(false)} />
            <motion.div 
              initial={{ x: "100%" }} 
              animate={{ x: 0 }} 
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
            >
              <div className="p-8 border-b flex justify-between items-center">
                <div>
                  <div className="font-semibold text-2xl tracking-tight">Your Cart</div>
                  <div className="text-sm text-zinc-500">{cart.length} items</div>
                </div>
                <button onClick={() => setIsCartOpen(false)}><X size={22} /></button>
              </div>

              {cart.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                  <ShoppingCart size={48} className="text-zinc-200 mb-4" />
                  <p className="text-lg font-medium">Your cart is empty</p>
                  <p className="text-sm text-zinc-500 mt-1">Start shopping premium products</p>
                  <button onClick={() => setIsCartOpen(false)} className="mt-6 text-sm px-8 py-3 bg-zinc-900 text-white rounded-2xl">Browse Products</button>
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-auto p-8 space-y-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-5 border-b pb-6">
                        <div className="w-24 h-24 bg-zinc-100 rounded-2xl overflow-hidden flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium pr-6">{item.name}</div>
                          <div className="text-sm text-zinc-500">{item.vendor}</div>
                          <div className="font-semibold text-xl mt-1 tracking-tight">${item.price}</div>
                          
                          <div className="flex items-center gap-3 mt-4">
                            <div className="flex border border-zinc-200 rounded-xl">
                              <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="px-3 py-1 text-xl hover:bg-zinc-100 rounded-l-xl">-</button>
                              <div className="px-4 py-1 border-x font-medium tabular-nums">{item.quantity}</div>
                              <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="px-3 py-1 text-xl hover:bg-zinc-100 rounded-r-xl">+</button>
                            </div>
                            <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-600 ml-auto">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-8 border-t bg-white">
                    <div className="flex justify-between font-semibold text-xl mb-2 tracking-tight">
                      <span>Total</span>
                      <span>${cartTotal}</span>
                    </div>
                    <div className="text-xs text-zinc-500 mb-6">Taxes calculated at checkout</div>
                    
                    <button 
                      onClick={openCheckout}
                      className="w-full py-4 bg-zinc-900 hover:bg-black transition-colors text-white rounded-2xl font-medium flex items-center justify-center gap-2"
                    >
                      Proceed to Checkout <ArrowRight size={18} />
                    </button>
                    <button onClick={() => setIsCartOpen(false)} className="w-full py-4 text-sm text-zinc-500 mt-2">Continue Shopping</button>
                  </div>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Simulated Stripe Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4">
            <motion.div 
              initial={{ scale: 0.96, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
            >
              {!checkoutSuccess ? (
                <>
                  <div className="p-9">
                    <div className="flex justify-between items-center mb-8">
                      <div>
                        <div className="font-semibold text-3xl tracking-[-1px]">Checkout</div>
                        <div className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-1">
                          <CreditCard size={14} /> SECURE CHECKOUT POWERED BY STRIPE
                        </div>
                      </div>
                      <button onClick={closeCheckout}><X size={20} /></button>
                    </div>

                    <div className="mb-8">
                      <div className="text-sm font-medium mb-3">Order Summary</div>
                      <div className="bg-zinc-50 p-5 rounded-2xl text-sm">
                        {cart.map(item => (
                          <div key={item.id} className="flex justify-between py-1.5">
                            <div>{item.name} × {item.quantity}</div>
                            <div className="font-medium tabular-nums">${item.price * item.quantity}</div>
                          </div>
                        ))}
                        <div className="h-px bg-zinc-200 my-4" />
                        <div className="flex justify-between font-semibold text-lg">
                          <div>Total Due</div>
                          <div>${cartTotal}</div>
                        </div>
                      </div>
                    </div>

                    <form onSubmit={handleStripeCheckout}>
                      <div className="space-y-5">
                        <div>
                          <div className="text-xs uppercase tracking-widest text-zinc-500 mb-1.5">Cardholder Name</div>
                          <input 
                            type="text" value={cardName} onChange={(e) => setCardName(e.target.value)}
                            className="w-full border border-zinc-200 px-5 py-3.5 rounded-2xl focus:outline-none focus:border-zinc-400" 
                            placeholder="Jane Appleseed" required 
                          />
                        </div>
                        <div>
                          <div className="text-xs uppercase tracking-widest text-zinc-500 mb-1.5">Card Number</div>
                          <input 
                            type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim())} 
                            maxLength={19}
                            className="w-full border border-zinc-200 px-5 py-3.5 rounded-2xl focus:outline-none focus:border-zinc-400 font-mono" 
                            placeholder="4242 4242 4242 4242" required 
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <div className="text-xs uppercase tracking-widest text-zinc-500 mb-1.5">Expiry Date</div>
                            <input type="text" value={expiry} onChange={(e) => setExpiry(e.target.value)} placeholder="MM / YY" maxLength={5} className="w-full border border-zinc-200 px-5 py-3.5 rounded-2xl focus:outline-none focus:border-zinc-400 font-mono" required />
                          </div>
                          <div>
                            <div className="text-xs uppercase tracking-widest text-zinc-500 mb-1.5">CVV</div>
                            <input type="text" value={cvv} onChange={(e) => setCvv(e.target.value)} maxLength={4} placeholder="123" className="w-full border border-zinc-200 px-5 py-3.5 rounded-2xl focus:outline-none focus:border-zinc-400 font-mono" required />
                          </div>
                        </div>
                      </div>

                      <button 
                        type="submit" 
                        disabled={checkoutLoading}
                        className="mt-9 w-full py-4 rounded-2xl bg-zinc-900 text-white flex items-center justify-center gap-2 font-medium disabled:opacity-75 hover:bg-black active:bg-zinc-950 transition-all"
                      >
                        {checkoutLoading ? (
                          <>Processing Payment...</>
                        ) : (
                          <>Pay ${cartTotal} Securely</>
                        )}
                      </button>
                      <p className="text-center text-[10px] text-zinc-400 mt-4">Your payment is secured with 256-bit encryption.</p>
                    </form>
                  </div>
                </>
              ) : (
                <div className="p-12 text-center">
                  <div className="mx-auto mb-7 w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                    <CheckCircle size={44} />
                  </div>
                  <div className="font-semibold text-3xl tracking-tight">Payment Successful</div>
                  <div className="mt-3 text-zinc-500">Thank you for shopping at NexusMarket.<br />Your order has been placed.</div>
                  <div className="text-sm text-emerald-600 mt-6 font-medium">Redirecting to Buyer Dashboard...</div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {isProductModalOpen && selectedProduct && (
          <div className="fixed inset-0 z-[65] bg-black/70 flex items-center justify-center p-4" onClick={closeProductModal}>
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-xl"
            >
              <div className="grid md:grid-cols-2 gap-0">
                <div className="bg-zinc-100 aspect-[4/3] md:aspect-auto relative overflow-hidden">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name} 
                    className="absolute inset-0 w-full h-full object-cover" 
                  />
                </div>
                <div className="p-9 md:p-11 flex flex-col">
                  <button onClick={closeProductModal} className="self-end text-zinc-400"><X /></button>
                  
                  <div className="flex-1">
                    <div className="uppercase tracking-[2px] text-xs text-zinc-500 font-medium">{selectedProduct.vendor} • {selectedProduct.category}</div>
                    <h2 className="font-semibold text-4xl tracking-[-1.5px] mt-2 leading-none">{selectedProduct.name}</h2>
                    
                    <div className="flex items-center gap-3 mt-4">
                      <div className="text-4xl font-semibold tracking-tighter">${selectedProduct.price}</div>
                      <div className="flex items-center gap-1 text-emerald-600 text-sm font-medium">
                        <Star size={16} fill="currentColor" /> {selectedProduct.rating}
                      </div>
                    </div>

                    <div className="mt-6 text-zinc-600 leading-relaxed pr-6">
                      {selectedProduct.description}
                    </div>

                    <div className="mt-8 flex items-center gap-3 text-sm">
                      <div className="px-5 py-1 bg-zinc-100 rounded-full text-zinc-600">{selectedProduct.stock} in stock</div>
                    </div>
                  </div>

                  <div className="pt-8 flex gap-3 border-t mt-auto">
                    <button 
                      onClick={() => {
                        addToCart(selectedProduct);
                        closeProductModal();
                      }}
                      className="flex-1 py-[17px] text-sm font-medium bg-zinc-900 text-white rounded-2xl active:bg-black transition"
                    >
                      Add to Cart — ${selectedProduct.price}
                    </button>
                    <button onClick={closeProductModal} className="px-9 py-4 text-sm border border-zinc-200 rounded-2xl hover:bg-zinc-50">Close</button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Product Gallery Component - Public Marketplace
function ProductGallery({ 
  products, 
  addToCart, 
  openProductModal 
}: { 
  products: Product[]; 
  addToCart: (p: Product) => void; 
  openProductModal: (p: Product) => void;
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedVendor, setSelectedVendor] = useState('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [priceRange, setPriceRange] = useState([0, 400]);

  const filteredProducts = React.useMemo(() => {
    let result = [...products];

    // Search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.description.toLowerCase().includes(term) ||
        p.vendor.toLowerCase().includes(term)
      );
    }

    // Category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Vendor
    if (selectedVendor !== 'All') {
      result = result.filter(p => p.vendor === selectedVendor);
    }

    // Price Range
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Featured: Higher rated first then stock
        result.sort((a, b) => b.rating - a.rating || b.stock - a.stock);
    }

    return result;
  }, [products, searchTerm, selectedCategory, selectedVendor, sortBy, priceRange]);

  return (
    <div>
      {/* Hero Banner - Clean & Modern */}
      <div className="relative h-[560px] bg-zinc-950 flex items-center justify-center overflow-hidden group">
        <div className="absolute inset-0 bg-[radial-gradient(#333_0.6px,transparent_1px)] bg-[length:5px_5px]"></div>
        <motion.img 
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src="/images/hero.jpg" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-[10s] group-hover:scale-110" 
        />
        
        <div className="relative z-10 max-w-3xl text-center px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block px-5 py-1.5 text-xs tracking-[3px] uppercase bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full mb-6"
          >
            EST. 2020 • CURATED BY EXPERTS
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-white text-7xl font-semibold tracking-[-4px] leading-none"
          >
            <motion.span whileHover={{ color: '#d4d4d8', rotate: -2, scale: 1.05 }} className="inline-block cursor-default transition-all duration-300">Curated.</motion.span><br />
            <motion.span whileHover={{ color: '#d4d4d8', rotate: 2, scale: 1.05 }} className="inline-block cursor-default transition-all duration-300">Premium.</motion.span><br />
            <motion.span whileHover={{ color: '#d4d4d8', rotate: -2, scale: 1.05 }} className="inline-block cursor-default transition-all duration-300">Timeless.</motion.span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 max-w-md mx-auto text-zinc-300 text-xl"
          >
            Discover exceptional products from the world's finest independent makers.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-9 flex gap-4 justify-center"
          >
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "#f4f4f5" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.scrollTo({ top: 680, behavior: 'smooth' })} 
              className="px-9 py-4 bg-white text-zinc-900 rounded-2xl font-medium flex items-center gap-2 shadow-xl shadow-white/10"
            >
              Shop the Collection 
              <motion.span
                animate={{ x: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              >
                <ArrowRight />
              </motion.span>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="max-w-7xl mx-auto px-8 pt-14 pb-8 sticky top-20 bg-zinc-50/95 backdrop-blur z-40 border-b">
        <div className="flex flex-col lg:flex-row gap-4 items-end">
          <div className="flex-1">
            <div className="text-xs tracking-widest text-zinc-500 mb-2 pl-1">SEARCH PRODUCTS</div>
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, vendor or description..."
                className="w-full bg-white border border-zinc-200 text-lg pl-12 py-4 rounded-3xl focus:outline-none focus:border-zinc-400"
              />
              <Search className="absolute left-5 top-5 text-zinc-400" size={22} />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 lg:gap-4 w-full lg:w-auto">
            {/* Category Filter */}
            <div>
              <div className="text-xs tracking-widest text-zinc-500 mb-1.5 pl-1">CATEGORY</div>
              <select 
                value={selectedCategory} 
                onChange={e => setSelectedCategory(e.target.value)}
                className="border border-zinc-200 bg-white px-5 py-[15px] rounded-2xl text-sm font-medium focus:outline-none w-full lg:w-auto"
              >
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            {/* Vendor Filter */}
            <div>
              <div className="text-xs tracking-widest text-zinc-500 mb-1.5 pl-1">VENDOR</div>
              <select 
                value={selectedVendor} 
                onChange={e => setSelectedVendor(e.target.value)}
                className="border border-zinc-200 bg-white px-5 py-[15px] rounded-2xl text-sm font-medium focus:outline-none w-full lg:w-auto"
              >
                {vendors.map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>

            {/* Sort */}
            <div>
              <div className="text-xs tracking-widest text-zinc-500 mb-1.5 pl-1">SORT BY</div>
              <select 
                value={sortBy} 
                onChange={e => setSortBy(e.target.value as 'featured' | 'price-low' | 'price-high' | 'rating')}
                className="border border-zinc-200 bg-white px-5 py-[15px] rounded-2xl text-sm font-medium focus:outline-none w-full lg:w-auto"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* Price Range */}
            <div className="min-w-[180px]">
              <div className="text-xs tracking-widest text-zinc-500 mb-1.5 pl-1">PRICE RANGE</div>
              <div className="flex items-center gap-3 bg-white border border-zinc-200 px-5 py-3.5 rounded-2xl text-sm">
                <input type="number" value={priceRange[0]} onChange={e => setPriceRange([+e.target.value, priceRange[1]])} className="w-14 bg-transparent outline-none" />
                <div className="text-zinc-300">—</div>
                <input type="number" value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], +e.target.value])} className="w-14 bg-transparent outline-none" />
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-4 text-xs text-zinc-500 pl-1">{filteredProducts.length} premium products found</div>
      </div>

      {/* Product Grid - Clean Cards */}
      <div className="max-w-7xl mx-auto px-8 pb-24 pt-8">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 text-zinc-400">No products match your filters.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence>
              {filteredProducts.map((product, index) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.02, 0.3) }}
                  whileHover={{ y: -4 }}
                  className="group bg-white border border-zinc-200 rounded-3xl overflow-hidden flex flex-col cursor-pointer"
                  onClick={() => openProductModal(product)}
                >
                  <div className="relative h-80 bg-zinc-100 overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.07]" 
                    />
                    <div className="absolute top-4 right-4 bg-white/90 px-4 py-px rounded-full text-xs font-medium tracking-widest text-zinc-700">{product.vendor}</div>
                  </div>
                  
                  <div className="p-7 flex flex-col flex-1">
                    <div>
                      <div className="font-medium text-xl tracking-tight pr-4 leading-tight">{product.name}</div>
                      <div className="flex items-center gap-2 mt-3">
                        <div className="text-3xl font-semibold tracking-[-1px]">${product.price}</div>
                        <div className="flex items-center text-sm text-emerald-600 font-medium">
                          <Star size={15} fill="currentColor" className="mr-px" /> {product.rating}
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-auto pt-8 flex items-center justify-between">
                      <div>
                        <div className="text-xs text-zinc-500">In Stock</div>
                        <div className="font-medium tabular-nums text-sm">{product.stock}</div>
                      </div>
                      <button 
                        onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                        className="px-8 py-3 text-xs font-medium bg-zinc-900 hover:bg-zinc-800 text-white rounded-2xl active:scale-[0.985] transition-all"
                      >
                        ADD TO CART
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

// Seller Dashboard - Add/Edit Products
function SellerDashboard({ 
  products, 
  addNewProduct, 
  updateProduct, 
  deleteProduct 
}: { 
  products: Product[]; 
  addNewProduct: (p: Omit<Product, 'id'>) => void; 
  updateProduct: (p: Product) => void; 
  deleteProduct: (id: number) => void;
}) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '', price: 0, category: 'Electronics', vendor: 'TechNova', 
    description: '', image: '/images/headphones.jpg', rating: 4.5, stock: 50
  });

  const resetForm = () => {
    setFormData({
      name: '', price: 0, category: 'Electronics', vendor: 'TechNova', 
      description: '', image: '/images/headphones.jpg', rating: 4.5, stock: 50
    });
    setShowAddForm(false);
    setEditingProduct(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return alert("Product name required");

    if (editingProduct) {
      updateProduct({ ...editingProduct, ...formData });
    } else {
      addNewProduct(formData);
    }
    resetForm();
  };

  const startEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({ ...product });
    setShowAddForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-8 py-12">
      <div className="flex justify-between items-end mb-10">
        <div>
          <div className="font-semibold text-5xl tracking-[-2.5px]">Seller Dashboard</div>
          <p className="text-xl text-zinc-500 mt-2">Manage your premium product listings</p>
        </div>
        <button 
          onClick={() => { setShowAddForm(!showAddForm); setEditingProduct(null); }}
          className="flex items-center gap-2 px-8 py-4 bg-zinc-900 text-white text-sm font-medium rounded-2xl hover:bg-black"
        >
          <Plus size={18} /> {showAddForm ? 'Close Form' : 'Add New Product'}
        </button>
      </div>

      {/* Add/Edit Form - Clean & Elegant */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="bg-white border border-zinc-200 rounded-3xl p-9 mb-12">
            <div className="font-semibold text-xl mb-8 tracking-tight">{editingProduct ? 'Edit Product' : 'Add New Product to Marketplace'}</div>
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
              <div className="md:col-span-2">
                <label className="text-xs tracking-widest text-zinc-500">PRODUCT NAME</label>
                <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required className="mt-2 w-full border border-zinc-200 px-6 py-4 rounded-2xl text-xl focus:outline-none" placeholder="Premium Wireless Headphones" />
              </div>

              <div>
                <label className="text-xs tracking-widest text-zinc-500">PRICE (USD)</label>
                <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: parseInt(e.target.value)})} required className="mt-2 w-full border border-zinc-200 px-6 py-4 rounded-2xl text-xl focus:outline-none" />
              </div>

              <div>
                <label className="text-xs tracking-widest text-zinc-500">CATEGORY</label>
                <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="mt-2 w-full border border-zinc-200 px-6 py-4 rounded-2xl text-lg focus:outline-none">
                  {categories.filter(c => c !== "All").map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="text-xs tracking-widest text-zinc-500">VENDOR / BRAND</label>
                <input type="text" value={formData.vendor} onChange={e => setFormData({...formData, vendor: e.target.value})} className="mt-2 w-full border border-zinc-200 px-6 py-4 rounded-2xl text-lg focus:outline-none" />
              </div>

              <div>
                <label className="text-xs tracking-widest text-zinc-500">STOCK QUANTITY</label>
                <input type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: parseInt(e.target.value)})} className="mt-2 w-full border border-zinc-200 px-6 py-4 rounded-2xl text-lg focus:outline-none" />
              </div>

              <div className="md:col-span-2">
                <label className="text-xs tracking-widest text-zinc-500">DESCRIPTION</label>
                <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} className="mt-2 w-full border border-zinc-200 px-6 py-4 rounded-3xl text-lg focus:outline-none resize-y" placeholder="Describe the premium craftsmanship..." required />
              </div>

              <div className="md:col-span-2 flex justify-end gap-3 pt-3">
                <button type="button" onClick={resetForm} className="px-9 py-4 text-sm border border-zinc-300 rounded-2xl">Cancel</button>
                <button type="submit" className="px-10 py-4 bg-zinc-900 text-sm text-white font-medium rounded-2xl">{editingProduct ? 'Update Product' : 'Publish to Marketplace'}</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Products Table */}
      <div className="bg-white border border-zinc-200 rounded-3xl overflow-hidden">
        <div className="px-8 pt-8 pb-4 flex items-center justify-between">
          <div className="font-semibold tracking-tight text-xl">Your Active Listings ({products.length})</div>
        </div>
        
        <table className="w-full">
          <thead>
            <tr className="border-y text-left text-xs tracking-widest text-zinc-500 bg-zinc-50">
              <th className="pl-8 py-5 font-medium">PRODUCT</th>
              <th className="py-5 font-medium">VENDOR</th>
              <th className="py-5 font-medium">CATEGORY</th>
              <th className="py-5 font-medium text-right pr-5">PRICE</th>
              <th className="py-5 font-medium text-center">STOCK</th>
              <th className="py-5 font-medium text-center">RATING</th>
              <th className="py-5 pr-8 text-right font-medium">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y text-sm">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-zinc-50/60 group">
                <td className="pl-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border border-zinc-100 flex-shrink-0"><img src={product.image} alt={product.name} className="object-cover w-full h-full" /></div>
                    <div className="font-medium tracking-tight pr-1">{product.name}</div>
                  </div>
                </td>
                <td className="py-5 text-zinc-500 font-medium">{product.vendor}</td>
                <td className="py-5"><span className="px-3.5 py-1 rounded-full bg-zinc-100 text-xs font-medium">{product.category}</span></td>
                <td className="py-5 text-right pr-5 font-semibold tabular-nums tracking-tighter text-lg">${product.price}</td>
                <td className="py-5 text-center tabular-nums text-zinc-500">{product.stock}</td>
                <td className="py-5 text-center">
                  <div className="inline-flex items-center gap-px text-emerald-600"><Star size={14} fill="currentColor" /> {product.rating}</div>
                </td>
                <td className="py-5 pr-8">
                  <div className="flex gap-2 justify-end">
                    <button onClick={() => startEdit(product)} className="p-3 hover:bg-zinc-100 rounded-2xl text-zinc-500"><Edit2 size={17} /></button>
                    <button onClick={() => { if (window.confirm('Delete this product?')) deleteProduct(product.id); }} className="p-3 hover:bg-zinc-100 rounded-2xl text-red-500"><Trash2 size={17} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="text-xs text-center text-zinc-400 mt-8">All changes are saved automatically to your local marketplace</div>
    </div>
  );
}

// Buyer Dashboard - Track Orders
function BuyerDashboard({ 
  orders, 
  updateOrderStatus 
}: { 
  orders: Order[]; 
  updateOrderStatus: (id: number, status: Order['status']) => void;
}) {
  return (
    <div className="max-w-5xl mx-auto px-8 py-16">
      <div className="mb-12">
        <div className="font-semibold text-6xl tracking-[-2.5px]">Buyer Dashboard</div>
        <p className="text-2xl text-zinc-500 mt-3">Track your orders and purchase history</p>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white border rounded-3xl p-16 text-center">
          <Package size={54} className="mx-auto text-zinc-200 mb-7" />
          <div className="font-semibold text-2xl tracking-tight">No orders yet</div>
          <p className="text-zinc-500 mt-3 max-w-xs mx-auto">Complete a purchase from the marketplace to see your order history here.</p>
          <Link to="/" className="inline-block mt-8 px-9 py-4 text-sm bg-zinc-900 text-white rounded-2xl">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.id} className="bg-white border border-zinc-200 rounded-3xl p-9">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-y-3">
                <div>
                  <div className="font-semibold tracking-tight text-2xl">Order #{order.id}</div>
                  <div className="text-zinc-500 text-sm mt-px">{new Date(order.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} • {order.items.length} items</div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className={`px-6 py-2 rounded-2xl text-sm font-medium flex items-center gap-2 ${order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                    {order.status === 'Delivered' && <CheckCircle size={15} />} 
                    {order.status === 'Shipped' && <Truck size={15} />} 
                    {order.status === 'Processing' && <Package size={15} />} 
                    {order.status}
                  </div>
                  <div className="font-mono text-sm bg-zinc-100 px-4 py-1.5 rounded-full text-zinc-500 tracking-widest">TRK-{order.trackingNumber}</div>
                </div>
              </div>

              {/* Order Items */}
              <div className="mt-9 border-t pt-8 grid gap-5 md:grid-cols-2">
                {order.items.map(item => (
                  <div key={item.id} className="flex gap-6">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden border flex-shrink-0"><img src={item.image} alt={item.name} className="w-full h-full object-cover" /></div>
                    <div className="text-sm pt-1">
                      <div className="font-medium leading-tight">{item.name}</div>
                      <div className="text-zinc-500 mt-px">{item.vendor} • Qty {item.quantity}</div>
                      <div className="font-medium mt-2 tracking-tight">${item.price * item.quantity}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex justify-between items-center pt-8 border-t text-sm">
                <div className="font-semibold tracking-tight text-3xl">Total: ${order.total}</div>
                
                {/* Simulated Order Status Controls for Demo */}
                <div className="flex gap-2 text-xs">
                  {order.status !== 'Delivered' ? (
                    <>
                      {order.status === 'Processing' && (
                        <button onClick={() => updateOrderStatus(order.id, 'Shipped')} className="px-5 py-2.5 border border-zinc-200 hover:bg-zinc-50 rounded-full">Mark as Shipped</button>
                      )}
                      {order.status === 'Shipped' && (
                        <button onClick={() => updateOrderStatus(order.id, 'Delivered')} className="px-5 py-2.5 border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-full">Mark Delivered</button>
                      )}
                    </>
                  ) : (
                    <div className="text-emerald-600 px-4 py-2.5 font-medium">Order Complete</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


// Amazon-style Footer
function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const footerColumns = [
    {
      title: "Get to Know Us",
      links: [
        { label: "Careers", href: "#" },
        { label: "Blog", href: "#" },
        { label: "About NexusMarket", href: "#" },
        { label: "Investor Relations", href: "#" },
        { label: "Nexus Devices", href: "#" },
        { label: "NexusMarket Science", href: "#" },
      ]
    },
    {
      title: "Make Money with Us",
      links: [
        { label: "Sell products on Nexus", href: "#" },
        { label: "Sell on Nexus Business", href: "#" },
        { label: "Sell apps on Nexus", href: "#" },
        { label: "Become an Affiliate", href: "#" },
        { label: "Advertise Your Products", href: "#" },
        { label: "Self-Publish with Us", href: "#" },
        { label: "Host an Nexus Hub", href: "#" }
      ]
    },
    {
      title: "Nexus Payment Products",
      links: [
        { label: "Nexus Business Card", href: "#" },
        { label: "Shop with Points", href: "#" },
        { label: "Reload Your Balance", href: "#" },
        { label: "Nexus Currency Converter", href: "#" }
      ]
    },
    {
      title: "Let Us Help You",
      links: [
        { label: "Nexus and COVID-19", href: "#" },
        { label: "Your Account", href: "#" },
        { label: "Your Orders", href: "#" },
        { label: "Shipping Rates & Policies", href: "#" },
        { label: "Returns & Replacements", href: "#" },
        { label: "Manage Your Content and Devices", href: "#" },
        { label: "Help", href: "#" }
      ]
    }
  ];

  return (
    <footer className="w-full text-white text-sm mt-16">
      {/* Back to Top Button - Amazon Style */}
      <button
        onClick={scrollToTop}
        className="w-full bg-[#37475A] hover:bg-[#485769] py-3.5 text-center text-[13px] font-medium transition-colors focus:outline-none"
      >
        Back to top
      </button>

      {/* Main Footer Links */}
      <div className="bg-[#232F3E] pt-12 pb-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 lg:gap-8">
            {footerColumns.map((column, idx) => (
              <motion.div 
                key={column.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
                className="flex flex-col"
                style={{ perspective: 1000 }}
              >
                <h3 className="font-bold text-base mb-3.5 tracking-wide text-white">{column.title}</h3>
                <ul className="space-y-2.5">
                  {column.links.map(link => (
                    <motion.li 
                      key={link.label}
                      whileHover={{ 
                        x: 2, 
                        scale: 1.01,
                        textShadow: "0px 0px 4px rgba(255,255,255,0.3)",
                      }}
                      className="text-[13px] text-[#DDD] cursor-pointer origin-left transition-colors duration-200 hover:text-white"
                    >
                      {link.label}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Logo & Settings Row */}
          <div className="mt-12 pt-8 border-t border-[#3A4553] flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.div 
              className="flex items-center gap-2 cursor-pointer mr-6"
              whileHover={{ scale: 1.05 }}
              onClick={scrollToTop}
            >
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-zinc-900 text-xl font-bold tracking-tighter">N</span>
              </div>
              <div className="font-bold text-xl tracking-[-0.5px] text-white">NexusMarket</div>
            </motion.div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button className="flex items-center gap-2 px-3 py-2 border border-[#848688] hover:border-white rounded-[3px] text-[13px] text-[#CCC] hover:text-white transition-colors">
                <span className="text-base">🌐</span> English
              </button>
              <button className="flex items-center gap-2 px-3 py-2 border border-[#848688] hover:border-white rounded-[3px] text-[13px] text-[#CCC] hover:text-white transition-colors">
                <span className="font-bold">$</span> USD - U.S. Dollar
              </button>
              <button className="flex items-center gap-2 px-3 py-2 border border-[#848688] hover:border-white rounded-[3px] text-[13px] text-[#CCC] hover:text-white transition-colors">
                <span>🇺🇸</span> United States
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="bg-[#131A22] py-8 flex flex-col items-center justify-center gap-2 px-4 text-center">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[12px] text-[#DDD]">
          <a href="#" className="hover:underline">Conditions of Use</a>
          <a href="#" className="hover:underline">Privacy Notice</a>
          <a href="#" className="hover:underline">Consumer Health Data Privacy Disclosure</a>
          <a href="#" className="hover:underline">Your Ads Privacy Choices</a>
        </div>
        
        <div className="text-[12px] text-[#DDD] mt-2">
          © 1996-{new Date().getFullYear()}, NexusMarket.com, Inc. or its affiliates
        </div>
      </div>
    </footer>
  );
}

export default App;
