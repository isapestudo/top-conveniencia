
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { mockChallenges } from '../data/loyalty';
import { Order, Challenge } from '../types';

const OrderItem: React.FC<{ order: Order }> = ({ order }) => (
    <div className="bg-gray-50/50 p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
        <div className="flex justify-between items-start mb-4">
            <div>
                <p className="font-black text-brand-purple group-hover:text-brand-orange transition-colors">Pedido #{order.id.slice(-8)}</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{new Date(order.date).toLocaleString()}</p>
            </div>
            <span className={`px-4 py-1 text-[10px] font-black rounded-full uppercase tracking-widest ${
                order.status === 'Entregue' ? 'bg-green-100 text-green-700' : 
                order.status === 'Pedido Confirmado' ? 'bg-blue-100 text-blue-700' :
                'bg-brand-orange/10 text-brand-orange'
            }`}>
                {order.status}
            </span>
        </div>
        <div className="space-y-2 mb-4">
            {order.items.map(item => (
                <div key={item.id} className="flex justify-between text-xs">
                    <span className="text-gray-500 font-bold">{item.quantity}x {item.name}</span>
                    <span className="text-gray-300">R$ {(item.price * item.quantity).toFixed(2)}</span>
                </div>
            ))}
        </div>
        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
            <span className="text-[10px] text-gray-300 font-black uppercase tracking-tighter">{order.deliveryType === 'delivery' ? 'Delivery' : 'Retirada'}</span>
            <p className="font-black text-lg text-gray-900">R$ {order.total.toFixed(2)}</p>
        </div>
    </div>
);

