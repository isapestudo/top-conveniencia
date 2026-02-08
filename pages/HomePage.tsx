import MinhaImagem from "../assets/loja.jpg";
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import AddToCartModal from "../components/AddToCartModal";
import { Product } from "../types";
import { useCart } from "../context/CartContext";
import { useSettings } from "../context/SettingsContext";
import { useProducts } from "../context/ProductContext";
import SkeletonLoader from "../components/SkeletonLoader";

const HomePage: React.FC = () => {
  const { products } = useProducts();
  const { settings } = useSettings();
  const [isLoading, setIsLoading] = useState(true);

  const featuredProducts = [...products].reverse().slice(0, 4);
  const productCategories = settings.categories;

  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [modalData, setModalData] = useState<{ product: Product, quantity: number } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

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
    <div className="space-y-12 pb-12 animate-in fade-in duration-700">
      {modalData && (
        <AddToCartModal
          product={modalData.product}
          quantity={modalData.quantity}
          onClose={closeModal}
          onGoToCart={goToCart}
        />
      )}

      {/* Hero Section */}
      <section className="relative bg-brand-purple text-white rounded-3xl p-8 md:p-20 overflow-hidden shadow-2xl min-h-[450px] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-purple to-purple-900 opacity-90"></div>
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg width="100%" height="100%">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 text-center md:text-left space-y-6 w-full max-w-3xl">
          <h1 className="text-4xl md:text-7xl font-black leading-tight tracking-tighter">
            Sua conveniência <br />
            <span className="text-brand-orange italic drop-shadow-sm">
              a um toque!
            </span>
          </h1>
          <p className="text-lg md:text-2xl opacity-90 font-medium max-w-xl">
            Os melhores produtos entregues onde você estiver ou prontos para retirada rápida.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              to="/products"
              className="bg-brand-orange text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-orange-600 transition-all shadow-xl hover:scale-105 active:scale-95 text-center"
            >
              Comprar Agora
            </Link>
            <Link
              to="/contact"
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-2xl font-black text-lg hover:bg-white/20 transition-all text-center"
            >
              Localização
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <div className="flex items-center justify-between mb-6 px-1">
          <h2 className="text-2xl md:text-3xl font-black text-gray-900">
            Categorias
          </h2>
          <Link
            to="/products"
            className="text-brand-orange font-bold text-sm uppercase tracking-widest hover:underline"
          >
            Ver Tudo →
          </Link>
        </div>

        <div className="flex overflow-x-auto gap-4 pb-4 custom-scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          {productCategories.map((category) => (
            <Link
              key={category}
              to={`/products?category=${category}`}
              className="flex-shrink-0 bg-white text-gray-800 px-8 py-5 rounded-2xl shadow-sm border border-gray-100 hover:border-brand-orange hover:shadow-md transition-all font-black text-xs uppercase tracking-widest"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section>
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 px-1">
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-1 md:mb-0">
            Novidades
          </h2>
          <p className="text-gray-500 text-sm font-medium">
            Os últimos itens que chegaram em nossa prateleira
          </p>
        </div>

        {isLoading ? (
          <SkeletonLoader count={4} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 px-1">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))
            ) : (
              <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-bold">
                  Nenhum produto cadastrado no momento.
                </p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Visite a Loja */}
<section className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100">
  <div className="grid grid-cols-1 lg:grid-cols-2">

    {/* COLUNA ESQUERDA */}
    <div className="p-8 md:p-16 space-y-8">
      <span className="bg-brand-orange/10 text-brand-orange px-4 py-1.5 rounded-xl font-black uppercase tracking-widest text-[10px]">
        Visite nossa Unidade
      </span>

      <h2 className="text-3xl md:text-5xl font-black text-gray-950 leading-tight">
        Venha retirar <br /> pessoalmente!
      </h2>

      <p className="text-gray-600 font-medium">
        Seg a Sáb: 08h às 23h
      </p>

      <div className="bg-purple-50 p-6 rounded-2xl border border-brand-purple/10">
        <p className="text-brand-purple/60 text-[10px] font-black uppercase tracking-widest mb-1">
          Endereço
        </p>
        <p className="text-lg font-black text-gray-950 leading-tight">
          {settings.address}
        </p>
      </div>

      <a
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          settings.address
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center bg-gray-900 text-white px-8 py-5 rounded-2xl font-black text-lg hover:bg-black transition-all shadow-lg active:scale-95"
      >
        Ver no Google Maps
      </a>
    </div>

    {/* COLUNA DIREITA */}
    <div className="flex justify-center items-center p-8">
      <img
        src={MinhaImagem}
        alt="Top Conveniência"
        className="w-full max-w-md rounded-2xl shadow-xl"
      />
    </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;