
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import ShoppingCartIcon from './icons/ShoppingCartIcon';
import UserIcon from './icons/UserIcon';
import Logo from './icons/Logo';

const Header: React.FC = () => {
  const { itemCount } = useCart();
  const { user } = useAuth();
  const { settings } = useSettings();

  return (
    <header className="bg-brand-purple text-white shadow-lg sticky top-0 z-50 border-b border-white/10 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 py-2 flex justify-between items-center h-16 md:h-20">
        {/* BRAND SECTION */}
        <Link 
          to="/" 
          className="flex items-center group transition-all transform active:scale-95"
          title="Voltar para o Início"
        >
          <Logo className="h-12 md:h-16 w-auto" />
        </Link>

        {/* WEB NAVIGATION - Oculta no Mobile */}
        <nav className="hidden lg:flex items-center space-x-10">
          <Link to="/" className="hover:text-brand-orange transition-colors font-black text-xs uppercase tracking-widest">Home</Link>
          <Link to="/products" className="hover:text-brand-orange transition-colors font-black text-xs uppercase tracking-widest">Produtos</Link>
          <Link to="/contact" className="hover:text-brand-orange transition-colors font-black text-xs uppercase tracking-widest">Contato</Link>
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center space-x-2 md:space-x-6">
          {/* Carrinho (Sempre visível para confirmação rápida) */}
          <Link to="/cart" className="relative p-2 rounded-xl hover:bg-white/10 transition-all active:scale-95 group">
            <ShoppingCartIcon className="h-6 w-6 group-hover:text-brand-orange transition-colors" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 block h-5 w-5 rounded-full bg-brand-orange text-white text-[10px] font-black flex items-center justify-center border-2 border-brand-purple shadow-sm">
                {itemCount}
              </span>
            )}
          </Link>

          {/* Perfil (Oculto no mobile porque já existe na barra inferior) */}
          <Link 
            to={user ? "/profile" : "/login"} 
            className={`hidden lg:flex items-center gap-3 p-1.5 pr-5 rounded-2xl hover:bg-white/10 transition-all border ${
              user?.role === 'admin' 
              ? 'border-brand-orange/40 bg-brand-orange/5' 
              : 'border-white/10 bg-white/5'
            }`}
          >
            <div className={`p-2 rounded-xl ${user?.role === 'admin' ? 'bg-brand-orange text-white' : 'bg-white text-brand-purple shadow-inner'}`}>
                <UserIcon className="h-5 w-5" />
            </div>
            <div className="flex flex-col items-start -space-y-1">
                <span className="text-[10px] font-black uppercase opacity-60 tracking-tighter">
                    {user ? (user.role === 'admin' ? 'Painel' : 'Olá, ' + user.name.split(' ')[0]) : 'Acesse sua'}
                </span>
                <span className="text-xs font-black uppercase tracking-tight">
                    {user ? (user.role === 'admin' ? 'Administrador' : 'Minha Conta') : 'Conta'}
                </span>
            </div>
          </Link>

          {/* Botão WhatsApp Rápido no Mobile */}
          <a 
            href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="lg:hidden p-2 bg-green-500 rounded-xl text-white shadow-lg animate-pulse"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.487 5.235 3.487 8.413 0 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.687-1.475L0 24h.057zM12 21.803c1.804 0 3.506-.67 4.885-1.874l.351-.341.836 2.457-2.52-1.323-.374.223c-1.458.873-3.13.136-4.502-1.168-1.373-1.304-2.122-3.003-2.124-4.783-.001-3.627 2.946-6.575 6.574-6.575 1.748 0 3.405.68 4.652 1.926 1.247 1.246 1.926 2.902 1.926 4.651-.003 3.628-2.948 6.575-6.576 6.575-.926 0-1.825-.205-2.658-.58l-2.096 1.103.58-1.701.181-.531a6.632 6.632 0 0 1-1.002-3.528h-.001z"/></svg>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
