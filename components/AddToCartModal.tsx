
import React from 'react';
import { Product } from '../types';

interface AddToCartModalProps {
  product: Product;
  quantity: number;
  onClose: () => void;
  onGoToCart: () => void;
}

const CheckIcon = () => (
    <svg className="w-12 h-12 text-green-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
);

const AddToCartModal: React.FC<AddToCartModalProps> = ({ product, quantity, onClose, onGoToCart }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-sm text-center">
        <CheckIcon />
        <h2 className="text-2xl font-bold text-gray-800 mt-4 mb-2">Produto adicionado!</h2>
        <div className="bg-gray-50 p-4 rounded-md my-4 flex items-center gap-4">
            <img src={product.imageUrl} alt={product.name} className="w-16 h-16 rounded-md object-cover" />
            <div className="text-left">
                <p className="font-semibold">{product.name}</p>
                <p className="text-gray-600">Quantidade: {quantity}</p>
                <p className="font-bold text-brand-purple">Subtotal: R$ {(product.price * quantity).toFixed(2)}</p>
            </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button
                onClick={onClose}
                className="w-full px-4 py-3 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
            >
                Continuar Comprando
            </button>
            <button
                onClick={onGoToCart}
                className="w-full px-4 py-3 bg-brand-orange text-white rounded-lg font-semibold hover:bg-orange-600 transition-colors"
            >
                Ir para o Carrinho
            </button>
        </div>
      </div>
    </div>
  );
};

export default AddToCartModal;
