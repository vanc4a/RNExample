export type SubscriptionPlan = {
    id: string;
    title: string;
    price: string;
    periodLabel: string;
    description: string;
    badge?: string;
};

export const MOCK_SUBSCRIPTIONS: SubscriptionPlan[] = [
    {
        id: 'monthly',
        title: 'Месяц',
        price: '299 ₽',
        periodLabel: '/месяц',
        description: 'Гибкий доступ ко всем premium-функциям.',
    },
    {
        id: 'yearly',
        title: 'Год',
        price: '1 790 ₽',
        periodLabel: '/год',
        description: 'Лучшее предложение: экономия до 50% за год.',
        badge: 'Выгодно',
    },
];
