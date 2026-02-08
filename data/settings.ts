
import { SiteSettings } from '../types';

export const mockSiteSettings: SiteSettings = {
    storeName: 'Top Conveniência',
    logoUrl: '',
    phone: '(11) 1234-5678',
    whatsapp: '(11) 91234-5678',
    contactEmail: 'contato@topconveniencia.com',
    address: 'Rua Fictícia, 123 - Centro',
    instagram: 'https://instagram.com/topconveniencia',
    pixLink: 'https://nubank.com.br/pagar/exemplo-pix',
    categories: ['Bebidas', 'Snacks', 'Doces', 'Padaria', 'Higiene', 'Outros'],
    neighborhoods: [
        { id: '1', name: 'Centro', fee: 5.00 },
        { id: '2', name: 'Jardim América', fee: 7.50 },
        { id: '3', name: 'Vila Nova', fee: 10.00 },
        { id: '4', name: 'Santa Rosa', fee: 12.00 }
    ],
    loyalty: {
        percentage: 5,
        minPurchase: 200,
        requiredPoints: 10000,
        requiredSpent: 1000
    }
};
