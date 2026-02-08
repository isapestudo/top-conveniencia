
import React, { useState, useRef } from 'react';
import { useProducts } from '../../context/ProductContext';
import { useSettings } from '../../context/SettingsContext';
import { Product } from '../../types';

const AdminProductsPage: React.FC = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useProducts();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

    const showToast = (message: string, type: 'success' | 'error' = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };
    
    const handleNew = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const handleDelete = (productId: string) => {
        if (window.confirm('Remover produto?')) {
            deleteProduct(productId);
            showToast('Removido!');
        }
    };

    const handleSave = (product: Product) => {
        if (editingProduct) {
            updateProduct(product);
            showToast('Atualizado!');
        } else {
            addProduct(product);
            showToast('Cadastrado!');
        }
        setIsModalOpen(false);
        setEditingProduct(null);
    };

    return (
        <div className="relative pb-20">
            {toast && (
                <div className="fixed top-24 right-4 z-[100] p-4 rounded-2xl shadow-xl text-white font-black uppercase text-[10px] tracking-widest bg-green-500 animate-in slide-in-from-right-4">
                    {toast.message}
                </div>
            )}

            <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4">
                <h1 className="text-4xl font-black text-brand-purple tracking-tighter uppercase">Estoque</h1>
                <button onClick={handleNew} className="bg-brand-orange text-white px-8 py-3 rounded-2xl font-black hover:bg-orange-600 transition-all shadow-lg shadow-orange-100 transform active:scale-95 uppercase text-xs">
                    Novo Produto
                </button>
            </div>
            
            <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-gray-100">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-[10px] font-black uppercase text-gray-300 tracking-widest bg-gray-50/50 border-b border-gray-50">
                                <th className="px-6 py-5">Item</th>
                                <th className="px-6 py-5">Status</th>
                                <th className="px-6 py-5">Preço</th>
                                <th className="px-6 py-5 text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {products.map(product => (
                                <tr key={product.id} className="bg-white hover:bg-gray-50/30 transition-colors">
                                    <td className="px-6 py-4 font-black text-gray-800 flex items-center gap-4">
                                        <img src={product.imageUrl} alt="" className="w-10 h-10 rounded-xl object-cover border border-gray-100" />
                                        <div className="flex flex-col">
                                            <span className="text-sm truncate max-w-[150px]">{product.name}</span>
                                            <span className="text-[9px] text-gray-300 uppercase tracking-widest">{product.category}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-tighter ${product.stock < 5 ? 'bg-red-50 text-red-400' : 'bg-green-50 text-green-500'}`}>
                                            {product.stock} UN
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-black text-brand-purple text-sm">R$ {product.price.toFixed(2)}</td>
                                    <td className="px-6 py-4 text-right space-x-4">
                                        <button onClick={() => handleEdit(product)} className="text-blue-400 hover:text-blue-600 font-black text-[10px] uppercase tracking-widest transition-colors">Editar</button>
                                        <button onClick={() => handleDelete(product.id)} className="text-gray-300 hover:text-red-500 font-black text-[10px] uppercase tracking-widest transition-colors">Excluir</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            {isModalOpen && <ProductModal product={editingProduct} onClose={() => setIsModalOpen(false)} onSave={handleSave} />}
        </div>
    );
};


const ProductModal: React.FC<{ product: Product | null, onClose: () => void, onSave: (product: Product) => void }> = ({ product, onClose, onSave }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { settings } = useSettings();
    const [formData, setFormData] = useState<Partial<Product>>(product || { 
        name: '', category: settings.categories[0] || '', price: 0, stock: 0, description: '', imageUrl: ''
    });
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'price' || name === 'stock' ? Number(value) : value }));
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFileInput = () => { fileInputRef.current?.click(); };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.imageUrl) { alert('Adicione uma foto!'); return; }
        onSave(formData as Product);
    };

    return (
        <div className="fixed inset-0 bg-gray-950/40 z-[110] flex justify-center items-center p-4 backdrop-blur-sm">
            <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-lg max-h-[95vh] flex flex-col transform transition-all border border-white/20">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-black text-brand-purple tracking-tighter uppercase">{product ? 'Editar' : 'Novo'}</h2>
                    <button onClick={onClose} className="text-gray-300 hover:text-gray-600 transition-colors">&times;</button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto pr-2 custom-scrollbar-hide">
                    <div 
                        onClick={triggerFileInput}
                        className="relative group cursor-pointer aspect-video rounded-3xl border-2 border-dashed border-gray-100 hover:border-brand-purple transition-all flex flex-col items-center justify-center bg-gray-50/50"
                    >
                        {formData.imageUrl ? (
                            <img src={formData.imageUrl} alt="" className="w-full h-full object-cover rounded-3xl" />
                        ) : (
                            <div className="text-center">
                                <p className="text-[10px] font-black uppercase text-gray-300 tracking-widest">Selecionar Foto</p>
                            </div>
                        )}
                        <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
                    </div>

                    <div className="space-y-4">
                        <input name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Nome do Produto" className="w-full p-4 bg-white border border-gray-200 rounded-2xl outline-none font-black text-gray-800 focus:border-brand-purple transition-all" required />
                        <div className="grid grid-cols-2 gap-4">
                            <select name="category" value={formData.category} onChange={handleChange} className="w-full p-4 bg-white border border-gray-200 rounded-2xl outline-none font-black text-gray-800 focus:border-brand-purple transition-all" required>
                                {settings.categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                            <input name="price" type="number" step="0.01" value={formData.price} onChange={handleChange} placeholder="Preço" className="w-full p-4 bg-white border border-gray-200 rounded-2xl outline-none font-black text-brand-purple focus:border-brand-purple transition-all" required />
                        </div>
                        <input name="stock" type="number" value={formData.stock} onChange={handleChange} placeholder="Estoque" className="w-full p-4 bg-white border border-gray-200 rounded-2xl outline-none font-black text-gray-800 focus:border-brand-purple transition-all" required />
                        <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Descrição..." className="w-full p-4 bg-white border border-gray-200 rounded-2xl outline-none font-black text-gray-800 focus:border-brand-purple transition-all resize-none" rows={3} required />
                    </div>

                    <div className="flex gap-4 pt-6 border-t border-gray-50">
                        <button type="button" onClick={onClose} className="flex-1 py-4 bg-gray-50 text-gray-400 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-gray-100 transition-all">Cancelar</button>
                        <button type="submit" className="flex-1 py-4 bg-brand-orange text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-lg shadow-orange-100 hover:bg-orange-600 transition-all">Salvar</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminProductsPage;
