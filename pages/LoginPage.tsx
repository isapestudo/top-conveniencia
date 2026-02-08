
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { useNavigate, useLocation } from 'react-router-dom';

type LoginView = 'login' | 'register' | 'forgot-password';

const LoginPage: React.FC = () => {
    const [view, setView] = useState<LoginView>('login');
    
    return (
        <div className="flex items-center justify-center py-12">
            <div className="w-full max-w-lg bg-white p-8 rounded-3xl shadow-2xl border border-gray-100">
                {view !== 'forgot-password' && (
                    <div className="flex p-1 bg-gray-100 rounded-2xl mb-8 border border-gray-50">
                        <button
                            onClick={() => setView('login')}
                            className={`flex-1 py-3 rounded-xl font-black transition-all ${view === 'login' ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-400 hover:text-brand-purple'}`}
                        >
                            Login
                        </button>
                        <button
                            onClick={() => setView('register')}
                            className={`flex-1 py-3 rounded-xl font-black transition-all ${view === 'register' ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-400 hover:text-brand-purple'}`}
                        >
                            Criar Conta
                        </button>
                    </div>
                )}
                
                {view === 'login' && <LoginForm onForgotPassword={() => setView('forgot-password')} />}
                {view === 'register' && <RegisterForm />}
                {view === 'forgot-password' && <ForgotPasswordForm onBack={() => setView('login')} />}
            </div>
        </div>
    );
};


const LoginForm: React.FC<{ onForgotPassword: () => void }> = ({ onForgotPassword }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [infoMessage, setInfoMessage] = useState('');

    useEffect(() => {
        if (location.state?.message) {
            setInfoMessage(location.state.message);
            window.history.replaceState({}, document.title)
        }
    }, [location]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!email || !password) {
            setError('Por favor, preencha todos os campos.');
            return;
        }
        
        const loggedInUser = login(email, password);
        
        if (loggedInUser) {
            if (loggedInUser.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/products');
            }
        } else {
            setError('E-mail ou senha inválidos.');
        }
    };
    
    return (
         <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in duration-300">
            <div className="text-center">
                <h2 className="text-3xl font-black text-gray-950 uppercase tracking-tighter">Bem-vindo de volta</h2>
                <p className="text-gray-400 font-bold text-sm">Acesse sua conta para continuar</p>
            </div>
            {error && <p className="text-red-600 text-sm text-center bg-red-50 p-4 rounded-2xl font-black border border-red-100">{error}</p>}
            {infoMessage && <p className="text-brand-purple text-sm text-center bg-purple-50 p-4 rounded-2xl font-black border border-purple-100">{infoMessage}</p>}
            
            <div className="space-y-4">
                <div>
                    <label htmlFor="email-login" className="block text-[11px] font-black uppercase text-gray-400 tracking-widest mb-1">E-mail</label>
                    <input 
                        id="email-login" 
                        type="email" 
                        autoComplete="username email"
                        required 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-brand-purple/10 focus:border-brand-purple outline-none transition-all font-black text-gray-950 placeholder-gray-300"
                        placeholder="seu@email.com" 
                    />
                </div>
                <div>
                    <div className="flex items-center justify-between mb-1">
                        <label htmlFor="password-login" className="block text-[11px] font-black uppercase text-gray-400 tracking-widest">Senha</label>
                        <button 
                            type="button" 
                            onClick={onForgotPassword} 
                            className="text-[11px] font-black uppercase text-brand-purple hover:text-brand-orange transition-colors"
                        >
                            Esqueceu?
                        </button>
                    </div>
                    <input 
                        id="password-login" 
                        type="password" 
                        autoComplete="current-password"
                        required 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-brand-purple/10 focus:border-brand-purple outline-none transition-all font-black text-gray-950 placeholder-gray-300"
                        placeholder="••••••••" 
                    />
                </div>
            </div>

            <button type="submit"
                className="w-full py-4 rounded-2xl bg-brand-orange text-white font-black text-xl hover:bg-orange-600 shadow-xl shadow-orange-200 transform active:scale-95 transition-all">
                Entrar Agora
            </button>
        </form>
    );
}

