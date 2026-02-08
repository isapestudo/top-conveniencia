
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import QuantitySelector from '../components/QuantitySelector';

const TrashIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

const CartPage: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, total, clearCart } = useCart();
  const { user } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const lSettings = settings.loyalty;
  const canGetDiscount = user && (user.loyaltyPoints >= lSettings.requiredPoints || user.totalSpent >= lSettings.requiredSpent);
  const isDiscountApplied = total >= lSettings.minPurchase && canGetDiscount;
  const discountAmount = isDiscountApplied ? total * (lSettings.percentage / 100) : 0;
  const finalTotal = total - discountAmount;

  const handleCheckout = () => {
    if (user) {
        navigate('/checkout');
    } else {
        navigate('/login');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 animate-in fade-in duration-500">
        <h1 className="text-4xl font-black text-brand-purple tracking-tighter uppercase mb-4">Carrinho Vazio</h1>
        <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-8">Parece que você ainda não escolheu seus produtos.</p>
        <Link to="/products" className="bg-brand-purple text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-purple-800 transition-all shadow-xl shadow-brand-purple/20">
          Voltar para a Loja
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <h1 className="text-4xl font-black text-brand-purple mb-10 uppercase tracking-tighter">Meu Carrinho</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white p-2 rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
            {cart.map(item => (
                <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between p-6 border-b last:border-b-0 border-gray-50 group">
                <div className="flex items-center mb-4 sm:mb-0">
                    <img src={item.imageUrl} alt={item.name} className="w-20 h-20 rounded-2xl object-cover mr-6 border border-gray-100 group-hover:scale-105 transition-transform" />
                    <div>
                    <h3 className="font-black text-gray-800 uppercase text-sm tracking-tighter">{item.name}</h3>
                    <p className="text-[10px] font-black text-brand-purple bg-purple-50 inline-block px-2 py-0.5 rounded-lg uppercase mt-1">R$ {item.price.toFixed(2)}</p>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <QuantitySelector 
                    quantity={item.quantity} 
                    onQuantityChange={(newQuantity) => updateQuantity(item.id, newQuantity)}
                    stock={item.stock} 
                    />
                    <p className="font-black text-gray-900 w-24 text-right">R$ {(item.price * item.quantity).toFixed(2)}</p>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500 p-2 rounded-xl hover:bg-red-50 transition-all">
                    <TrashIcon className="w-6 h-6" />
                    </button>
                </div>
                </div>
            ))}
          </div>
          <button onClick={clearCart} className="text-[10px] font-black text-gray-400 hover:text-red-500 uppercase tracking-widest px-4 py-2 transition-colors">
            &times; Esvaziar Carrinho
          </button>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl sticky top-24 border border-gray-100 space-y-6">
            <h2 className="text-2xl font-black text-gray-950 border-b border-gray-50 pb-4 uppercase tracking-tighter">Resumo</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-bold text-gray-400">
                <span>SUBTOTAL</span>
                <span className="text-gray-800">R$ {total.toFixed(2)}</span>
              </div>
              {isDiscountApplied && (
                <div className="flex justify-between text-xs font-black text-green-600 bg-green-50 p-3 rounded-xl border border-green-100">
                  <span>DESCONTO FIDELIDADE ({lSettings.percentage}%)</span>
                  <span>- R$ {discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-2xl font-black pt-4 border-t border-gray-100 text-gray-950">
                <span>TOTAL</span>
                <span>R$ {finalTotal.toFixed(2)}</span>
              </div>
            </div>
            
            {isDiscountApplied ? (
                <div className="bg-brand-purple/5 p-4 rounded-2xl border border-brand-purple/10">
                    <p className="text-[9px] font-black text-brand-purple uppercase tracking-widest text-center">🎉 Parabéns! Desconto VIP aplicado automaticamente.</p>
                </div>
            ) : canGetDiscount && (
                <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100">
                    <p className="text-[9px] font-black text-brand-orange uppercase tracking-widest text-center">Falta R$ {(lSettings.minPurchase - total).toFixed(2)} para liberar seu desconto VIP!</p>
                </div>
            )}

            <button 
              onClick={handleCheckout}
              className="w-full bg-brand-orange text-white py-5 rounded-2xl font-black text-lg hover:bg-orange-600 transition-all shadow-xl shadow-orange-100 active:scale-95 transform">
              {user ? 'FECHAR PEDIDO' : 'LOGIN PARA COMPRAR'}
            </button>
            <Link to="/products" className="block text-center text-[10px] font-black text-gray-300 uppercase tracking-widest hover:text-brand-purple transition-colors">
                Continuar Comprando
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
