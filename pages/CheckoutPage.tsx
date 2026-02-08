
import React, { useState, useMemo, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useSettings } from '../context/SettingsContext';
import { useNavigate } from 'react-router-dom';
import { Order, OrderStatus } from '../types';

const PixIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.001 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm4.332 17.514l-4.332 2.503-4.332-2.503v-5.006l4.332-2.503 4.332 2.503v5.006zm-4.332-6.526l-3.466 2.002v4.004l3.466 2.002 3.466-2.002v-4.004l-3.466-2.002z"/>
    </svg>
);

const CashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const CardDeliveryIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const CheckoutPage: React.FC = () => {
  const { cart, total, clearCart } = useCart();
  const { user, updateUser } = useAuth();
  const { addOrder } = useOrders();
  const { settings } = useSettings();
  const navigate = useNavigate();

  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState('pix'); 
  const [deliveryNeighborhoodId, setDeliveryNeighborhoodId] = useState(user?.neighborhood || '');
  const [changeFor, setChangeFor] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSubMethod, setPaymentSubMethod] = useState<'card' | 'cash'>('card');
  
  const lSettings = settings.loyalty;
  const selectedNeighborhood = settings.neighborhoods.find(n => n.name === deliveryNeighborhoodId || n.id === deliveryNeighborhoodId);
  const deliveryFee = deliveryType === 'delivery' ? (selectedNeighborhood?.fee || 0) : 0;

  const canGetDiscount = user && (user.loyaltyPoints >= lSettings.requiredPoints || user.totalSpent >= lSettings.requiredSpent);
  const isDiscountApplied = total >= lSettings.minPurchase && canGetDiscount;
  const discountAmount = isDiscountApplied ? total * (lSettings.percentage / 100) : 0;
  const finalTotal = total - discountAmount + deliveryFee;

  const isStoreOpen = useMemo(() => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTimeInMinutes = hours * 60 + minutes;
    const openingTime = 10 * 60;
    const closingTimeDelivery = 22 * 60 + 30;
    const closingTimePickup = 23 * 60;
    return deliveryType === 'delivery' 
        ? (currentTimeInMinutes >= openingTime && currentTimeInMinutes < closingTimeDelivery)
        : (currentTimeInMinutes >= openingTime && currentTimeInMinutes < closingTimePickup);
  }, [deliveryType]);

  const handlePlaceOrder = async () => {
    if (!user) return;
    if (!isStoreOpen) {
        alert('Loja Fechada! Tente novamente no horário comercial.');
        return;
    }
    if (deliveryType === 'delivery' && !deliveryNeighborhoodId) {
        alert('Por favor, selecione seu bairro para entrega.');
        return;
    }
    if (paymentMethod === 'on_delivery' && paymentSubMethod === 'cash') {
        if (Number(changeFor) > 0 && Number(changeFor) < finalTotal) {
            alert(`O valor para troco deve ser maior que R$ ${finalTotal.toFixed(2)}`);
            return;
        }
    }

    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      userId: user.id,
      items: [...cart],
      total: finalTotal,
      status: OrderStatus.Confirmed,
      date: new Date().toISOString(),
      deliveryType: deliveryType,
      deliveryFee: deliveryFee,
      address: deliveryType === 'delivery' ? user.address : 'Retirada na Loja',
      neighborhood: selectedNeighborhood?.name,
      paymentMethod: paymentMethod === 'pix' ? 'Pix' : (paymentSubMethod === 'cash' ? 'Dinheiro' : 'Cartão na Entrega'),
      changeFor: (paymentMethod === 'on_delivery' && paymentSubMethod === 'cash' && changeFor) ? Number(changeFor) : undefined,
      discountAmount: discountAmount
    };

    addOrder(newOrder);
    updateUser({ 
        loyaltyPoints: user.loyaltyPoints + Math.floor(total),
        totalSpent: user.totalSpent + total,
        neighborhood: deliveryNeighborhoodId 
    });
    clearCart();

    if (paymentMethod === 'pix' && settings.pixLink) {
        if (window.confirm('Pedido confirmado! Deseja abrir o link de pagamento PIX agora?')) {
            window.open(settings.pixLink, '_blank');
        }
    }

    navigate('/profile', { state: { orderSuccess: true } });
  };

  if (isProcessing) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-6 text-center animate-pulse">
        <div className="w-20 h-20 border-8 border-brand-purple border-t-brand-orange rounded-full animate-spin"></div>
        <h2 className="text-3xl font-black text-brand-purple uppercase tracking-tighter">Sincronizando...</h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 animate-in fade-in duration-500">
      <h1 className="text-4xl font-black text-brand-purple mb-10 text-center uppercase tracking-tighter">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-3 space-y-8">
          
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
            <h2 className="text-2xl font-black mb-6 text-gray-950 flex items-center gap-2">
                <span className="w-2 h-8 bg-brand-orange rounded-full"></span>
                Logística
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <button onClick={() => setDeliveryType('delivery')} className={`p-6 border-4 rounded-3xl text-left transition-all ${deliveryType === 'delivery' ? 'border-brand-purple bg-purple-50' : 'border-gray-50 bg-gray-50'}`}>
                <p className="font-black uppercase tracking-tighter text-gray-950">Delivery</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Entrega em casa</p>
              </button>
              <button onClick={() => setDeliveryType('pickup')} className={`p-6 border-4 rounded-3xl text-left transition-all ${deliveryType === 'pickup' ? 'border-brand-purple bg-purple-50' : 'border-gray-50 bg-gray-50'}`}>
                <p className="font-black uppercase tracking-tighter text-gray-950">Retirada</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Na nossa loja</p>
              </button>
            </div>

            {deliveryType === 'delivery' && (
              <div className="space-y-4 animate-in slide-in-from-top-2">
                <div>
                  <label className="block text-[10px] font-black uppercase text-gray-400 mb-2 ml-1 tracking-widest">Bairro para Entrega</label>
                  <select 
                    value={deliveryNeighborhoodId} 
                    onChange={(e) => setDeliveryNeighborhoodId(e.target.value)}
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl font-black text-gray-950 focus:border-brand-purple outline-none shadow-sm"
                  >
                    <option value="">Selecione...</option>
                    {settings.neighborhoods.map(nb => (
                        <option key={nb.id} value={nb.id}>{nb.name} (+ R$ {nb.fee.toFixed(2)})</option>
                    ))}
                  </select>
                </div>
                <div className="p-6 bg-purple-50/30 rounded-2xl border border-dashed border-purple-100">
                  <p className="text-[9px] font-black uppercase text-brand-purple/40 mb-1 tracking-widest">Seu Endereço Cadastrado</p>
                  <p className="font-black text-gray-800 text-sm leading-tight">{user?.address}</p>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
            <h2 className="text-2xl font-black mb-6 text-gray-950 flex items-center gap-2">
                <span className="w-2 h-8 bg-brand-orange rounded-full"></span>
                Pagamento
            </h2>
            <div className="space-y-4">
              <button onClick={() => setPaymentMethod('pix')} className={`w-full flex items-center justify-between p-5 border-4 rounded-3xl transition-all ${paymentMethod === 'pix' ? 'border-brand-purple bg-purple-50' : 'border-gray-50'}`}>
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-brand-purple text-white rounded-2xl"><PixIcon /></div>
                    <div className="text-left">
                        <p className="text-lg font-black uppercase tracking-tighter text-gray-950">Pix Online</p>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Pague pelo link após confirmar</p>
                    </div>
                </div>
              </button>

              <button onClick={() => setPaymentMethod('on_delivery')} className={`w-full flex flex-col p-5 border-4 rounded-3xl transition-all ${paymentMethod === 'on_delivery' ? 'border-brand-purple bg-purple-50' : 'border-gray-50'}`}>
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-gray-700 text-white rounded-2xl"><CardDeliveryIcon /></div>
                        <div className="text-left">
                            <p className="text-lg font-black uppercase tracking-tighter text-gray-950">Pagar na Entrega</p>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Cartão ou Dinheiro</p>
                        </div>
                    </div>
                </div>

                {paymentMethod === 'on_delivery' && (
                    <div className="mt-6 pt-6 border-t border-gray-100 w-full space-y-4 animate-in slide-in-from-top-2">
                        <div className="flex gap-4">
                            <button onClick={() => setPaymentSubMethod('card')} className={`flex-1 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border-2 transition-all ${paymentSubMethod === 'card' ? 'bg-brand-purple text-white border-brand-purple shadow-lg shadow-brand-purple/20' : 'bg-white text-gray-400 border-gray-100'}`}>
                                Máquina
                            </button>
                            <button onClick={() => setPaymentSubMethod('cash')} className={`flex-1 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest border-2 transition-all ${paymentSubMethod === 'cash' ? 'bg-brand-purple text-white border-brand-purple shadow-lg shadow-brand-purple/20' : 'bg-white text-gray-400 border-gray-100'}`}>
                                Dinheiro
                            </button>
                        </div>

                        {paymentSubMethod === 'cash' && (
                            <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-inner">
                                <label className="block text-[10px] font-black uppercase text-brand-purple/40 mb-1 tracking-widest ml-1">Precisa de troco?</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-gray-300">R$</span>
                                    <input 
                                        type="number" 
                                        value={changeFor}
                                        onChange={(e) => setChangeFor(e.target.value)}
                                        placeholder="Valor total que irá pagar"
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:border-brand-purple outline-none font-black text-gray-950"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl sticky top-24 border-t-8 border-brand-orange space-y-6">
            <h2 className="text-2xl font-black text-gray-950 uppercase tracking-tighter">Resumo Final</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-gray-400 font-bold text-xs"><span>PRODUTOS</span><span>R$ {total.toFixed(2)}</span></div>
              <div className="flex justify-between text-gray-400 font-bold text-xs"><span>ENTREGA</span><span>{deliveryFee > 0 ? `R$ ${deliveryFee.toFixed(2)}` : 'GRÁTIS'}</span></div>
              {isDiscountApplied && <div className="flex justify-between text-green-600 font-black text-xs uppercase bg-green-50 px-3 py-2 rounded-xl"><span>DESCONTO VIP</span><span>- R$ {discountAmount.toFixed(2)}</span></div>}
              <div className="flex justify-between text-3xl font-black pt-6 border-t border-gray-50 text-gray-950">
                <span>TOTAL</span>
                <span>R$ {finalTotal.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={handlePlaceOrder} className={`w-full py-6 rounded-2xl font-black text-xl text-white shadow-xl transition-all uppercase tracking-tighter ${isStoreOpen ? 'bg-brand-orange hover:bg-orange-600 active:scale-95' : 'bg-gray-300 cursor-not-allowed'}`}>
                {isStoreOpen ? 'Confirmar Pedido' : 'Loja Fechada'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
