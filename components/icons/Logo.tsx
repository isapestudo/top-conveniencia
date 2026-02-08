
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "h-12 w-auto" }) => (
  <div className={`relative flex items-center justify-center ${className} select-none`}>
    <svg 
      viewBox="0 0 200 180" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-auto drop-shadow-lg"
    >
      {/* Corpo principal Laranja com bordas arredondadas */}
      <rect x="25" y="10" width="150" height="150" rx="15" fill="#FF6F00" />
      <rect x="25" y="10" width="150" height="150" rx="15" fill="url(#paint0_linear_logo)" />
      
      {/* Carrinho de Compras com linhas de movimento */}
      <g opacity="0.95">
        <path d="M75 35C75 32.2386 77.2386 30 80 30H85C87.7614 30 90 32.2386 90 35V40" stroke="white" strokeWidth="4" strokeLinecap="round" />
        <path d="M100 35H135L130 65H105L100 35Z" fill="white" />
        {/* Linhas de movimento no carrinho */}
        <line x1="138" y1="40" x2="150" y2="40" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="136" y1="48" x2="146" y2="48" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="134" y1="56" x2="142" y2="56" stroke="white" strokeWidth="2" strokeLinecap="round" />
        {/* Rodas do carrinho */}
        <circle cx="110" cy="72" r="3.5" fill="white" />
        <circle cx="125" cy="72" r="3.5" fill="white" />
        {/* Arco de movimento */}
        <path d="M40 85C40 60 60 40 90 40" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </g>

      {/* Texto TOP central */}
      <text x="100" y="115" textAnchor="middle" fill="white" fontSize="54" fontWeight="900" style={{ fontStyle: 'italic', fontFamily: 'Arial Black, sans-serif' }}>TOP</text>
      
      {/* Faixa Roxa Inferior */}
      <rect x="30" y="130" width="140" height="25" rx="4" fill="#6A0DAD" />
      <text x="100" y="147" textAnchor="middle" fill="white" fontSize="12" fontWeight="900" letterSpacing="0.2em">CONVENIÊNCIA</text>

      <defs>
        <linearGradient id="paint0_linear_logo" x1="100" y1="10" x2="100" y2="160" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF8F00" />
          <stop offset="1" stopColor="#E65100" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

export default Logo;