const QuickActionBtn: React.FC<{ to: string, label: string, icon: React.ReactNode, color: string }> = ({ to, label, icon, color }) => (
    <Link to={to} className="flex flex-col items-center gap-2 min-w-[70px]">
        <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center text-white shadow-lg shadow-black/5 active:scale-90 transition-transform`}>
            {icon}
        </div>
        <span className="text-[10px] font-black uppercase text-gray-400 tracking-tighter text-center">{label}</span>
    </Link>
);

const AdminCard: React.FC<{ to: string, title: string, desc: string, icon: React.ReactNode }> = ({ to, title, desc, icon }) => (
    <Link to={to} className="group bg-white p-6 rounded-3xl border border-gray-100 hover:border-brand-purple shadow-sm hover:shadow-xl transition-all flex flex-col items-center text-center">
        <div className="mb-4 p-4 bg-brand-purple/5 rounded-2xl text-brand-purple group-hover:scale-110 group-hover:bg-brand-purple group-hover:text-white transition-all">
            {icon}
        </div>
        <h3 className="font-black text-gray-800 mb-1 uppercase text-xs tracking-tighter">{title}</h3>
        <p className="text-[10px] text-gray-400 leading-tight font-bold uppercase">{desc}</p>
    </Link>
);

const ProfilePage: React.FC = () => {
    const { user, logout } = useAuth();
    const { orders } = useOrders();
    const location = useLocation();
    const [showSuccessBanner, setShowSuccessBanner] = useState(false);
    const [activeTab, setActiveTab] = useState<'personal' | 'admin'>(user?.role === 'admin' ? 'admin' : 'personal');

    useEffect(() => {
        if (location.state?.orderSuccess) {
            setShowSuccessBanner(true);
            const timer = setTimeout(() => setShowSuccessBanner(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [location]);

    if (!user) {
        return <div className="py-20 text-center font-bold text-brand-purple animate-pulse">Carregando sua Central Top...</div>;
    }
    
    const userOrders = orders.filter(o => o.userId === user.id);

    return (
        <div className="pb-12 max-w-7xl mx-auto px-2 sm:px-4">
            {showSuccessBanner && (
                <div className="mb-6 bg-green-500 text-white p-4 rounded-xl shadow-lg flex items-center justify-between animate-bounce">
                    <div className="flex items-center gap-3">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <div>
                            <p className="font-black text-lg">Sucesso!</p>
                            <p className="text-sm opacity-90">Pedido confirmado e sincronizado.</p>
                        </div>
                    </div>
                    <button onClick={() => setShowSuccessBanner(false)} className="text-white hover:opacity-75">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                </div>
            )}

            <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100 mb-8 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/5 rounded-bl-full pointer-events-none"></div>
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-brand-purple rounded-2xl md:rounded-3xl flex items-center justify-center text-white text-2xl md:text-3xl font-black shadow-lg">
                            {user.name.charAt(0)}
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-2xl md:text-4xl font-black text-gray-800 tracking-tighter">Olá, {user.name.split(' ')[0]}</h1>
                                {user.role === 'admin' && (
                                    <span className="bg-brand-orange text-white text-[8px] md:text-[10px] px-2 py-0.5 rounded-md font-black uppercase tracking-widest">Admin</span>
                                )}
                            </div>
                            <p className="text-[10px] md:text-xs text-gray-400 font-black uppercase tracking-widest">Conta {user.role === 'admin' ? 'Administrador Top' : 'Cliente VIP'}</p>
                        </div>
                    </div>
                    <button onClick={logout} className="bg-gray-50 text-gray-400 px-6 py-3 rounded-xl font-bold hover:bg-red-50 hover:text-red-600 transition-all text-sm">
                        Sair da Conta
                    </button>
                </div>

                <div className="md:hidden mt-8 pt-6 border-t border-gray-50 overflow-x-auto custom-scrollbar-hide">
                    <div className="flex gap-6 min-w-max pb-2">
                        {user.role === 'admin' ? (
                            <>
                                <QuickActionBtn 
                                    to="/admin/orders" 
                                    label="Pedidos" 
                                    color="bg-blue-500/80" 
                                    icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>} 
                                />
                                <QuickActionBtn 
                                    to="/admin/products" 
                                    label="Estoque" 
                                    color="bg-brand-purple/80" 
                                    icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>} 
                                />
                                <QuickActionBtn 
                                    to="/admin/reports" 
                                    label="Vendas" 
                                    color="bg-brand-orange/80" 
                                    icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>} 
                                />
                                <QuickActionBtn 
                                    to="/admin/settings" 
                                    label="Ajustes" 
                                    color="bg-gray-400" 
                                    icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path></svg>} 
                                />
                                <button onClick={logout} className="flex flex-col items-center gap-2 min-w-[70px]">
                                    <div className="w-12 h-12 bg-red-50 text-red-400 rounded-2xl flex items-center justify-center">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                                    </div>
                                    <span className="text-[10px] font-black uppercase text-gray-300 tracking-tighter">Sair</span>
                                </button>
                            </>
                        ) : (
                            <>
                                <QuickActionBtn 
                                    to="/products" 
                                    label="Comprar" 
                                    color="bg-brand-purple/80" 
                                    icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>} 
                                />
                                <div className="flex flex-col items-center gap-2 min-w-[70px]" onClick={() => setActiveTab('personal')}>
                                    <div className="w-12 h-12 bg-blue-500/80 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/10">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                                    </div>
                                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-tighter">Pedidos</span>
                                </div>
                                <div className="flex flex-col items-center gap-2 min-w-[70px]">
                                    <div className="w-12 h-12 bg-brand-orange/80 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-brand-orange/10">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"></path></svg>
                                    </div>
                                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-tighter">Pontos</span>
                                </div>
                                <button onClick={logout} className="flex flex-col items-center gap-2 min-w-[70px]">
                                    <div className="w-12 h-12 bg-red-50 text-red-400 rounded-2xl flex items-center justify-center">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                                    </div>
                                    <span className="text-[10px] font-black uppercase text-gray-400 tracking-tighter">Sair</span>
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {user.role === 'admin' && (
                <div className="flex p-1 bg-gray-50 rounded-2xl mb-8 w-full max-w-md mx-auto sm:mx-0 border border-gray-100">
                    <button 
                        onClick={() => setActiveTab('admin')}
                        className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'admin' ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-300 hover:text-brand-purple'}`}
                    >
                        Gestão Loja
                    </button>
                    <button 
                        onClick={() => setActiveTab('personal')}
                        className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${activeTab === 'personal' ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-300 hover:text-brand-purple'}`}
                    >
                        Minha Conta
                    </button>
                </div>
            )}

            {activeTab === 'admin' && user.role === 'admin' ? (
                <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        <AdminCard to="/admin/products" title="Estoque" desc="Produtos" icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>} />
                        <AdminCard to="/admin/orders" title="Pedidos" desc="Entregas" icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>} />
                        <AdminCard to="/admin/loyalty" title="Fidelidade" desc="Regras" icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>} />
                        <AdminCard to="/admin/reports" title="Vendas" desc="Métricas" icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>} />
                        <AdminCard to="/admin/settings" title="Loja" desc="Ajustes" icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path></svg>} />
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl overflow-hidden relative">
                         <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/5 rounded-bl-full"></div>
                         <h2 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-3">
                            <span className="p-2 bg-brand-orange/5 rounded-xl text-brand-orange font-black text-[10px] uppercase tracking-widest">Dashboard</span>
                            Resumo Financeiro
                         </h2>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                             <div className="p-6 bg-gray-50/50 rounded-2xl border border-gray-100">
                                 <p className="text-gray-300 font-black text-[9px] uppercase tracking-widest mb-2">Faturamento</p>
                                 <p className="text-3xl font-black text-gray-800">R$ {orders.reduce((acc, o) => acc + o.total, 0).toLocaleString()}</p>
                             </div>
                             <div className="p-6 bg-gray-50/50 rounded-2xl border border-gray-100">
                                 <p className="text-gray-300 font-black text-[9px] uppercase tracking-widest mb-2">Pedidos</p>
                                 <p className="text-3xl font-black text-gray-800">{orders.length}</p>
                             </div>
                             <div className="p-6 bg-gray-50/50 rounded-2xl border border-gray-100">
                                 <p className="text-gray-300 font-black text-[9px] uppercase tracking-widest mb-2">Ticket Médio</p>
                                 <p className="text-3xl font-black text-gray-800">R$ {orders.length > 0 ? (orders.reduce((acc, o) => acc + o.total, 0) / orders.length).toFixed(2) : '0.00'}</p>
                             </div>
                         </div>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                            <h2 className="text-lg font-black text-gray-800 mb-6 flex items-center gap-2">
                                <span className="w-1.5 h-5 bg-brand-purple rounded-full"></span>
                                Meus Dados
                            </h2>
                            <div className="space-y-4 text-xs">
                                <div>
                                    <p className="text-gray-300 font-black uppercase text-[9px] tracking-widest">WhatsApp</p>
                                    <p className="text-gray-600 font-bold">{user.phone}</p>
                                </div>
                                <div>
                                    <p className="text-gray-300 font-black uppercase text-[9px] tracking-widest">Endereço Principal</p>
                                    <p className="text-gray-600 font-bold leading-relaxed">{user.address}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-brand-purple text-white p-8 rounded-3xl shadow-xl text-center relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-150 transition-transform">
                                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                            </div>
                            <h2 className="text-xs font-black uppercase tracking-widest mb-1 relative z-10 opacity-70">Saldo de Pontos</h2>
                            <p className="text-5xl font-black mb-2 relative z-10">{user.loyaltyPoints.toLocaleString()}</p>
                            <p className="text-[10px] opacity-50 font-black uppercase tracking-widest relative z-10">Clube Top Fidelidade</p>
                        </div>

                        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                            <h2 className="text-lg font-black text-gray-800 mb-6">Desafios</h2>
                            <div className="space-y-4">
                                {mockChallenges.map(challenge => (
                                    <div key={challenge.id} className={`p-4 rounded-2xl border transition-all ${challenge.isCompleted ? 'bg-green-50/50 border-green-100' : 'bg-gray-50/50 border-gray-100'}`}>
                                        <p className="font-black text-xs uppercase tracking-tighter text-gray-700">{challenge.title}</p>
                                        <p className="text-[9px] text-gray-400 font-bold mt-1 uppercase tracking-widest">+{challenge.points} pontos</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 min-h-[500px]">
                            <h2 className="text-2xl font-black text-gray-800 mb-8 flex items-center justify-between">
                                Histórico
                                <span className="text-[10px] bg-gray-50 text-gray-300 px-3 py-1 rounded-full font-black uppercase tracking-widest">{userOrders.length} pedidos</span>
                            </h2>
                            <div className="space-y-4">
                                {userOrders.length > 0 ? (
                                    userOrders.map(order => <OrderItem key={order.id} order={order} />)
                                ) : (
                                    <div className="py-20 text-center">
                                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <svg className="w-8 h-8 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
                                        </div>
                                        <p className="text-gray-300 font-black uppercase text-xs tracking-widest">Nenhum pedido ainda.</p>
                                        <Link to="/products" className="text-brand-purple font-black mt-4 inline-block hover:underline text-xs">ABRIR LOJA &rarr;</Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfilePage;
