
import React, { useState, useMemo } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { mockChallenges } from '../../data/loyalty';
import { mockUsers, mockOrders } from '../../data/mock';
import { LoyaltySettings, Challenge, User, Order } from '../../types';

const AdminLoyaltyPage: React.FC = () => {
    const { settings, updateSettings } = useSettings();
    const [loyaltyData, setLoyaltyData] = useState<LoyaltySettings>(settings.loyalty);
    const [challenges, setChallenges] = useState<Challenge[]>(mockChallenges);
    const [isChallengeModalOpen, setIsChallengeModalOpen] = useState(false);
    const [editingChallenge, setEditingChallenge] = useState<Challenge | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    
    const [isOrderHistoryModalOpen, setIsOrderHistoryModalOpen] = useState(false);
    const [selectedUserForHistory, setSelectedUserForHistory] = useState<User | null>(null);

    const handleLoyaltyChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setLoyaltyData(prev => ({ ...prev, [name]: Number(value) }));
    };
    
    const handleSaveLoyalty = () => {
        updateSettings({ ...settings, loyalty: loyaltyData });
        alert('Regras de fidelidade atualizadas!');
    };

    const handleEditChallenge = (challenge: Challenge) => {
        setEditingChallenge(challenge);
        setIsChallengeModalOpen(true);
    };
    
    const handleNewChallenge = () => {
        setEditingChallenge(null);
        setIsChallengeModalOpen(true);
    };

    const handleDeleteChallenge = (challengeId: string) => {
        if (window.confirm('Remover desafio?')) {
            setChallenges(challenges.filter(c => c.id !== challengeId));
        }
    };
    
    const handleSaveChallenge = (challenge: Challenge) => {
        if (editingChallenge) {
            setChallenges(challenges.map(c => c.id === challenge.id ? challenge : c));
        } else {
            setChallenges([...challenges, { ...challenge, id: String(Date.now()), isCompleted: false }]);
        }
        setIsChallengeModalOpen(false);
    };
    
    const filteredUsers = useMemo(() => {
        return mockUsers.filter(user =>
            user.role === 'customer' &&
            (user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
             user.email.toLowerCase().includes(searchTerm.toLowerCase()))
        );
    }, [searchTerm]);

    return (
        <div className="space-y-12 pb-20 animate-in fade-in duration-500">
            <header>
                <h1 className="text-4xl font-black text-brand-purple tracking-tighter uppercase mb-2">Fidelidade</h1>
                <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">Gestão de recompensas</p>
            </header>

            {/* Configurações Gerais */}
            <section className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-brand-purple/5 rounded-bl-full pointer-events-none"></div>
                
                <h2 className="text-xl font-black text-brand-purple mb-8 flex items-center gap-2 uppercase tracking-tighter">
                    <span className="w-1.5 h-6 bg-brand-orange rounded-full"></span>
                    Regras de Desconto
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase text-brand-purple/40 tracking-widest px-1 ml-1">Percentual de Desconto (%)</label>
                        <div className="p-1 bg-purple-50/20 rounded-2xl border border-purple-100/50 shadow-inner">
                            <input 
                                type="number" 
                                name="percentage" 
                                value={loyaltyData.percentage} 
                                onChange={handleLoyaltyChange} 
                                className="w-full px-5 py-4 bg-white border border-purple-100 rounded-xl font-black text-brand-purple outline-none focus:border-brand-purple transition-all text-xl" 
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase text-brand-purple/40 tracking-widest px-1 ml-1">Valor Mínimo para Aplicar (R$)</label>
                        <div className="p-1 bg-purple-50/20 rounded-2xl border border-purple-100/50 shadow-inner">
                            <input 
                                type="number" 
                                name="minPurchase" 
                                value={loyaltyData.minPurchase} 
                                onChange={handleLoyaltyChange} 
                                className="w-full px-5 py-4 bg-white border border-purple-100 rounded-xl font-black text-brand-purple outline-none focus:border-brand-purple transition-all text-xl" 
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase text-brand-purple/40 tracking-widest px-1 ml-1">Pontos para ser VIP</label>
                        <div className="p-1 bg-purple-50/20 rounded-2xl border border-purple-100/50 shadow-inner">
                            <input 
                                type="number" 
                                name="requiredPoints" 
                                value={loyaltyData.requiredPoints} 
                                onChange={handleLoyaltyChange} 
                                className="w-full px-5 py-4 bg-white border border-purple-100 rounded-xl font-black text-brand-purple outline-none focus:border-brand-purple transition-all text-xl" 
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase text-brand-purple/40 tracking-widest px-1 ml-1">Gasto Acumulado para ser VIP (R$)</label>
                        <div className="p-1 bg-purple-50/20 rounded-2xl border border-purple-100/50 shadow-inner">
                            <input 
                                type="number" 
                                name="requiredSpent" 
                                value={loyaltyData.requiredSpent} 
                                onChange={handleLoyaltyChange} 
                                className="w-full px-5 py-4 bg-white border border-purple-100 rounded-xl font-black text-brand-purple outline-none focus:border-brand-purple transition-all text-xl" 
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex justify-end">
                    {/* FIXED: Removed invalid handleLoyaltyChange onClick assignment and replaced onClickCapture with standard onClick */}
                    <button onClick={handleSaveLoyalty} className="px-12 py-5 bg-brand-orange text-white rounded-2xl font-black shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all uppercase text-xs tracking-widest active:scale-95">
                        Salvar Regras VIP
                    </button>
                </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <section className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">Desafios Semanais</h2>
                        <button onClick={handleNewChallenge} className="text-[9px] font-black bg-brand-purple/5 text-brand-purple px-4 py-2 rounded-xl border border-brand-purple/10 uppercase tracking-widest">Novo</button>
                    </div>
                    <div className="space-y-3">
                        {challenges.map(challenge => (
                            <div key={challenge.id} className="p-5 bg-white border border-gray-50 rounded-2xl flex justify-between items-center group hover:border-brand-purple/30 transition-all">
                                <div>
                                    <p className="font-black text-sm text-gray-700 uppercase tracking-tighter">{challenge.title}</p>
                                    <p className="text-[10px] font-bold text-gray-400 mt-1">+{challenge.points} PONTOS</p>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => handleDeleteChallenge(challenge.id)} className="p-2 text-gray-100 hover:text-red-500 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter mb-8">Base de Clientes</h2>
                    <div className="space-y-4">
                        {filteredUsers.map(user => (
                            <div key={user.id} className="flex items-center justify-between p-4 bg-purple-50/30 rounded-2xl border border-purple-100/50">
                                <div>
                                    <p className="font-black text-sm text-gray-800 uppercase tracking-tighter">{user.name}</p>
                                    <p className="text-[9px] text-gray-400 font-bold uppercase">{user.loyaltyPoints} PTS ACUMULADOS</p>
                                </div>
                                <span className={`text-[9px] font-black px-3 py-1 rounded-lg uppercase tracking-widest ${user.loyaltyPoints >= loyaltyData.requiredPoints ? 'bg-brand-orange text-white' : 'bg-gray-100 text-gray-300'}`}>
                                    {user.loyaltyPoints >= loyaltyData.requiredPoints ? 'VIP' : 'NORMAL'}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default AdminLoyaltyPage;
