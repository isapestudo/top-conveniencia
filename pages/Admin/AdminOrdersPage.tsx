
import React from 'react';
import { useOrders } from '../../context/OrderContext';
import { OrderStatus } from '../../types';

const AdminOrdersPage: React.FC = () => {
    const { orders, updateOrderStatus } = useOrders();

    return (
        <div className="pb-12">
            <h1 className="text-4xl font-black text-brand-purple mb-8">Gerenciar Pedidos</h1>

            <div className="bg-white shadow-2xl rounded-2xl overflow-hidden border border-gray-100">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-[10px] text-gray-400 uppercase bg-gray-50 font-black tracking-widest border-b">
                            <tr>
                                <th scope="col" className="px-6 py-4">Pedido ID</th>
                                <th scope="col" className="px-6 py-4">Data/Hora</th>
                                <th scope="col" className="px-6 py-4">Itens</th>
                                <th scope="col" className="px-6 py-4">Total</th>
                                <th scope="col" className="px-6 py-4 text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {orders.length > 0 ? orders.map(order => (
                                <tr key={order.id} className="bg-white hover:bg-purple-50/30 transition-colors">
                                    <td className="px-6 py-4 font-black text-brand-purple">{order.id}</td>
                                    <td className="px-6 py-4 text-xs font-medium">{new Date(order.date).toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-wrap gap-1">
                                            {order.items.map((item, idx) => (
                                                <span key={idx} className="bg-gray-100 text-[10px] px-2 py-0.5 rounded-full font-bold text-gray-600">
                                                    {item.quantity}x {item.name.split(' ')[0]}
                                                </span>
                                            ))}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-black text-gray-900">R$ {order.total.toFixed(2)}</td>
                                    <td className="px-6 py-4 text-center">
                                        <select
                                            value={order.status}
                                            onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                                            className={`p-2 border rounded-xl text-xs font-black uppercase tracking-tighter outline-none focus:ring-2 focus:ring-brand-purple ${
                                                order.status === 'Entregue' ? 'bg-green-50 text-green-700 border-green-200' : 
                                                order.status === 'Pedido Confirmado' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                                'bg-brand-orange/10 text-brand-orange border-brand-orange/20'
                                            }`}
                                        >
                                            {Object.values(OrderStatus).map(status => (
                                                <option key={status} value={status} className="bg-white text-gray-700">{status}</option>
                                            ))}
                                        </select>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-20 text-center font-bold text-gray-300 italic">
                                        Nenhum pedido registrado no sistema.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                    <p className="text-[10px] font-black uppercase text-blue-400 mb-1">Aguardando</p>
                    <p className="text-3xl font-black text-blue-700">{orders.filter(o => o.status !== OrderStatus.Delivered).length}</p>
                </div>
                <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                    <p className="text-[10px] font-black uppercase text-green-400 mb-1">Entregues</p>
                    <p className="text-3xl font-black text-green-700">{orders.filter(o => o.status === OrderStatus.Delivered).length}</p>
                </div>
                <div className="bg-brand-purple/5 p-6 rounded-2xl border border-brand-purple/10">
                    <p className="text-[10px] font-black uppercase text-brand-purple/40 mb-1">Receita Total</p>
                    <p className="text-3xl font-black text-brand-purple">R$ {orders.reduce((acc, o) => acc + o.total, 0).toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
};

export default AdminOrdersPage;
