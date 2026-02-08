
import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import QuantitySelector from '../components/QuantitySelector';
import AddToCartModal from '../components/AddToCartModal';
import { Product } from '../types';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products } = useProducts();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [modalData, setModalData] = useState<{ product: Product, quantity: number } | null>(null);

  if (!product) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold text-gray-800">Produto não encontrado</h1>
        <p className="text-gray-500 mt-2 mb-6">O item que você procura pode ter sido removido ou o link está incorreto.</p>
        <Link to="/products" className="bg-brand-purple text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-800 transition-colors">
          Voltar para a Loja
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!user) {
      navigate('/login', { state: { message: 'Faça login para adicionar produtos ao carrinho.' } });
      return;
    }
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
    <div className="max-w-6xl mx-auto">
      {modalData && (
        <AddToCartModal 
          product={modalData.product} 
          quantity={modalData.quantity} 
          onClose={closeModal} 
          onGoToCart={goToCart} 
        />
      )}

      <nav className="mb-8 text-sm">
        <ol className="flex text-gray-500 gap-2">
          <li><Link to="/" className="hover:text-brand-purple">Home</Link></li>
          <li>/</li>
          <li><Link to="/products" className="hover:text-brand-purple">Produtos</Link></li>
          <li>/</li>
          <li className="font-bold text-gray-800 truncate">{product.name}</li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 rounded-xl shadow-lg">
        {/* Product Image */}
        <div className="rounded-lg overflow-hidden border">
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500" 
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center">
          <span className="text-brand-purple font-bold uppercase tracking-wider text-sm mb-2">{product.category}</span>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
          
          <p className="text-3xl font-bold text-brand-purple mb-6">R$ {product.price.toFixed(2)}</p>
          
          <div className="prose prose-sm text-gray-600 mb-8">
            <p>{product.description}</p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="font-bold text-gray-700">Quantidade:</span>
              <QuantitySelector 
                quantity={quantity} 
                onQuantityChange={setQuantity} 
                stock={product.stock} 
              />
              <span className="text-sm text-gray-500">{product.stock} unidades disponíveis</span>
            </div>

            <button 
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className={`w-full py-4 rounded-xl font-bold text-xl transition-all shadow-md ${
                product.stock > 0 
                ? 'bg-brand-orange text-white hover:bg-orange-600 hover:shadow-lg' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {product.stock > 0 ? 'Adicionar ao Carrinho' : 'Fora de Estoque'}
            </button>
          </div>

          {/* Features / Benefits */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t pt-8">
            <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-5 h-5 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Entrega Rápida
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-5 h-5 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Produtos Frescos
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-5 h-5 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Pagamento Seguro
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-5 h-5 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                Atendimento VIP
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