const RegisterForm: React.FC = () => {
    const { register } = useAuth();
    const { settings } = useSettings();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({ 
        name: '', email: '', phone: '', address: '', neighborhood: '', password: '' 
    });
    const [cep, setCep] = useState('');
    const [isSearchingCep, setIsSearchingCep] = useState(false);
    const [error, setError] = useState('');
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }

    const handleCepChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value.replace(/\D/g, '').slice(0, 8);
        setCep(rawValue);

        if (rawValue.length === 8) {
            setIsSearchingCep(true);
            try {
                const response = await fetch(`https://viacep.com.br/ws/${rawValue}/json/`);
                const data = await response.json();
                if (!data.erro) {
                    setFormData(prev => ({
                        ...prev,
                        address: `${data.logradouro}, ${data.localidade} - ${data.uf}`,
                        neighborhood: settings.neighborhoods.find(n => n.name.toLowerCase() === data.bairro.toLowerCase())?.name || ''
                    }));
                }
            } catch (err) {
                console.error(err);
            } finally {
                setIsSearchingCep(false);
            }
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (Object.values(formData).some(val => val === '')) {
            setError('Preencha todos os campos, incluindo o bairro.');
            return;
        }
        if (register(formData)) {
            navigate('/products');
        } else {
            setError('E-mail já cadastrado.');
        }
    };
    
    return (
        <form onSubmit={handleSubmit} className="space-y-4 animate-in fade-in duration-300">
            <div className="text-center">
                <h2 className="text-3xl font-black text-gray-950 uppercase tracking-tighter">Criar conta</h2>
                <p className="text-gray-400 font-bold text-sm">Entre para o clube Top!</p>
            </div>
             {error && <p className="text-red-600 text-sm text-center bg-red-50 p-4 rounded-2xl font-black border border-red-100">{error}</p>}
            
            <div className="grid grid-cols-1 gap-4">
                <input type="text" name="name" placeholder="Nome Completo" required value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none font-black text-gray-950 placeholder-gray-300 focus:border-brand-purple transition-all"/>
                
                <div className="grid grid-cols-2 gap-4">
                    <input type="email" name="email" placeholder="E-mail" required value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none font-black text-gray-950 placeholder-gray-300 focus:border-brand-purple transition-all"/>
                    <input type="tel" name="phone" placeholder="WhatsApp" required value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none font-black text-gray-950 placeholder-gray-300 focus:border-brand-purple transition-all"/>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    <input type="text" placeholder="CEP" maxLength={8} value={cep} onChange={handleCepChange} className="col-span-1 px-4 py-3 bg-purple-50/50 border border-brand-purple/10 rounded-2xl outline-none font-black text-gray-950 placeholder-gray-300 focus:border-brand-purple transition-all"/>
                    <select name="neighborhood" value={formData.neighborhood} onChange={handleChange} className="col-span-2 px-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none font-black text-gray-950">
                        <option value="">Bairro</option>
                        {settings.neighborhoods.map(nb => <option key={nb.id} value={nb.name}>{nb.name}</option>)}
                    </select>
                </div>

                <input type="text" name="address" placeholder="Rua e Número" required value={formData.address} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none font-black text-gray-950 placeholder-gray-300 focus:border-brand-purple transition-all"/>
                <input type="password" name="password" placeholder="Sua Senha" required value={formData.password} onChange={handleChange} className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none font-black text-gray-950 placeholder-gray-300 focus:border-brand-purple transition-all"/>
            </div>

            <button type="submit" className="w-full py-4 mt-4 rounded-2xl bg-brand-orange text-white font-black text-lg hover:bg-orange-600 transition-all shadow-lg shadow-orange-100">
                Finalizar Cadastro
            </button>
        </form>
    );
};

const ForgotPasswordForm: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [identifier, setIdentifier] = useState('');
    const [method, setMethod] = useState<'email' | 'whatsapp'>('email');
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const { users } = useAuth();

    const handleRecovery = (e: React.FormEvent) => {
        e.preventDefault();
        if (!identifier) return;
        
        setStatus('loading');
        
        setTimeout(() => {
            const userExists = users.some(u => 
                method === 'email' ? u.email === identifier : u.phone.replace(/\D/g, '').includes(identifier.replace(/\D/g, ''))
            );
            
            if (userExists) {
                setStatus('success');
            } else {
                setStatus('error');
            }
        }, 1200);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="text-center">
                <h2 className="text-3xl font-black text-gray-950 uppercase tracking-tighter">Esqueceu a senha?</h2>
                <p className="text-gray-400 font-bold text-sm">Recupere o acesso à sua conta</p>
            </div>

            {status === 'success' ? (
                <div className="bg-green-50 border border-green-100 p-6 rounded-3xl text-center space-y-4">
                    <div className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto text-2xl animate-bounce">✓</div>
                    <p className="font-black text-gray-900 leading-tight">
                        {method === 'email' 
                            ? 'Instruções enviadas para seu e-mail!' 
                            : 'Link de recuperação enviado para seu WhatsApp!'}
                    </p>
                    <button onClick={onBack} className="w-full py-3 bg-gray-950 text-white rounded-2xl font-black uppercase text-sm">Voltar ao Login</button>
                </div>
            ) : (
                <>
                    <div className="flex p-1 bg-gray-50 rounded-2xl border border-gray-100">
                        <button 
                            onClick={() => { setMethod('email'); setIdentifier(''); setStatus('idle'); }}
                            className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${method === 'email' ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-400'}`}
                        >
                            E-mail
                        </button>
                        <button 
                            onClick={() => { setMethod('whatsapp'); setIdentifier(''); setStatus('idle'); }}
                            className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${method === 'whatsapp' ? 'bg-white shadow-sm text-green-600' : 'text-gray-400'}`}
                        >
                            WhatsApp
                        </button>
                    </div>

                    <form onSubmit={handleRecovery} className="space-y-4">
                        <div>
                            <label className="block text-[11px] font-black uppercase text-gray-400 mb-1 tracking-widest">
                                {method === 'email' ? 'Seu E-mail' : 'Seu WhatsApp'}
                            </label>
                            <input 
                                type={method === 'email' ? 'email' : 'tel'} 
                                required 
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                placeholder={method === 'email' ? 'seu@email.com' : '(00) 00000-0000'} 
                                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl outline-none font-black text-gray-950 focus:border-brand-purple transition-all placeholder-gray-300"
                            />
                        </div>
                        
                        {status === 'error' && (
                            <p className="text-xs text-red-600 font-bold text-center italic">
                                {method === 'email' ? 'E-mail não encontrado.' : 'Número não encontrado.'}
                            </p>
                        )}

                        <button 
                            type="submit" 
                            disabled={status === 'loading'}
                            className={`w-full py-4 rounded-2xl font-black text-white shadow-lg transition-all disabled:opacity-50 ${method === 'email' ? 'bg-brand-purple hover:bg-purple-800' : 'bg-green-500 hover:bg-green-600'}`}
                        >
                            {status === 'loading' ? 'Processando...' : (method === 'email' ? 'Receber link por E-mail' : 'Receber link no WhatsApp')}
                        </button>
                    </form>

                    <button onClick={onBack} className="w-full text-[10px] font-black uppercase text-gray-400 hover:text-brand-purple py-2 transition-colors">
                        &larr; Voltar para o Login
                    </button>
                </>
            )}
        </div>
    );
};

export default LoginPage;
