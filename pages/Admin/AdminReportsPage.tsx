
import React, { useState, useMemo } from 'react';
import { mockOrders } from '../../data/mock';
import { Order, OrderStatus } from '../../types';

type ReportType = 'daily' | 'monthly';

// Helpers
const formatDateForInput = (date: Date): string => date.toISOString().split('T')[0];

const isSameDay = (d1: Date, d2: Date) => 
    d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth() && d1.getDate() === d2.getDate();

const isSameMonth = (d1: Date, month: number, year: number) => 
    d1.getFullYear() === year && d1.getMonth() === month;

interface ReportData {
    totalSales: number;
    totalOrders: number;
    averageTicket: number;
    salesByDelivery: { delivery: number; pickup: number; };
    totalDeliveryFees: number;
    totalDiscounts: number;
    ordersList: Order[];
}

const StatCard: React.FC<{ title: string; value: string; color: 'purple' | 'orange' | 'green' }> = ({ title, value, color }) => {
    const colors = {
        purple: 'text-brand-purple bg-purple-50/50 border-purple-100',
        orange: 'text-brand-orange bg-orange-50/50 border-orange-100',
        green: 'text-green-600 bg-green-50/50 border-green-100'
    };
    return (
        <div className={`p-6 rounded-3xl border shadow-sm ${colors[color]}`}>
            <h3 className="text-[10px] font-black uppercase tracking-widest opacity-60">{title}</h3>
            <p className="text-3xl font-black mt-1 tracking-tighter">{value}</p>
        </div>
    );
};

