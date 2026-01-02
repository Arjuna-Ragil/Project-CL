import { useState, useEffect } from 'react';
import { financialService, type Transaction, type Category, type Goal } from '../services/financialService';

export interface DashboardMetrics {
    totalIncome: number;
    totalExpense: number;
    balance: number;
    budgetStatus: number; // Percentage (0-100+)
    dailySafeToSpend: number;
    breakdown: {
        needs: number;
        wants: number;
        savings: number;
        invest: number;
        others: number;
    };
    goalsTotalSaved: number;
}

export const useFinancialDashboard = () => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [goals, setGoals] = useState<Goal[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [metrics, setMetrics] = useState<DashboardMetrics>({
        totalIncome: 0,
        totalExpense: 0,
        balance: 0,
        budgetStatus: 0,
        dailySafeToSpend: 0,
        breakdown: { needs: 0, wants: 0, savings: 0, invest: 0, others: 0 },
        goalsTotalSaved: 0
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [txData, catData, goalData] = await Promise.all([
                    financialService.getTransactions(),
                    financialService.getCategories(),
                    financialService.getGoals()
                ]);

                setTransactions(txData);
                setCategories(catData);
                setGoals(goalData);

                calculateMetrics(txData, catData, goalData);
            } catch (err) {
                console.error("Failed to fetch financial data", err);
                setError("Failed to load dashboard data");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const calculateMetrics = (txs: Transaction[], cats: Category[], goals: Goal[]) => {
        let income = 0;
        let expense = 0;
        const breakdown = { needs: 0, wants: 0, savings: 0, invest: 0, others: 0 };

        // Helper to map category ID to bucket
        const categoryMap = new Map<number, string>();
        cats.forEach(c => categoryMap.set(c.id, c.bucket?.toLowerCase() || 'others'));

        txs.forEach(tx => {
            // Determine if it's income or expense based on Category Type or Amount sign
            // Assuming Category has 'type' which could be 'income' or 'expense'
            // We need to fetch the category for this transaction to know the type/bucket
            const bucket = categoryMap.get(tx.category_id) || 'others';
            const category = cats.find(c => c.id === tx.category_id);

            if (category?.type === 'income') {
                income += tx.amount;
            } else {
                expense += tx.amount;
                // Add to breakdown
                switch (bucket) {
                    case 'needs': breakdown.needs += tx.amount; break;
                    case 'wants': breakdown.wants += tx.amount; break;
                    case 'savings': breakdown.savings += tx.amount; break;
                    case 'invest': breakdown.invest += tx.amount; break;
                    default: breakdown.others += tx.amount; break;
                }
            }
        });

        const balance = income - expense;
        const budgetStatus = income > 0 ? (expense / income) * 100 : 0;

        // Goals total saved
        const goalsSaved = goals.reduce((acc, g) => acc + g.saved_amount, 0);

        // Safe to spend
        // Logic: (Balance - Planned Savings?) / Days remaining? 
        // User asked for "Daily safe to spend". Simple version: Balance / Days remaining in month.
        const today = new Date();
        const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        const daysRemaining = Math.max(1, lastDayOfMonth.getDate() - today.getDate()); // Prevent div by 0
        const dailySafe = balance / daysRemaining;

        setMetrics({
            totalIncome: income,
            totalExpense: expense,
            balance,
            budgetStatus,
            dailySafeToSpend: dailySafe,
            breakdown,
            goalsTotalSaved: goalsSaved
        });
    };

    return { metrics, loading, error, transactions, categories, goals };
};
