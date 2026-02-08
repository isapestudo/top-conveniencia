
import React from 'react';
import { useSettings } from '../context/SettingsContext';

const ContactPage: React.FC = () => {
  const { settings } = useSettings();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Mensagem enviada com sucesso! (Simulação)');
    // In a real app, you would handle form submission here
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-extrabold text-brand-purple mb-8 text-center">Fale Conosco</h1>
      <div className="bg-white p-8 rounded-lg shadow-lg grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Form */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Envie uma Mensagem</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nome</label>
              <input type="text" id="name" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-purple focus:border-brand-purple"/>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" id="email" required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-purple focus:border-brand-purple"/>
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Mensagem</label>
              <textarea id="message" rows={4} required className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-brand-purple focus:border-brand-purple"></textarea>
            </div>
            <button type="submit" className="w-full bg-brand-orange text-white py-3 rounded-lg font-bold text-lg hover:bg-orange-600 transition-colors">
              Enviar
            </button>
          </form>
        </div>
        
        {/* Contact Info */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Nossos Contatos</h2>
          <div>
            <h3 className="font-semibold text-brand-purple">Telefone</h3>
            <p className="text-gray-600">{settings.phone}</p>
          </div>
          <div>
            <h3 className="font-semibold text-brand-purple">WhatsApp</h3>
            <p className="text-gray-600">{settings.whatsapp}</p>
          </div>
          <div>
            <h3 className="font-semibold text-brand-purple">Email</h3>
            <p className="text-gray-600">{settings.contactEmail}</p>
          </div>
          <div>
            <h3 className="font-semibold text-brand-purple">Endereço</h3>
            <p className="text-gray-600">{settings.address}</p>
          </div>
          {settings.instagram && (
            <div>
              <h3 className="font-semibold text-brand-purple">Instagram</h3>
              <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-brand-orange transition-colors">
                Visitar Perfil
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