const AdminReportsPage: React.FC = () => {
    const [reportType, setReportType] = useState<ReportType>('daily');
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

    const months = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];

    const reportData: ReportData | null = useMemo(() => {
        const filteredOrders = mockOrders.filter(order => {
            const orderDate = new Date(order.date);
            const isCompleted = order.status === OrderStatus.Delivered || order.status === OrderStatus.PickedUp;
            
            if (!isCompleted) return false;

            if (reportType === 'daily') {
                return isSameDay(orderDate, selectedDate);
            } else {
                return isSameMonth(orderDate, selectedMonth, selectedYear);
            }
        });

        if (filteredOrders.length === 0) return null;

        const totalSales = filteredOrders.reduce((sum, o) => sum + o.total, 0);
        const totalOrders = filteredOrders.length;
        const totalDeliveryFees = filteredOrders.reduce((sum, o) => sum + o.deliveryFee, 0);
        const totalDiscounts = filteredOrders.reduce((sum, o) => sum + (o.discountAmount || 0), 0);
        
        const salesByDelivery = filteredOrders.reduce((acc, o) => {
            acc[o.deliveryType] += o.total;
            return acc;
        }, { delivery: 0, pickup: 0 });

        return {
            totalSales,
            totalOrders,
            averageTicket: totalSales / totalOrders,
            salesByDelivery,
            totalDeliveryFees,
            totalDiscounts,
            ordersList: filteredOrders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        };
    }, [reportType, selectedDate, selectedMonth, selectedYear]);

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-20">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-brand-purple tracking-tighter uppercase">Relatórios</h1>
                    <p className="text-gray-400 font-bold text-sm">Performance da sua conveniência</p>
                </div>

                <div className="flex p-1 bg-gray-100 rounded-2xl w-full lg:w-auto border border-gray-50">
                    <button 
                        onClick={() => setReportType('daily')}
                        className={`flex-1 lg:px-8 py-3 rounded-xl font-black text-[10px] uppercase transition-all ${reportType === 'daily' ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-400 hover:text-brand-purple'}`}
                    >
                        Diário
                    </button>
                    <button 
                        onClick={() => setReportType('monthly')}
                        className={`flex-1 lg:px-8 py-3 rounded-xl font-black text-[10px] uppercase transition-all ${reportType === 'monthly' ? 'bg-white shadow-sm text-brand-purple' : 'text-gray-400 hover:text-brand-purple'}`}
                    >
                        Mensal
                    </button>
                </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 flex flex-wrap items-center gap-4">
                {reportType === 'daily' ? (
                    <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-black uppercase text-gray-300 tracking-widest ml-1">Dia</label>
                        <input
                            type="date"
                            value={formatDateForInput(selectedDate)}
                            onChange={(e) => setSelectedDate(new Date(e.target.value + 'T00:00:00'))}
                            className="px-4 py-3 bg-white border border-gray-200 rounded-2xl font-black text-gray-700 outline-none focus:border-brand-purple focus:ring-4 focus:ring-brand-purple/5 transition-all"
                        />
                    </div>
                ) : (
                    <div className="flex flex-wrap gap-4">
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-black uppercase text-gray-300 tracking-widest ml-1">Mês</label>
                            <select 
                                value={selectedMonth}
                                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                                className="px-4 py-3 bg-white border border-gray-200 rounded-2xl font-black text-gray-700 outline-none focus:border-brand-purple transition-all"
                            >
                                {months.map((m, i) => <option key={m} value={i}>{m}</option>)}
                            </select>
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-black uppercase text-gray-300 tracking-widest ml-1">Ano</label>
                            <select 
                                value={selectedYear}
                                onChange={(e) => setSelectedYear(Number(e.target.value))}
                                className="px-4 py-3 bg-white border border-gray-200 rounded-2xl font-black text-gray-700 outline-none focus:border-brand-purple transition-all"
                            >
                                {[2023, 2024, 2025, 2026].map(y => <option key={y} value={y}>{y}</option>)}
                            </select>
                        </div>
                    </div>
                )}
            </div>

            {reportData ? (
                <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <StatCard title="Vendas Líquidas" value={`R$ ${reportData.totalSales.toFixed(2)}`} color="purple" />
                        <StatCard title="Total Pedidos" value={reportData.totalOrders.toString()} color="orange" />
                        <StatCard title="Ticket Médio" value={`R$ ${reportData.averageTicket.toFixed(2)}`} color="green" />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-1 bg-white p-8 rounded-3xl shadow-xl border border-gray-100 h-fit">
                            <h2 className="text-xl font-black text-gray-950 mb-6 flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-brand-orange rounded-full"></span>
                                Canais
                            </h2>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center p-4 bg-gray-50/50 border border-gray-100 rounded-2xl">
                                    <span className="text-gray-400 font-black uppercase text-[10px]">Delivery</span>
                                    <span className="font-black text-gray-800">R$ {reportData.salesByDelivery.delivery.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between items-center p-4 bg-gray-50/50 border border-gray-100 rounded-2xl">
                                    <span className="text-gray-400 font-black uppercase text-[10px]">Retirada</span>
                                    <span className="font-black text-gray-800">R$ {reportData.salesByDelivery.pickup.toFixed(2)}</span>
                                </div>
                                <div className="pt-4 border-t border-dashed border-gray-100 mt-4 space-y-2">
                                    <div className="flex justify-between text-xs px-2">
                                        <span className="text-gray-300 font-bold">Taxas Entrega</span>
                                        <span className="font-black text-green-500">R$ {reportData.totalDeliveryFees.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-xs px-2">
                                        <span className="text-gray-300 font-bold">Descontos</span>
                                        <span className="font-black text-red-400">- R$ {reportData.totalDiscounts.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                            <h2 className="text-xl font-black text-gray-950 mb-6 flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-brand-purple rounded-full"></span>
                                Pedidos ({reportData.totalOrders})
                            </h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="text-[10px] font-black uppercase text-gray-300 tracking-widest border-b border-gray-50">
                                            <th className="pb-4">ID / Data</th>
                                            <th className="pb-4">Pagamento</th>
                                            <th className="pb-4 text-right">Valor</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {reportData.ordersList.map(order => (
                                            <tr key={order.id} className="group hover:bg-gray-50/50 transition-colors">
                                                <td className="py-4">
                                                    <p className="font-black text-brand-purple text-sm">#{order.id.slice(-6)}</p>
                                                    <p className="text-[10px] text-gray-300 font-bold uppercase">{new Date(order.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                                                </td>
                                                <td className="py-4">
                                                    <span className="text-[9px] font-black bg-gray-100 text-gray-400 px-2 py-1 rounded-lg uppercase">
                                                        {order.paymentMethod}
                                                    </span>
                                                </td>
                                                <td className="py-4 text-right">
                                                    <p className="font-black text-gray-800">R$ {order.total.toFixed(2)}</p>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="text-center py-24 bg-white rounded-3xl shadow-xl border border-dashed border-gray-100">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-200">
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 2v-6m-8 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    </div>
                    <h2 className="text-2xl font-black text-gray-300 uppercase tracking-tighter">Nenhuma venda.</h2>
                </div>
            )}
        </div>
    );
};

export default AdminReportsPage;
