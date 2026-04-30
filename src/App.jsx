import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingCart, Bell, Heart, User, Menu, ChevronRight, X, Trash2, CheckCircle2, ChevronDown } from 'lucide-react';

const CATEGORIES_DATA = [
  {
    id: 'electronics',
    name: 'Electronics',
    icon: '💻',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=300&auto=format&fit=crop',
    subcategories: [
      { id: 'smartphones', name: 'Smartphones & Accessories' },
      { id: 'laptops', name: 'Laptops & Computers' },
      { id: 'cameras', name: 'Cameras & Photography' },
      { id: 'audio', name: 'Audio & Headphones' },
    ],
  },
  {
    id: 'fashion',
    name: 'Fashion',
    icon: '👗',
    image: 'https://images.unsplash.com/photo-1445205174239-ceb5650117a0?q=80&w=300&auto=format&fit=crop',
    subcategories: [
      { id: 'mens-clothing', name: "Men's Clothing" },
      { id: 'womens-clothing', name: "Women's Clothing" },
      { id: 'shoes', name: 'Shoes' },
      { id: 'watches', name: 'Watches & Jewelry' },
    ],
  },
  {
    id: 'home-garden',
    name: 'Home & Garden',
    icon: '🏡',
    image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?q=80&w=300&auto=format&fit=crop',
    subcategories: [
      { id: 'furniture', name: 'Furniture' },
      { id: 'kitchen', name: 'Kitchen & Dining' },
      { id: 'decor', name: 'Home Decor' },
    ],
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    icon: '⚽',
    image: 'https://images.unsplash.com/photo-1461896736644-8b89339a2652?q=80&w=300&auto=format&fit=crop',
    subcategories: [
      { id: 'fitness', name: 'Exercise & Fitness' },
      { id: 'outdoor', name: 'Outdoor Recreation' },
      { id: 'team-sports', name: 'Team Sports' },
    ],
  },
  {
    id: 'toys',
    name: 'Toys & Hobbies',
    icon: '🎮',
    image: 'https://images.unsplash.com/photo-1531525645388-7e8417d94b11?q=80&w=300&auto=format&fit=crop',
    subcategories: [
      { id: 'video-games', name: 'Video Games' },
      { id: 'board-games', name: 'Board Games' },
      { id: 'building-toys', name: 'Building Toys' },
    ],
  },
];


