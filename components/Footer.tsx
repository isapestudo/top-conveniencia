
import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import Logo from './icons/Logo';

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
    </svg>
);

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.487 5.235 3.487 8.413 0 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.687-1.475L0 24h.057zM12 21.803c1.804 0 3.506-.67 4.885-1.874l.351-.341.836 2.457-2.52-1.323-.374.223c-1.458.873-3.13.136-4.502-1.168-1.373-1.304-2.122-3.003-2.124-4.783-.001-3.627 2.946-6.575 6.574-6.575 1.748 0 3.405.68 4.652 1.926 1.247 1.246 1.926 2.902 1.926 4.651-.003 3.628-2.948 6.575-6.576 6.575-.926 0-1.825-.205-2.658-.58l-2.096 1.103.58-1.701.181-.531a6.632 6.632 0 0 1-1.002-3.528h-.001z"/>
    </svg>
);

const EmailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2.003 5.884L10 2.006l7.997 3.878A2 2 0 0118 7.616V16a2 2 0 01-2 2H4a2 2 0 01-2-2V7.616a2 2 0 01.003-1.732zM10 12.584l-7.997-3.878A2 2 0 012 7.616V16h16V7.616a2 2 0 01-2 2.111l-6-2.905z" />
    </svg>
);

const InstagramIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44 1.441-.645 1.441-1.44c0-.795-.645-1.44-1.441-1.44z"/>
    </svg>
);

const Footer: React.FC = () => {
  const { settings } = useSettings();

  return (
    <footer className="bg-brand-purple text-white relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
      
      <div className="container mx-auto px-4 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="inline-block transform hover:scale-105 transition-transform">
              <Logo className="h-16 md:h-20 w-auto" />
            </Link>
            <p className="text-white font-medium text-sm leading-relaxed max-w-xs">
              Sua melhor escolha em conveniência online. Qualidade, rapidez e atendimento exclusivo nos horários de funcionamento da loja.
            </p>
            <div className="flex gap-4">
              {settings.instagram && (
                <a 
                  href={settings.instagram} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-brand-orange hover:scale-110 transition-all shadow-lg"
                  title="Instagram"
                >
                  <InstagramIcon />
                </a>
              )}
              <a 
                href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-green-500 hover:scale-110 transition-all shadow-lg"
                title="WhatsApp"
              >
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-black uppercase tracking-widest text-brand-orange mb-6">Navegação</h3>
            <ul className="space-y-4">
              <li><Link to="/products" className="text-white font-bold hover:text-brand-orange hover:translate-x-1 transition-all flex items-center gap-2 group">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange opacity-0 group-hover:opacity-100 transition-opacity"></span>
                Nossos Produtos
              </Link></li>
              <li><Link to="/contact" className="text-white font-bold hover:text-brand-orange hover:translate-x-1 transition-all flex items-center gap-2 group">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange opacity-0 group-hover:opacity-100 transition-opacity"></span>
                Fale Conosco
              </Link></li>
              <li><Link to="/profile" className="text-white font-bold hover:text-brand-orange hover:translate-x-1 transition-all flex items-center gap-2 group">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange opacity-0 group-hover:opacity-100 transition-opacity"></span>
                Minha Conta
              </Link></li>
              <li><Link to="/cart" className="text-white font-bold hover:text-brand-orange hover:translate-x-1 transition-all flex items-center gap-2 group">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-orange opacity-0 group-hover:opacity-100 transition-opacity"></span>
                Meu Carrinho
              </Link></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="text-lg font-black uppercase tracking-widest text-brand-orange mb-6">Horários</h3>
            <ul className="space-y-4">
              <li className="flex flex-col">
                <span className="text-[10px] font-black uppercase text-brand-orange tracking-widest">Compras Online (Delivery)</span>
                <span className="text-sm font-black">10h às 22:30</span>
              </li>
              <li className="flex flex-col">
                <span className="text-[10px] font-black uppercase text-brand-orange tracking-widest">Retirada na Loja</span>
                <span className="text-sm font-black">10h às 23:00</span>
              </li>
              <li className="mt-4 border-t border-white/20 pt-4">
                <p className="text-[10px] text-white font-black italic uppercase">Funcionamento de Segunda a Domingo.</p>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="bg-white/10 p-6 rounded-3xl border border-white/20 shadow-inner">
            <h3 className="text-lg font-black uppercase tracking-widest text-brand-orange mb-6">Onde Estamos</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-brand-orange rounded-lg text-white">
                    <PhoneIcon />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-white/60 tracking-tighter">Telefone</p>
                  <p className="text-sm font-black">{settings.phone}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="p-2 bg-brand-orange rounded-lg text-white">
                    <EmailIcon />
                </div>
                <div className="overflow-hidden">
                  <p className="text-[10px] font-black uppercase text-white/60 tracking-tighter">E-mail</p>
                  <p className="text-sm font-black truncate">{settings.contactEmail}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-brand-orange rounded-lg text-white flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-white/60 tracking-tighter">Endereço</p>
                  <p className="text-sm font-black leading-tight">{settings.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-16 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-black text-white uppercase tracking-widest">
          <p>&copy; {new Date().getFullYear()} {settings.storeName}. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                Loja Aberta Diariamente
            </span>
            <span>Desenvolvido com ❤️</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
