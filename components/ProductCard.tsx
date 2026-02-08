
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { useAuth } from '../context/AuthContext';
import QuantitySelector from './QuantitySelector';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCartClick = () => {
    if (!user) {
      navigate('/login', { state: { message: 'Faça login para adicionar produtos ao carrinho.' } });
      return;
    }
    onAddToCart(product, quantity);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col justify-between transform hover:-translate-y-1 transition-all duration-300">
      <div>
        <Link to={`/product/${product.id}`}>
          <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
        </Link>
        <div className="p-4">
          <span className="text-[10px] font-black uppercase text-brand-purple bg-purple-100 px-2 py-1 rounded-full">{product.category}</span>
          <h3 className="text-lg font-black my-2 text-gray-900 truncate">{product.name}</h3>
          <p className="text-2xl font-black text-brand-purple">R${product.price.toFixed(2)}</p>
        </div>
      </div>

      <div className="p-4 pt-0 space-y-3">
        <QuantitySelector quantity={quantity} onQuantityChange={setQuantity} stock={product.stock} />
        <button 
          onClick={handleAddToCartClick}
          className="w-full bg-brand-orange text-white px-4 py-3 rounded-lg font-black hover:bg-orange-600 transition-colors shadow-lg active:scale-95 transform"
        >
          Adicionar ao Carrinho
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
