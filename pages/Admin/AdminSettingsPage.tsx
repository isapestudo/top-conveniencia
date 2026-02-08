
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import { User, SiteSettings, Neighborhood } from '../../types';

const AdminSettingsPage: React.FC = () => {
    const { user } = useAuth();
    const { settings, updateSettings } = useSettings();
    
    const [siteData, setSiteData] = useState<SiteSettings>(settings);
    const [successMessage, setSuccessMessage] = useState('');

    const [newNeighborhoodName, setNewNeighborhoodName] = useState('');
    const [newNeighborhoodFee, setNewNeighborhoodFee] = useState(0);
    
    const [newCategoryName, setNewCategoryName] = useState('');

    const handleSiteChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSiteData({ ...siteData, [e.target.name]: e.target.value });
    };
    
    const handleSiteSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateSettings(siteData);
        showSuccess('Configurações da Loja atualizadas!');
    };

    const showSuccess = (message: string) => {
        setSuccessMessage(message);
        setTimeout(() => setSuccessMessage(''), 3000);
    };

    const addNeighborhood = () => {
        if (!newNeighborhoodName) return;
        const newNb: Neighborhood = {
            id: Date.now().toString(),
            name: newNeighborhoodName,
            fee: newNeighborhoodFee
        };
        const updatedNbList = [...siteData.neighborhoods, newNb];
        setSiteData({ ...siteData, neighborhoods: updatedNbList });
        setNewNeighborhoodName('');
        setNewNeighborhoodFee(0);
    };

    const removeNeighborhood = (id: string) => {
        const updatedNbList = siteData.neighborhoods.filter(n => n.id !== id);
        setSiteData({ ...siteData, neighborhoods: updatedNbList });
    };

    const addCategory = () => {
        if (!newCategoryName || siteData.categories.includes(newCategoryName)) return;
        const updatedCategories = [...siteData.categories, newCategoryName];
        setSiteData({ ...siteData, categories: updatedCategories });
        setNewCategoryName('');
    };

    const removeCategory = (catName: string) => {
        const updatedCategories = siteData.categories.filter(c => c !== catName);
        setSiteData({ ...siteData, categories: updatedCategories });
    };

    if (!user) return null;

    return (
        <div className="space-y-12 pb-20 animate-in fade-in duration-500">
            <header>
                <h1 className="text-4xl font-black text-brand-purple tracking-tighter uppercase mb-2">Ajustes do Sistema</h1>
                <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">Controle total da sua unidade Top</p>
            </header>
            
            {successMessage && (
                <div className="bg-brand-purple text-white px-6 py-4 rounded-2xl shadow-2xl fixed top-24 right-4 z-50 animate-in slide-in-from-right-4 font-black uppercase text-[10px] tracking-widest border border-white/20" role="alert">
                    {successMessage}
                </div>
            )}

            {/* Identidade da Loja */}
            <section className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <h2 className="text-xl font-black text-brand-purple mb-8 flex items-center gap-2 uppercase tracking-tighter">
                    <span className="w-1.5 h-6 bg-brand-orange rounded-full"></span>
                    Loja e Identidade
                </h2>
                <form onSubmit={handleSiteSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label className="block text-[10px] font-black uppercase text-brand-purple/50 tracking-widest ml-1">Nome Fantasia</label>
                            <input type="text" name="storeName" value={siteData.storeName} onChange={handleSiteChange} className="w-full px-5 py-4 bg-white border border-purple-100 rounded-2xl focus:border-brand-purple outline-none font-black text-gray-800 transition-all shadow-sm" required />
                        </div>
                        <div className="space-y-1">
                            <label className="block text-[10px] font-black uppercase text-brand-purple/50 tracking-widest ml-1">WhatsApp de Contato</label>
                            <input type="tel" name="whatsapp" value={siteData.whatsapp} onChange={handleSiteChange} className="w-full px-5 py-4 bg-white border border-purple-100 rounded-2xl focus:border-brand-purple outline-none font-black text-gray-800 transition-all shadow-sm" />
                        </div>
                        <div className="md:col-span-2 space-y-1">
                            <label className="block text-[10px] font-black uppercase text-brand-purple/50 tracking-widest ml-1">Link de Pagamento PIX</label>
                            <input 
                                type="url" 
                                name="pixLink" 
                                placeholder="https://..." 
                                value={siteData.pixLink || ''} 
                                onChange={handleSiteChange} 
                                className="w-full px-5 py-4 bg-purple-50/20 border border-purple-200 rounded-2xl focus:border-brand-purple outline-none font-black text-brand-purple placeholder-brand-purple/30 transition-all shadow-sm" 
                            />
                            <p className="text-[9px] font-bold text-gray-400 mt-2 uppercase tracking-tight px-1">Link externo para pagamento via PIX que será exibido no checkout.</p>
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <button type="submit" className="px-10 py-4 bg-brand-orange text-white rounded-2xl font-black shadow-lg shadow-orange-100 hover:bg-orange-600 transition-all uppercase text-xs tracking-widest active:scale-95">
                            Salvar Configurações
                        </button>
                    </div>
                </form>
            </section>

            {/* Categorias de Produtos */}
            <section className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <h2 className="text-xl font-black text-brand-purple mb-8 flex items-center gap-2 uppercase tracking-tighter">
                    <span className="w-1.5 h-6 bg-brand-orange rounded-full"></span>
                    Categorias de Produtos
                </h2>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-8 bg-purple-50/40 p-8 rounded-3xl border border-purple-100/30">
                    <div className="flex-grow space-y-1">
                        <label className="block text-[10px] font-black uppercase text-brand-purple/60 mb-1 ml-1 tracking-widest">Nova Categoria</label>
                        <input 
                            type="text" 
                            placeholder="Ex: Mercearia"
                            value={newCategoryName}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                            className="w-full px-5 py-4 bg-white border border-purple-100 rounded-2xl focus:border-brand-purple outline-none font-black text-gray-800 shadow-sm"
                        />
                    </div>
                    <div className="flex items-end">
                        <button 
                            type="button"
                            onClick={addCategory}
                            className="w-full sm:w-48 py-4 bg-brand-purple text-white rounded-2xl font-black hover:bg-purple-800 transition-all uppercase text-[10px] tracking-widest shadow-xl shadow-brand-purple/20 active:scale-95"
                        >
                            Incluir
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {siteData.categories.map(cat => (
                        <div key={cat} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl group hover:border-brand-purple/30 transition-all">
                            <span className="font-black text-gray-700 text-[11px] uppercase tracking-tighter">{cat}</span>
                            <button 
                                onClick={() => removeCategory(cat)} 
                                className="text-gray-200 hover:text-red-500 transition-colors p-1"
                                title="Excluir Categoria"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Taxas de Entrega - Bairros */}
            <section className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <h2 className="text-xl font-black text-brand-purple mb-8 flex items-center gap-2 uppercase tracking-tighter">
                    <span className="w-1.5 h-6 bg-brand-purple rounded-full"></span>
                    Dicionário de Bairros e Taxas
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-10 bg-purple-50/40 p-8 rounded-3xl border border-purple-100/30">
                    <div className="md:col-span-6 space-y-1">
                        <label className="block text-[10px] font-black uppercase text-brand-purple/60 mb-1 ml-1 tracking-widest">Nome do Bairro</label>
                        <input 
                            type="text" 
                            placeholder="Ex: Centro"
                            value={newNeighborhoodName}
                            onChange={(e) => setNewNeighborhoodName(e.target.value)}
                            className="w-full px-5 py-4 bg-white border border-purple-100 rounded-2xl focus:border-brand-purple outline-none font-black text-gray-800 shadow-sm"
                        />
                    </div>
                    <div className="md:col-span-3 space-y-1">
                        <label className="block text-[10px] font-black uppercase text-brand-purple/60 mb-1 ml-1 tracking-widest">Taxa (R$)</label>
                        <input 
                            type="number" 
                            value={newNeighborhoodFee}
                            onChange={(e) => setNewNeighborhoodFee(Number(e.target.value))}
                            className="w-full px-5 py-4 bg-white border border-purple-100 rounded-2xl focus:border-brand-purple outline-none font-black text-gray-800 shadow-sm"
                        />
                    </div>
                    <div className="md:col-span-3 flex items-end">
                        <button 
                            type="button"
                            onClick={addNeighborhood}
                            className="w-full py-4 bg-brand-purple text-white rounded-2xl font-black hover:bg-purple-800 transition-all uppercase text-[10px] tracking-widest shadow-xl shadow-brand-purple/20 active:scale-95"
                        >
                            Adicionar Bairro
                        </button>
                    </div>
                </div>

                <div className="space-y-3">
                    {siteData.neighborhoods.length > 0 ? (
                        siteData.neighborhoods.map(nb => (
                            <div key={nb.id} className="flex items-center justify-between p-5 bg-white border border-gray-100 rounded-2xl group hover:border-brand-purple/30 hover:shadow-md transition-all">
                                <div className="flex items-center gap-4">
                                    <div className="w-2 h-2 rounded-full bg-brand-orange"></div>
                                    <p className="font-black text-gray-700 text-sm uppercase tracking-tighter">{nb.name}</p>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className="font-black text-brand-purple text-sm bg-purple-50 px-3 py-1.5 rounded-xl">R$ {nb.fee.toFixed(2)}</span>
                                    <button 
                                        onClick={() => removeNeighborhood(nb.id)} 
                                        className="text-gray-200 hover:text-red-500 transition-colors p-2"
                                        title="Remover Bairro"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="py-10 text-center border-2 border-dashed border-gray-100 rounded-3xl">
                            <p className="text-gray-300 font-black uppercase text-[10px] tracking-widest">Nenhum bairro cadastrado ainda.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default AdminSettingsPage;