const PRODUCTS_DATA = [
  {
    id: 1,
    name: 'Apple iPhone 15 Pro Max 256GB - Natural Titanium',
    price: 1099.99,
    originalPrice: 1199.99,
    image: 'https://images.unsplash.com/photo-1696423606001-c5fdba7954ac?q=80&w=800&auto=format&fit=crop',
    category: 'electronics',
    subcategory: 'smartphones',
    description: 'The iPhone 15 Pro Max features a titanium design, A17 Pro chip, 48MP camera system, and Action button.',
    rating: 4.8,
    reviews: 2847,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 5420,
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra 512GB - Titanium Black',
    price: 1299.99,
    originalPrice: 1419.99,
    image: 'https://images.unsplash.com/photo-1707230492582-73600f684acb?q=80&w=800&auto=format&fit=crop',
    category: 'electronics',
    subcategory: 'smartphones',
    description: 'Galaxy S24 Ultra with built-in S Pen, 200MP camera, Snapdragon 8 Gen 3, and Galaxy AI features.',
    rating: 4.7,
    reviews: 1923,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 3210,
  },
  {
    id: 3,
    name: 'MacBook Pro 16" M3 Max - Space Black 36GB RAM',
    price: 3499.00,
    originalPrice: 3999.00,
    image: 'https://images.unsplash.com/photo-1517336714460-4c50d91c3070?q=80&w=800&auto=format&fit=crop',
    category: 'electronics',
    subcategory: 'laptops',
    rating: 4.9,
    reviews: 1456,
    condition: 'Brand New',
    shipping: 'Free Expedited Shipping',
    sold: 1890,
  },
  {
    id: 4,
    name: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
    price: 298.00,
    originalPrice: 399.99,
    image: 'https://images.unsplash.com/photo-1675662744154-07d0f9797087?q=80&w=800&auto=format&fit=crop',
    category: 'electronics',
    subcategory: 'audio',
    rating: 4.7,
    reviews: 4521,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 8920,
  },
  {
    id: 5,
    name: 'Canon EOS R6 Mark II Mirrorless Camera Body',
    price: 2299.00,
    originalPrice: 2499.00,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop',
    category: 'electronics',
    subcategory: 'cameras',
    rating: 4.8,
    reviews: 876,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 1240,
  },
  {
    id: 6,
    name: "Nike Air Max 270 React Men's Running Shoes",
    price: 129.99,
    originalPrice: 160.00,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
    category: 'fashion',
    subcategory: 'shoes',
    rating: 4.5,
    reviews: 3245,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 12450,
  },
  {
    id: 7,
    name: 'Rolex Submariner Date 41mm - Black Dial Steel',
    price: 14250.00,
    originalPrice: 15500.00,
    image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?q=80&w=800&auto=format&fit=crop',
    category: 'fashion',
    subcategory: 'watches',
    rating: 5.0,
    reviews: 234,
    condition: 'Brand New',
    shipping: 'Free Insured Shipping',
    sold: 89,
  },
  {
    id: 8,
    name: "Levi's 501 Original Fit Men's Jeans - Dark Wash",
    price: 59.99,
    originalPrice: 79.50,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop',
    category: 'fashion',
    subcategory: 'mens-clothing',
    rating: 4.4,
    reviews: 8976,
    condition: 'Brand New with Tags',
    shipping: 'Free Shipping',
    sold: 34500,
  },
  {
    id: 9,
    name: 'Restoration Hardware Cloud Modular Sofa',
    price: 4995.00,
    originalPrice: 6495.00,
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=800&auto=format&fit=crop',
    category: 'home-garden',
    subcategory: 'furniture',
    rating: 4.6,
    reviews: 342,
    condition: 'Brand New',
    shipping: 'Free White Glove Delivery',
    sold: 156,
  },
  {
    id: 10,
    name: 'KitchenAid Artisan Series 5-Quart Stand Mixer',
    price: 349.99,
    originalPrice: 449.99,
    image: 'https://images.unsplash.com/photo-1594385208974-2e75f9d8bb2c?q=80&w=800&auto=format&fit=crop',
    category: 'home-garden',
    subcategory: 'kitchen',
    rating: 4.8,
    reviews: 12543,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 28900,
  },
  {
    id: 11,
    name: 'Peloton Bike+ with Rotating Screen',
    price: 2495.00,
    originalPrice: 2495.00,
    image: 'https://images.unsplash.com/photo-1590239098509-e011f8e5c3ca?q=80&w=800&auto=format&fit=crop',
    category: 'sports',
    subcategory: 'fitness',
    rating: 4.5,
    reviews: 2345,
    condition: 'Brand New',
    shipping: 'Free Delivery & Setup',
    sold: 4560,
  },
  {
    id: 12,
    name: 'PlayStation 5 Console - Digital Edition',
    price: 449.99,
    originalPrice: 499.99,
    image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=800&auto=format&fit=crop',
    category: 'toys',
    subcategory: 'video-games',
    rating: 4.7,
    reviews: 15678,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 45000,
  },
  {
    id: 13,
    name: 'LEGO Star Wars Millennium Falcon 75375',
    price: 849.99,
    originalPrice: 849.99,
    image: 'https://images.unsplash.com/photo-1585366119957-e5730b3a61cf?q=80&w=800&auto=format&fit=crop',
    category: 'toys',
    subcategory: 'building-toys',
    rating: 4.9,
    reviews: 2341,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 3400,
  },
  {
    id: 14,
    name: 'Dyson V15 Detect Absolute Cordless Vacuum',
    price: 649.99,
    originalPrice: 749.99,
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?q=80&w=800&auto=format&fit=crop',
    category: 'home-garden',
    subcategory: 'decor',
    rating: 4.6,
    reviews: 3456,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 7890,
  },
  {
    id: 15,
    name: 'The North Face Nuptse 1996 Retro Jacket',
    price: 320.00,
    originalPrice: 320.00,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop',
    category: 'fashion',
    subcategory: 'mens-clothing',
    rating: 4.7,
    reviews: 5678,
    condition: 'Brand New with Tags',
    shipping: 'Free Shipping',
    sold: 15600,
  },
  {
    id: 16,
    name: 'Adidas Ultraboost Light Running Shoes',
    price: 159.99,
    originalPrice: 190.00,
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=800&auto=format&fit=crop',
    category: 'fashion',
    subcategory: 'shoes',
    rating: 4.6,
    reviews: 4567,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 23400,
  },
  {
    id: 17,
    name: 'Nintendo Switch OLED Model - White',
    price: 349.99,
    originalPrice: 349.99,
    image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?q=80&w=800&auto=format&fit=crop',
    category: 'toys',
    subcategory: 'video-games',
    rating: 4.8,
    reviews: 9876,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 34500,
  },
  {
    id: 18,
    name: 'Bose QuietComfort Ultra Earbuds',
    price: 249.00,
    originalPrice: 299.00,
    image: 'https://images.unsplash.com/photo-1598331668826-20cecc596b86?q=80&w=800&auto=format&fit=crop',
    category: 'electronics',
    subcategory: 'audio',
    rating: 4.5,
    reviews: 3456,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 8900,
  },
  {
    id: 19,
    name: "Zara Women's Oversized Blazer - Black",
    price: 89.90,
    originalPrice: 119.00,
    image: 'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?q=80&w=800&auto=format&fit=crop',
    category: 'fashion',
    subcategory: 'womens-clothing',
    rating: 4.3,
    reviews: 2345,
    condition: 'Brand New with Tags',
    shipping: 'Free Shipping',
    sold: 8900,
  },
  {
    id: 20,
    name: 'Wilson NBA Official Game Basketball',
    price: 169.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1519861531473-9200262188bf?q=80&w=800&auto=format&fit=crop',
    category: 'sports',
    subcategory: 'team-sports',
    rating: 4.8,
    reviews: 1234,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 5670,
  },
  {
    id: 21,
    name: 'Coleman Sundome 4-Person Camping Tent',
    price: 79.99,
    originalPrice: 109.99,
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=800&auto=format&fit=crop',
    category: 'sports',
    subcategory: 'outdoor',
    rating: 4.4,
    reviews: 6789,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 18900,
  },
  {
    id: 22,
    name: 'Dell XPS 15 Laptop - 13th Gen i9, 32GB, 1TB SSD',
    price: 1849.99,
    originalPrice: 2199.99,
    image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=800&auto=format&fit=crop',
    category: 'electronics',
    subcategory: 'laptops',
    rating: 4.6,
    reviews: 987,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 2340,
  },
  {
    id: 23,
    name: 'Settlers of Catan Board Game - 5th Edition',
    price: 44.99,
    originalPrice: 55.00,
    image: 'https://images.unsplash.com/photo-1629760946220-5693ee4c46ac?q=80&w=800&auto=format&fit=crop',
    category: 'toys',
    subcategory: 'board-games',
    rating: 4.7,
    reviews: 23456,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 67800,
  },
  {
    id: 24,
    name: 'West Elm Mid-Century Modern Coffee Table - Walnut',
    price: 599.00,
    originalPrice: 799.00,
    image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=800&auto=format&fit=crop',
    category: 'home-garden',
    subcategory: 'furniture',
    rating: 4.5,
    reviews: 1234,
    condition: 'Brand New',
    shipping: 'Free Shipping',
    sold: 3450,
  },
];

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [showCartPanel, setShowCartPanel] = useState(false);
  const [showWishlistPanel, setShowWishlistPanel] = useState(false);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [notification, setNotification] = useState(null);
  
  const categoryMenuRef = useRef(null);


  useEffect(() => {
    function handleClickOutside(event) {
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(event.target)) {
        setShowCategoryMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      const matchesSubcategory = !selectedSubcategory || product.subcategory === selectedSubcategory;
      return matchesSearch && matchesCategory && matchesSubcategory;
    });
  }, [searchQuery, selectedCategory, selectedSubcategory]);

  const favoriteProducts = useMemo(() => {
    return PRODUCTS_DATA.filter(p => favorites.includes(p.id));
  }, [favorites]);

  const toggleFavorite = (id) => {
    const isAdding = !favorites.includes(id);
    setFavorites(prev => 
      isAdding ? [...prev, id] : prev.filter(favId => favId !== id)
    );
    
    if (isAdding) {
      const product = PRODUCTS_DATA.find(p => p.id === id);
      showNotification(`${product.name.substring(0, 15)}... kuzatuvga qo'shildi!`);
    }
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    
    showNotification(`${product.name.substring(0, 20)}... savatchaga qo'shildi!`);
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleCategorySelect = (catId, subId = null) => {
    setSelectedCategory(catId);
    setSelectedSubcategory(subId);
    setShowCategoryMenu(false);
    setSearchQuery("");
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-[#f7f7f7] font-sans text-[#191919]">
      

      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#191919] text-white px-6 py-3 rounded-full flex items-center gap-3 z-[100] shadow-2xl border border-white/10 whitespace-nowrap"
          >
            <CheckCircle2 size={20} className="text-[#86b817]" />
            <span className="text-sm font-medium">{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>


      <AnimatePresence>
        {showWishlistPanel && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowWishlistPanel(false)} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col">
              <div className="p-6 border-b flex justify-between items-center bg-gray-50">
                <h3 className="text-xl font-bold flex items-center gap-2 italic">
                  <Heart className="fill-red-500 text-red-500" /> Kuzatuvdagilar ({favorites.length})
                </h3>
                <button onClick={() => setShowWishlistPanel(false)} className="p-2 hover:bg-gray-200 rounded-full cursor-pointer"><X /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4 text-center">
                {favorites.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-gray-300">
                    <Heart size={80} strokeWidth={1} />
                    <p className="mt-4 text-lg font-medium">Hozircha hech narsa yo'q</p>
                  </div>
                ) : (
                  favoriteProducts.map(item => (
                    <div key={item.id} className="flex gap-4 p-3 rounded-xl border border-gray-100 bg-white text-left">
                      <img src={item.image} className="w-16 h-16 object-cover rounded-lg" alt="" />
                      <div className="flex-1">
                        <h4 className="text-xs font-bold line-clamp-1">{item.name}</h4>
                        <p className="font-black text-blue-600">${item.price}</p>
                        <button onClick={() => addToCart(item)} className="text-[10px] bg-[#191919] text-white px-3 py-1 rounded mt-1 font-bold">Savatga</button>
                      </div>
                      <button onClick={() => toggleFavorite(item.id)} className="text-gray-300 hover:text-red-500"><Trash2 size={16} /></button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>


      <AnimatePresence>
        {showCartPanel && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowCartPanel(false)} className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]" />
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col">
              <div className="p-6 border-b flex justify-between items-center bg-gray-50 uppercase font-black">
                <h3 className="text-xl flex items-center gap-2 italic"><ShoppingCart /> Savatcha ({cart.length})</h3>
                <button onClick={() => setShowCartPanel(false)} className="p-2 hover:bg-gray-200 rounded-full cursor-pointer"><X /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-gray-300"><ShoppingCart size={80} strokeWidth={1} /></div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4 p-2">
                      <img src={item.image} className="w-20 h-20 object-cover rounded" alt="" />
                      <div className="flex-1">
                        <h4 className="text-sm font-bold line-clamp-2">{item.name}</h4>
                        <p className="font-black">${item.price}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Soni: {item.quantity}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500"><Trash2 size={18} /></button>
                    </div>
                  ))
                )}
              </div>
              {cart.length > 0 && (
                <div className="p-6 border-t bg-gray-50">
                  <div className="flex justify-between items-center text-2xl font-black mb-6"><span>Jami:</span><span>${cartTotal.toFixed(2)}</span></div>
                  <button className="w-full bg-[#3665f3] text-white py-4 rounded-full font-bold text-lg active:scale-95 transition-transform hover:shadow-lg">Xaridni yakunlash</button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <header className="bg-white border-b border-[#e5e5e5] sticky top-0 z-40">
        <div className="max-w-[1300px] mx-auto px-4 py-2 text-[11px] text-[#707070] flex justify-between items-center font-medium">
          <div className="flex gap-4">
            <span>Hi <span className="font-black text-blue-600">Abdulaziz!</span></span>
            <span className="hover:underline cursor-pointer">Daily Deals</span>
            <span className="hover:underline cursor-pointer">Help & Contact</span>
          </div>
          <div className="flex gap-6 items-center uppercase tracking-tighter font-black">
            <span className="hover:underline cursor-pointer">Sell</span>
            <button onClick={() => setShowWishlistPanel(true)} className={`hover:underline flex items-center gap-1 cursor-pointer ${favorites.length > 0 ? 'text-[#e53238]' : ''}`}>
              Watchlist {favorites.length > 0 && `(${favorites.length})`}
            </button>
            <button onClick={() => setShowCartPanel(true)} className="relative hover:text-blue-600 flex items-center gap-1 tracking-tighter">
              <ShoppingCart size={16} /> Savatcha {cart.length > 0 && `(${cart.length})`}
            </button>
          </div>
        </div>

  
        <div className="max-w-[1300px] mx-auto px-4 py-4 flex items-center gap-4">
          <div className="text-4xl font-black italic tracking-tighter flex select-none cursor-pointer" onClick={() => {setSelectedCategory("all"); setSelectedSubcategory(null); setSearchQuery("");}}>
            <span className="text-[#e53238]">e</span><span className="text-[#0053a0]">b</span><span className="text-[#f5af02]">a</span><span className="text-[#86b817]">y</span>
          </div>


          <div className="relative" ref={categoryMenuRef}>
            <button 
              onClick={() => setShowCategoryMenu(!showCategoryMenu)}
              className="text-[12px] text-gray-500 hover:text-gray-900 flex items-center gap-1 py-2 w-[80px] leading-tight text-left"
            >
              Shop by <br /> category <ChevronDown size={14} className={`transition-transform duration-200 ${showCategoryMenu ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {showCategoryMenu && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full left-0 mt-2 w-[850px] bg-white shadow-2xl rounded-sm border border-gray-200 z-[100] p-8 overflow-y-auto max-h-[80vh]"
                >
                  <div className="grid grid-cols-3 gap-x-12 gap-y-10">
                    {CATEGORIES_DATA.map(category => (
                      <div key={category.id} className="space-y-4">
                        <h4 
                          className="font-bold text-[16px] text-[#191919] hover:underline cursor-pointer"
                          onClick={() => handleCategorySelect(category.id)}
                        >
                          {category.name}
                        </h4>
                        <div className="space-y-2">
                          {category.subcategories.map(sub => (
                            <p 
                              key={sub.id} 
                              className="text-[14px] text-[#707070] hover:underline cursor-pointer leading-tight"
                              onClick={() => handleCategorySelect(category.id, sub.id)}
                            >
                              {sub.name}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="space-y-4">
                       <h4 className="font-bold text-[16px] text-[#191919] hover:underline cursor-pointer">Other categories</h4>
                       <div className="space-y-2">
                          <p className="text-[14px] text-[#707070] hover:underline cursor-pointer">Books, Movies & Music</p>
                          <p className="text-[14px] text-[#707070] hover:underline cursor-pointer">Business & Industrial</p>
                          <p className="text-[14px] text-[#707070] hover:underline cursor-pointer">Collectibles & Art</p>
                       </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex-1 flex shadow-sm">
            <div className="relative flex-1">
              <input 
                type="text" 
                placeholder="Search for anything" 
                className="w-full border-2 border-[#191919] px-4 py-2.5 focus:outline-none placeholder:text-gray-400 font-medium"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Search size={20} />
              </div>
            </div>
            <select 
              className="border-2 border-l-0 border-[#191919] px-4 py-2.5 bg-white outline-none font-bold uppercase text-[10px]" 
              value={selectedCategory} 
              onChange={(e) => {setSelectedCategory(e.target.value); setSelectedSubcategory(null);}}
            >
              <option value="all">All Categories</option>
              {CATEGORIES_DATA.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <button className="bg-[#3665f3] text-white px-10 py-2.5 font-black uppercase text-xs border-2 border-[#3665f3] active:scale-95 transition-transform hover:bg-[#2b52cc]">Search</button>
          </div>
          <button className="text-[12px] text-blue-600 hover:underline">Advanced</button>
        </div>
      </header>


      <div className="bg-white border-b border-gray-200">
         <ul className="max-w-[1300px] mx-auto flex justify-center gap-10 py-3 text-[13px] text-[#191919]">
            <li className={`cursor-pointer hover:underline ${selectedCategory === 'all' ? 'font-bold underline' : ''}`} onClick={() => {setSelectedCategory('all'); setSelectedSubcategory(null);}}>Home</li>
            <li className="cursor-pointer hover:underline text-red-500 font-bold flex items-center gap-1 italic"><Heart size={14} className="fill-red-500" /> Saved</li>
            {CATEGORIES_DATA.map(cat => (
              <li 
                key={cat.id} 
                className={`cursor-pointer hover:underline ${selectedCategory === cat.id ? 'font-bold underline' : ''}`}
                onClick={() => {setSelectedCategory(cat.id); setSelectedSubcategory(null);}}
              >
                {cat.name}
              </li>
            ))}
         </ul>
      </div>

      {selectedCategory === "all" && searchQuery === "" && (
        <>
          <div className="max-w-[1300px] mx-auto px-4 py-6">
            <div className="bg-[#fcf802] rounded-md flex flex-col md:flex-row items-center overflow-hidden border border-yellow-300">
              <div className="flex-1 p-12">
                <h2 className="text-4xl font-black mb-4 tracking-tighter text-[#191919]">Get up to 70% off <br />Certified Refurbished.</h2>
                <p className="text-lg mb-8 font-medium text-slate-700">Laptops, phones, and more. Backed by a 2-year warranty.</p>
                <button className="bg-[#191919] text-white px-10 py-3 rounded-full font-bold hover:bg-[#333] transition-all">Shop now</button>
              </div>
              <div className="flex-1 h-[350px]">
                 <img src="https://images.unsplash.com/photo-1592892111455-75ede0352961?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover" alt="" />
              </div>
            </div>
          </div>


          <div className="max-w-[1300px] mx-auto px-4 py-8">
            <h2 className="text-xl font-bold mb-6 italic">Shop by Category</h2>
            <div className="flex justify-between items-center gap-4 overflow-x-auto pb-4 no-scrollbar">
               {CATEGORIES_DATA.map(cat => (
                 <div 
                   key={cat.id} 
                   className="flex flex-col items-center gap-3 min-w-[120px] cursor-pointer group"
                   onClick={() => setSelectedCategory(cat.id)}
                 >
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-transparent group-hover:border-blue-600 transition-all shadow-sm">
                       <img src={cat.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform" alt={cat.name} />
                    </div>
                    <span className="text-[14px] font-bold text-[#191919] group-hover:text-blue-600">{cat.name}</span>
                 </div>
               ))}
            </div>
          </div>
        </>
      )}


      <main className="max-w-[1300px] mx-auto px-4 py-10">
        

        {(selectedCategory !== "all" || selectedSubcategory) && (
          <div className="flex gap-2 text-xs text-gray-500 mb-6">
            <span className="hover:underline cursor-pointer" onClick={() => {setSelectedCategory('all'); setSelectedSubcategory(null);}}>eBay</span>
            <ChevronRight size={14} />
            <span className={`hover:underline cursor-pointer ${!selectedSubcategory ? 'font-bold text-black' : ''}`} onClick={() => setSelectedSubcategory(null)}>{selectedCategory}</span>
            {selectedSubcategory && (
              <>
                <ChevronRight size={14} />
                <span className="font-bold text-black">{selectedSubcategory}</span>
              </>
            )}
          </div>
        )}


        <h2 className="text-2xl font-bold mb-8 flex items-center gap-4">
          <span>{searchQuery ? `"${searchQuery}" totals` : (selectedCategory === "all" ? "Today's Deals" : (selectedSubcategory || selectedCategory))}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div 
                layout
                key={product.id}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="bg-white flex flex-col group relative"
              >
                <div className="aspect-square relative overflow-hidden bg-gray-50 mb-3 rounded-sm border border-transparent hover:shadow-inner transition-all">
                  <img src={product.image} className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105" alt="" />
                  <button onClick={() => toggleFavorite(product.id)} className={`absolute top-2 right-2 p-2 rounded-full bg-white shadow-md active:scale-75 transition-transform z-10 ${favorites.includes(product.id) ? 'text-red-500 fill-red-500 border border-red-500' : 'text-gray-300 border border-gray-100 hover:text-red-500'}`}>
                    <Heart size={18} />
                  </button>
                </div>

                <h3 className="text-sm line-clamp-2 mb-2 group-hover:underline leading-tight hover:text-blue-600 cursor-pointer">{product.name}</h3>
                
                <div className="mt-auto">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-[#191919]">${product.price.toLocaleString()}</span>
                    </div>
                    {product.originalPrice > product.price && (
                        <div className="flex gap-2 items-center text-[12px]">
                            <span className="text-gray-400 line-through">${product.originalPrice}</span>
                            <span className="text-[#191919] font-bold">-{Math.round((product.originalPrice - product.price) / product.originalPrice * 100)}%</span>
                        </div>
                    )}
                    <p className="text-[11px] text-gray-500 mt-1">{product.shipping}</p>
                    <div className="text-[11px] text-[#707070] mt-1 space-x-2">
                        <span className="bg-gray-100 px-1 rounded">{product.condition}</span>
                        <span>· {product.sold.toLocaleString()} sold</span>
                    </div>
                </div>

                <div className="flex gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => addToCart(product)}
                      className="flex-1 bg-blue-600 text-white py-2 rounded-full font-bold text-xs shadow-md border border-blue-600 active:scale-95 transition-all"
                    >
                      Add to cart
                    </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-32 text-center text-gray-400">
             <Search size={64} className="mx-auto mb-4 opacity-20" />
             <p className="text-xl font-medium">No results found for your filters.</p>
             <button onClick={() => {setSelectedCategory('all'); setSelectedSubcategory(null); setSearchQuery("");}} className="text-blue-600 hover:underline mt-4 font-bold">Clear all filters</button>
          </div>
        )}
      </main>

      <footer className="mt-40 bg-white border-t border-[#e5e5e5] py-20 px-4">
        <div className="max-w-[1300px] mx-auto grid grid-cols-2 md:grid-cols-5 gap-10 text-[12px] text-[#707070]">
          <div className="space-y-4">
            <h4 className="font-black text-[#191919]">Buy</h4>
            <p className="hover:underline cursor-pointer leading-tight">Registration</p>
            <p className="hover:underline cursor-pointer leading-tight">eBay Money Back Guarantee</p>
            <p className="hover:underline cursor-pointer leading-tight">Bidding & buying help</p>
            <p className="hover:underline cursor-pointer leading-tight">Stores</p>
          </div>
          <div className="space-y-4">
            <h4 className="font-black text-[#191919]">Sell</h4>
            <p className="hover:underline cursor-pointer leading-tight">Start selling</p>
            <p className="hover:underline cursor-pointer leading-tight">Learn to sell</p>
            <p className="hover:underline cursor-pointer leading-tight">Affiliates</p>
          </div>
          <div className="space-y-4">
            <h4 className="font-black text-[#191919]">About eBay</h4>
            <p className="hover:underline cursor-pointer leading-tight">Company info</p>
            <p className="hover:underline cursor-pointer leading-tight">News</p>
            <p className="hover:underline cursor-pointer leading-tight">Careers</p>
            <p className="hover:underline cursor-pointer leading-tight">Government relations</p>
          </div>
          <div className="space-y-4">
            <h4 className="font-black text-[#191919]">Help & Contact</h4>
            <p className="hover:underline cursor-pointer leading-tight">Seller Center</p>
            <p className="hover:underline cursor-pointer leading-tight">Contact Us</p>
            <p className="hover:underline cursor-pointer leading-tight">eBay Returns</p>
          </div>
          <div className="space-y-4">
            <h4 className="font-black text-[#191919]">Community</h4>
            <p className="hover:underline cursor-pointer leading-tight">Announcements</p>
            <p className="hover:underline cursor-pointer leading-tight">Discussion boards</p>
            <p className="hover:underline cursor-pointer leading-tight">Groups</p>
          </div>
        </div>
        <div className="max-w-[1300px] mx-auto mt-20 pt-8 border-t border-gray-100 flex flex-col items-center">
            <div className="flex gap-2 text-2xl font-black italic tracking-tighter opacity-20 select-none mb-4 grayscale">
              <span className="text-[#e53238]">e</span><span className="text-[#0053a0]">b</span><span className="text-[#f5af02]">a</span><span className="text-[#86b817]">y</span>
            </div>
            <p className="text-[11px] text-gray-400 text-center">Copyright © 1995-2024 eBay Inc. All Rights Reserved. Accessibility, User Agreement, Privacy, Payments Terms of Use, Cookies, CA Privacy Notice, Your Privacy Choices and AdChoice</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
