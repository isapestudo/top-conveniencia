
import React from 'react';
import { NavLink } from 'react-router-dom';
import ShoppingCartIcon from './icons/ShoppingCartIcon';
import UserIcon from './icons/UserIcon';
import { useCart } from '../context/CartContext';

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const MobileNav: React.FC = () => {
  const { itemCount } = useCart();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex justify-between items-center z-[100] shadow-[0_-4px_10px_rgba(0,0,0,0.05)] backdrop-blur-md bg-opacity-90 pb-safe">
      <NavLink to="/" className={({ isActive }) => `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-brand-purple scale-110' : 'text-gray-400'}`}>
        <HomeIcon />
        <span className="text-[10px] font-black uppercase tracking-tighter">Início</span>
      </NavLink>

      <NavLink to="/products" className={({ isActive }) => `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-brand-purple scale-110' : 'text-gray-400'}`}>
        <SearchIcon />
        <span className="text-[10px] font-black uppercase tracking-tighter">Produtos</span>
      </NavLink>

      <NavLink to="/cart" className={({ isActive }) => `relative flex flex-col items-center gap-1 transition-all ${isActive ? 'text-brand-purple scale-110' : 'text-gray-400'}`}>
        <ShoppingCartIcon className="h-6 w-6" />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-[8px] font-black h-4 w-4 rounded-full flex items-center justify-center border border-white">
            {itemCount}
          </span>
        )}
        <span className="text-[10px] font-black uppercase tracking-tighter">Carrinho</span>
      </NavLink>

      <NavLink to="/profile" className={({ isActive }) => `flex flex-col items-center gap-1 transition-all ${isActive ? 'text-brand-purple scale-110' : 'text-gray-400'}`}>
        <UserIcon className="h-6 w-6" />
        <span className="text-[10px] font-black uppercase tracking-tighter">Perfil</span>
      </NavLink>
    </nav>
  );
};

export default MobileNav;
