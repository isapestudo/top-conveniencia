
import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import AddToCartModal from '../components/AddToCartModal';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import { useSettings } from '../context/SettingsContext';
import SkeletonLoader from '../components/SkeletonLoader';

const ProductsPage: React.FC = () => {
  const { products } = useProducts();
  const { settings } = useSettings();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState('');
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [modalData, setModalData] = useState<{ product: Product, quantity: number } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const categoryFilter = searchParams.get('category') || 'all';
  const productCategories = ['all', ...settings.categories];
  
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000); 
    return () => clearTimeout(timer);
  }, [categoryFilter, searchTerm, priceFilter]);


  const handleCategoryChange = (category: string) => {
    setSearchParams(category === 'all' ? {} : { category });
  };
  
  const filteredProducts = useMemo(() => {
    return products
      .filter(p => categoryFilter === 'all' || p.category === categoryFilter)
      .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => {
        if (priceFilter === 'asc') return a.price - b.price;
        if (priceFilter === 'desc') return b.price - a.price;
        return 0;
      });
  }, [products, categoryFilter, searchTerm, priceFilter]);
  
  const handleAddToCart = (product: Product, quantity: number) => {
    addToCart(product, quantity);
    setModalData({ product, quantity });
  };

  const closeModal = () => {
    setModalData(null);
  };

  const goToCart = () => {
    setModalData(null);
    navigate('/cart');
  };


  return (
    <div className="animate-in fade-in duration-500">
      {modalData && (
        <AddToCartModal 
          product={modalData.product} 
          quantity={modalData.quantity} 
          onClose={closeModal} 
          onGoToCart={goToCart} 
        />
      )}

      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-brand-purple tracking-tighter uppercase inline-block bg-gradient-to-r from-brand-purple to-purple-400 bg-clip-text text-transparent">
            Nossos Produtos
        </h1>
        <p className="text-gray-400 font-bold text-sm uppercase tracking-widest mt-2">Os melhores itens escolhidos para você</p>
      </div>

      {/* Filters Bar */}
      <div className="bg-gray-50/50 backdrop-blur-sm p-4 rounded-3xl border border-gray-100 shadow-sm mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="w-full md:flex-grow relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </span>
          <input
            type="text"
            placeholder="O QUE VOCÊ ESTÁ PROCURANDO?"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest outline-none focus:border-brand-purple transition-all placeholder-gray-300"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
            <label htmlFor="price-sort" className="hidden lg:block text-[10px] font-black uppercase text-gray-400 tracking-widest">Ordenar por:</label>
            <select
                id="price-sort"
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="flex-grow md:flex-grow-0 p-3 bg-white border border-gray-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-brand-purple outline-none focus:border-brand-purple transition-all cursor-pointer shadow-sm"
            >
                <option value="">Relevância</option>
                <option value="asc">Menor Preço</option>
                <option value="desc">Maior Preço</option>
            </select>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-10">
        {/* Categories Sidebar */}
        <aside className="w-full md:w-1/4">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm sticky top-28">
            <h3 className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-6 px-2">Categorias</h3>
            <ul className="space-y-2">
              {productCategories.map(cat => (
                <li key={cat}>
                  <button
                    onClick={() => handleCategoryChange(cat)}
                    className={`w-full text-left px-5 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                        categoryFilter === cat 
                        ? 'bg-brand-purple text-white shadow-lg shadow-brand-purple/20 translate-x-1' 
                        : 'bg-purple-50/30 text-gray-400 hover:text-brand-purple hover:bg-purple-50/80'
                    }`}
                  >
                    {cat === 'all' ? 'Ver Todas' : cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Products Grid */}
        <main className="w-full md:w-3/4">
            {isLoading ? (
                <SkeletonLoader count={6} />
            ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-200">
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <h2 className="text-2xl font-black text-gray-300 uppercase tracking-tighter">Nenhum produto...</h2>
                    <p className="text-gray-400 text-xs font-bold uppercase mt-2">Tente ajustar sua busca ou categoria.</p>
                </div>
            )}
        </main>
      </div>
    </div>
  );
};

export default ProductsPage;
