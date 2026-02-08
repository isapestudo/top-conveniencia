
// FIX: Import LoyaltySettings from types.ts and remove local definition.
import { Challenge, LoyaltySettings } from '../types';

// Aligned with LoyaltySettings interface in types.ts
export const mockLoyaltySettings: LoyaltySettings = {
    percentage: 5,
    minPurchase: 200,
    requiredPoints: 10000,
    requiredSpent: 1000,
};

export const mockChallenges: Challenge[] = [
    { id: 'c1', title: 'Compre 3 bebidas esta semana', description: 'Compre 3 produtos da categoria "Bebidas" e ganhe 50 pontos extras.', points: 50, isCompleted: true },
    { id: 'c2', title: 'Primeira compra do mês', description: 'Faça sua primeira compra em Novembro e ganhe 20 pontos.', points: 20, isCompleted: false },
    { id: 'c3', title: 'Gaste R$100 em Snacks', description: 'Acumule R$100 em compras na categoria "Snacks" e ganhe 100 pontos.', points: 100, isCompleted: false },
];
