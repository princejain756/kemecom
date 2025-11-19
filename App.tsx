
import React, { useState, useEffect } from 'react';
import { UserRole, Product, ProductCategory, Grade, UserProfile, VerificationStatus } from './types';
import { CATEGORIES, MOCK_PRODUCTS, MOCK_TRENDS, CURRENCY_SYMBOL } from './constants';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import ProductCard from './components/ProductCard';
import AiAssistant from './components/AiAssistant';
import AuthScreen from './components/AuthScreen';
import KycScreen from './components/KycScreen';
import AccountScreen from './components/AccountScreen';
import MiniCart from './components/MiniCart';
import { getMarketInsights, analyzeCustomRequest } from './services/geminiService';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function App() {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showKyc, setShowKyc] = useState(false);

  // App State
  const [currentView, setView] = useState('home'); // 'home', 'categories', 'custom', 'cart', 'dashboard', 'inventory', 'leads'
  const [cart, setCart] = useState<Product[]>([]);
  const [marketSummary, setMarketSummary] = useState<string>('');
  const [customOrderText, setCustomOrderText] = useState('');
  const [customOrderAnalysis, setCustomOrderAnalysis] = useState<{ estimatedWeight: string, suggestedGrade: string } | null>(null);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Load Market Insights on mount
  useEffect(() => {
    const loadInsights = async () => {
      const summary = await getMarketInsights();
      setMarketSummary(summary);
    };
    if (isAuthenticated) {
      loadInsights();
    }
  }, [isAuthenticated]);

  const handleLoginSuccess = (mobile: string) => {
    // Simulating user fetch logic
    // In a real app, we check DB if user exists
    const mockUser: UserProfile = {
        id: 'u1',
        mobile: mobile,
        role: UserRole.BUYER, // Default to Buyer
        businessName: '',
        verificationStatus: VerificationStatus.PENDING
    };
    setUser(mockUser);
    setIsAuthenticated(true);
    setShowKyc(true); // Force KYC on first login for demo
  };

  const handleKycComplete = (kycData: { businessName: string; gst: string; pan: string; address: string }) => {
    if (!user) return;
    setUser({
        ...user,
        businessName: kycData.businessName,
        gstNumber: kycData.gst,
        panNumber: kycData.pan,
        address: kycData.address,
        verificationStatus: VerificationStatus.VERIFIED
    });
    setShowKyc(false);
    setView('home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setView('home');
    setCart([]);
  };

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove: number) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    setOrderPlaced(true);
    setTimeout(() => {
        setCart([]);
        setOrderPlaced(false);
        setView('home');
    }, 2500);
  };

  const handleCustomOrderAnalysis = async () => {
    if(!customOrderText) return;
    const result = await analyzeCustomRequest(customOrderText);
    setCustomOrderAnalysis(result);
  };

  const switchRole = (newRole: UserRole) => {
    if (user) {
      setUser({ ...user, role: newRole });
      setView(newRole === UserRole.BUYER ? 'home' : 'dashboard');
    }
  };

  const cartTotal = cart.reduce((acc, item) => acc + item.pricePerUnit, 0);

  // Helper to format text with bold markers
  const renderFormattedText = (text: string) => {
    if (!text) return <span className="animate-pulse">Analyzing market data...</span>;
    
    const parts = text.split('**');
    return parts.map((part, index) => {
        if (index % 2 === 1) {
            return <strong key={index} className="font-bold text-gray-900">{part}</strong>;
        }
        return <span key={index}>{part}</span>;
    });
  };

  // --- RENDER HELPERS ---

  if (!isAuthenticated) {
    return <AuthScreen onLoginSuccess={handleLoginSuccess} />;
  }

  if (showKyc && user) {
    return <KycScreen role={user.role} onComplete={handleKycComplete} />;
  }

  const role = user?.role || UserRole.BUYER;

  // --- BUYER VIEWS ---

  const renderBuyerHome = () => (
    <div className="pb-32 space-y-6 animate-fade-in">
      {/* Hero / Search */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 rounded-b-3xl shadow-lg text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10"></div>
         <h2 className="text-2xl font-bold mb-2">Find Steel Nearby</h2>
         <p className="text-gray-300 text-sm mb-4">Instant quotes from verified stockists.</p>
         
         <div className="relative">
            <input 
              type="text" 
              placeholder="Search 'MS Sheet 2mm'..."
              className="w-full p-3 pl-10 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 shadow-lg"
            />
            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
         </div>

         {/* Credit Limit Badge (Only for Verified Users) */}
         {user?.verificationStatus === VerificationStatus.VERIFIED ? (
            <div className="mt-6 flex items-center justify-between bg-white/10 p-3 rounded-lg backdrop-blur-sm border border-white/10">
                <div>
                <p className="text-xs text-gray-300">Available Credit Limit</p>
                <p className="text-lg font-bold text-green-400">{CURRENCY_SYMBOL} 5,00,000</p>
                </div>
                <div className="h-8 w-8 bg-green-500/20 rounded-full flex items-center justify-center text-green-400">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
            </div>
         ) : (
            <div className="mt-6 flex items-center justify-between bg-orange-500/20 p-3 rounded-lg backdrop-blur-sm border border-orange-500/30 cursor-pointer" onClick={() => setShowKyc(true)}>
                <div>
                   <p className="text-xs text-orange-200">Verify KYC to unlock Credit</p>
                   <p className="text-sm font-bold text-white">Complete Now →</p>
                </div>
            </div>
         )}
      </div>

      {/* Market Ticker */}
      <div className="px-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
           <div className="flex items-center gap-2 mb-3">
             <span className="relative flex h-3 w-3">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
             </span>
             <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wide">Today's Steel Pulse (AI Generated)</h3>
           </div>
           <p className="text-sm text-gray-700 leading-relaxed mb-3">
             {renderFormattedText(marketSummary)}
           </p>
           <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
              {MOCK_TRENDS.map((t, i) => (
                <div key={i} className={`flex-shrink-0 px-3 py-1 rounded-md border ${t.trend === 'up' ? 'bg-red-50 border-red-100 text-red-600' : t.trend === 'down' ? 'bg-green-50 border-green-100 text-green-600' : 'bg-gray-50 text-gray-600'} text-xs font-medium flex items-center`}>
                  {t.grade}: {CURRENCY_SYMBOL}{t.price}
                  <span className="ml-1">{t.trend === 'up' ? '↑' : t.trend === 'down' ? '↓' : '−'} {Math.abs(t.change)}%</span>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-4">
        <h3 className="text-lg font-bold text-gray-900 mb-3">Categories</h3>
        <div className="grid grid-cols-3 gap-3">
           {CATEGORIES.map(cat => (
             <button key={cat.id} onClick={() => setView('categories')} className="flex flex-col items-center bg-white p-3 rounded-xl shadow-sm border border-gray-100 hover:border-orange-200 transition-colors">
                <span className="text-2xl mb-2">{cat.icon}</span>
                <span className="text-xs font-medium text-gray-700">{cat.name}</span>
             </button>
           ))}
        </div>
      </div>

      {/* Quick Reorder / Trending */}
      <div className="px-4">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-bold text-gray-900">Trending Nearby</h3>
          <button onClick={() => setView('categories')} className="text-xs text-orange-600 font-semibold">View All</button>
        </div>
        <div className="grid grid-cols-2 gap-4">
           {MOCK_PRODUCTS.slice(0, 2).map(p => (
             <ProductCard key={p.id} product={p} role={UserRole.BUYER} onAdd={addToCart} />
           ))}
        </div>
      </div>
    </div>
  );

  const renderCategories = () => (
    <div className="pb-32 px-4 pt-4 space-y-4">
       <h2 className="text-xl font-bold text-gray-900">All Products</h2>
       <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          <button className="bg-gray-900 text-white px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap">All</button>
          {CATEGORIES.map(c => (
             <button key={c.id} className="bg-white text-gray-600 border border-gray-200 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap">{c.name}</button>
          ))}
       </div>
       <div className="grid grid-cols-2 gap-4">
          {MOCK_PRODUCTS.map(p => (
            <ProductCard key={p.id} product={p} role={UserRole.BUYER} onAdd={addToCart} />
          ))}
       </div>
    </div>
  );

  const renderCustomOrder = () => (
    <div className="pb-32 px-4 pt-6">
       <h2 className="text-2xl font-bold text-gray-900 mb-2">Custom Order</h2>
       <p className="text-sm text-gray-500 mb-6">Need specific cuts or dimensions? Upload a sketch or describe it.</p>
       
       <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
             <textarea 
                value={customOrderText}
                onChange={(e) => setCustomOrderText(e.target.value)}
                rows={4} 
                className="w-full p-3 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-orange-500 outline-none"
                placeholder="E.g., 10 pieces of MS Sheet cut to 450mm x 300mm..."
             ></textarea>
          </div>
          
          {/* AI Helper Button */}
          <div className="flex justify-between items-center">
             <button className="text-indigo-600 text-xs font-semibold flex items-center hover:underline">
               <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" /></svg>
               Attach Drawing
             </button>
             <button 
               onClick={handleCustomOrderAnalysis}
               className="bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center"
             >
               <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/></svg>
               Analyze with AI
             </button>
          </div>

          {customOrderAnalysis && (
            <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100">
              <p className="text-xs text-indigo-800 font-semibold mb-1">AI Estimation:</p>
              <div className="flex justify-between text-xs text-indigo-700">
                 <span>Weight: {customOrderAnalysis.estimatedWeight}</span>
                 <span>Grade: {customOrderAnalysis.suggestedGrade}</span>
              </div>
            </div>
          )}

          <button className="w-full bg-orange-600 text-white py-3 rounded-xl font-semibold text-sm shadow-md hover:bg-orange-700 transition-colors">
             Request Quotes
          </button>
       </div>
    </div>
  );

  const renderCart = () => (
     <div className="pb-24 px-4 pt-6">
        <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">My Cart</h2>
            {cart.length > 0 && (
                 <span className="text-xs bg-orange-100 text-orange-800 font-bold px-2 py-1 rounded-full">
                     {cart.length} Items
                 </span>
            )}
        </div>
        {cart.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
             <p>Your cart is empty.</p>
             <button onClick={() => setView('categories')} className="mt-4 text-orange-600 font-medium">Browse Products</button>
          </div>
        ) : (
          <div className="space-y-4">
             {cart.map((item, idx) => (
               <div key={idx} className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm border border-gray-100">
                  <div className="flex items-center gap-3">
                     <img src={item.imageUrl} alt="" className="w-12 h-12 rounded-md object-cover bg-gray-100" />
                     <div>
                        <h4 className="font-semibold text-sm text-gray-900 line-clamp-1">{item.name}</h4>
                        <p className="text-xs text-gray-500">{item.traderName}</p>
                     </div>
                  </div>
                  <div className="flex items-center gap-3">
                     <p className="font-bold text-gray-900">{CURRENCY_SYMBOL}{item.pricePerUnit}</p>
                     <button 
                        onClick={() => removeFromCart(idx)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                     >
                         <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                     </button>
                  </div>
               </div>
             ))}
             
             <div className="border-t border-gray-200 pt-4 mt-4 bg-white p-4 rounded-xl shadow-sm">
                <div className="flex justify-between items-center mb-2">
                   <span className="text-gray-600 text-sm">Total</span>
                   <span className="text-xl font-bold text-gray-900">
                      {CURRENCY_SYMBOL}{cartTotal}
                   </span>
                </div>
                
                {/* Credit option depends on Verification */}
                {user?.verificationStatus === VerificationStatus.VERIFIED ? (
                    <div className="bg-green-50 p-3 rounded-lg mb-4 flex items-start border border-green-100">
                        <input type="checkbox" className="mt-1 mr-2 h-4 w-4 text-green-600 focus:ring-green-500 rounded border-green-300" defaultChecked />
                        <div>
                            <p className="text-sm font-bold text-green-800">Use Credit Line</p>
                            <p className="text-xs text-green-600">Pay in 30 days at 1.2% interest</p>
                        </div>
                    </div>
                ) : (
                    <div className="bg-gray-100 p-3 rounded-lg mb-4 flex items-start opacity-70">
                        <div className="text-gray-500">
                            <p className="text-sm font-medium">Credit Unavailable</p>
                            <p className="text-xs">Complete KYC to unlock BNPL.</p>
                        </div>
                    </div>
                )}
                
                <button 
                  onClick={handlePlaceOrder}
                  className="w-full bg-gray-900 hover:bg-gray-800 transition-colors text-white py-4 rounded-xl font-bold shadow-lg active:scale-95 flex justify-center items-center"
                >
                   <span>Place Order</span>
                   <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
             </div>
          </div>
        )}
     </div>
  );

  // --- TRADER VIEWS ---

  const renderTraderDashboard = () => {
    const data = [
      { name: 'Sold', value: 400 },
      { name: 'In Stock', value: 300 },
      { name: 'Reserved', value: 100 },
    ];
    const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];
    const salesData = [
        {name: 'Mon', sales: 4000},
        {name: 'Tue', sales: 3000},
        {name: 'Wed', sales: 5000},
        {name: 'Thu', sales: 2780},
        {name: 'Fri', sales: 6890},
    ];

    return (
      <div className="pb-24 px-4 pt-6 space-y-6">
         <div className="flex justify-between items-center">
           <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
           {user?.verificationStatus === VerificationStatus.VERIFIED && (
               <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-md flex items-center">
                 <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                 Verified Trader
               </span>
           )}
         </div>

         {/* Stats Grid */}
         <div className="grid grid-cols-2 gap-3">
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
               <p className="text-xs text-gray-500">Today's Revenue</p>
               <p className="text-lg font-bold text-gray-900 mt-1">{CURRENCY_SYMBOL} 1.2L</p>
               <span className="text-[10px] text-green-600 font-medium">+12% vs yesterday</span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
               <p className="text-xs text-gray-500">Pending Orders</p>
               <p className="text-lg font-bold text-gray-900 mt-1">8</p>
               <span className="text-[10px] text-orange-600 font-medium">Action Required</span>
            </div>
         </div>

         {/* Charts */}
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-gray-800 mb-4">Inventory Health</h3>
            <div className="h-48">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={data}
                     cx="50%"
                     cy="50%"
                     innerRadius={40}
                     outerRadius={60}
                     fill="#8884d8"
                     paddingAngle={5}
                     dataKey="value"
                   >
                     {data.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                     ))}
                   </Pie>
                   <Tooltip />
                 </PieChart>
               </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 text-xs text-gray-500">
               <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-blue-500 mr-1"></span>Sold</div>
               <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-teal-400 mr-1"></span>Stock</div>
               <div className="flex items-center"><span className="w-2 h-2 rounded-full bg-yellow-400 mr-1"></span>Reserved</div>
            </div>
         </div>

         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-gray-800 mb-4">Weekly Sales Trend</h3>
            <div className="h-48">
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{fontSize: 10}} />
                    <YAxis tick={{fontSize: 10}} />
                    <Tooltip />
                    <Line type="monotone" dataKey="sales" stroke="#f97316" strokeWidth={2} dot={false} />
                 </LineChart>
               </ResponsiveContainer>
            </div>
         </div>
      </div>
    );
  };

  const renderTraderInventory = () => (
    <div className="pb-24 px-4 pt-6">
       <div className="flex justify-between items-center mb-6">
         <h2 className="text-2xl font-bold text-gray-900">Inventory</h2>
         <button className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-md flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Stock
         </button>
       </div>
       
       <div className="space-y-3">
          {MOCK_PRODUCTS.map(p => (
            <div key={p.id} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex justify-between">
               <div className="flex gap-3">
                  <img src={p.imageUrl} alt="" className="w-16 h-16 rounded-lg object-cover bg-gray-100"/>
                  <div>
                     <h4 className="font-semibold text-gray-900 text-sm">{p.name}</h4>
                     <p className="text-xs text-gray-500 mt-1">Stock: {p.stock} {p.unit}</p>
                     <p className="text-xs text-gray-500">Price: {CURRENCY_SYMBOL}{p.pricePerUnit}</p>
                  </div>
               </div>
               <div className="flex flex-col justify-between items-end">
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded-full">Active</span>
                  <button className="text-blue-600 text-xs font-medium">Edit</button>
               </div>
            </div>
          ))}
       </div>
    </div>
  );

  // --- MAIN RENDER ---
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {orderPlaced && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="bg-white p-8 rounded-3xl shadow-2xl text-center max-w-xs mx-4 transform transition-all scale-100">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Order Placed!</h3>
                <p className="text-gray-500 text-sm leading-relaxed">Your requirement has been sent to <span className="font-bold text-gray-800">Steel City Traders</span>. You will receive a confirmation shortly.</p>
            </div>
        </div>
      )}

      <Header 
        user={user} 
        setRole={(r) => switchRole(r)} 
        cartCount={cart.length} 
        setView={setView} 
      />
      
      <main className="max-w-md mx-auto md:max-w-7xl md:px-4 w-full">
        <div className="md:grid md:grid-cols-1 md:gap-6 pt-2">
          <div className="md:col-span-1 md:bg-white md:rounded-2xl md:shadow-sm md:min-h-[80vh] md:mt-4 md:p-6 relative">
            
            {role === UserRole.BUYER && (
              <>
                {currentView === 'home' && renderBuyerHome()}
                {currentView === 'categories' && renderCategories()}
                {currentView === 'custom' && renderCustomOrder()}
                {currentView === 'cart' && renderCart()}
                {currentView === 'account' && <AccountScreen user={user!} onLogout={handleLogout} />}
                
                {/* Mini Cart Overlay */}
                {currentView !== 'cart' && (
                  <MiniCart count={cart.length} total={cartTotal} onViewCart={() => setView('cart')} />
                )}
              </>
            )}

            {role === UserRole.TRADER && (
              <>
                 {currentView === 'dashboard' && renderTraderDashboard()}
                 {currentView === 'inventory' && renderTraderInventory()}
                 {currentView === 'account' && <AccountScreen user={user!} onLogout={handleLogout} />}
                 {currentView === 'leads' && <div className="p-10 text-center text-gray-500">Leads Inbox Placeholder</div>}
              </>
            )}

          </div>
        </div>
      </main>

      <BottomNav role={role} currentView={currentView} setView={setView} />
      <AiAssistant />
    </div>
  );
}

export default App;
