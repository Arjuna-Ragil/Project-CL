import { useState, useEffect } from 'react';
import type { Category, Transaction } from '../services/financialService';

export const useTransactionForm = (
    isOpen: boolean,
    onSave: (data: any) => Promise<void>,
    categories: Category[],
    transactions?: Transaction[],
    transaction?: Transaction | null,
    onClose?: () => void
) => {
    const [amount, setAmount] = useState('');
    const [categoryId, setCategoryId] = useState<number | ''>('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [description, setDescription] = useState('');
    const [source, setSource] = useState<string>('income');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (isOpen && transaction) {
            setAmount(new Intl.NumberFormat('id-ID').format(transaction.amount));
            setCategoryId(transaction.category_id);
            // Ensure date is in YYYY-MM-DD format for input
            setDate(new Date(transaction.date).toISOString().split('T')[0]);
            setDescription(transaction.description);
            setSource(transaction.source || 'income');
            setError(null);
        } else if (isOpen) {
            // Reset
            setAmount('');
            setCategoryId('');
            setDate(new Date().toISOString().split('T')[0]);
            setDescription('');
            setSource('income');
            setError(null);
        }
    }, [isOpen, transaction]);

    const getAvailableBalance = (sourceName: string) => {
        if (sourceName === 'General Savings') {
            const category = categories.find(c => c.name === 'General Savings');
            if (!category) return 0;
            return (transactions || [])
                .filter(t => t.category_id === category.id)
                .reduce((sum, t) => sum + t.amount, 0);
        }

        if (sourceName === 'invest') {
            // Sum all categories in 'invest' bucket
            const investCategories = categories.filter(c => c.bucket === 'invest');
            const investCatIds = investCategories.map(c => c.id);

            return (transactions || [])
                .filter(t => investCatIds.includes(t.category_id))
                .reduce((sum, t) => sum + t.amount, 0);
        }

        if (sourceName === 'income') {
            // Calculate Wallet Balance: Income - Expense
            // Replicating logic from useFinancialDashboard
            let income = 0;
            let expense = 0;

            // Helper map
            const categoryMap = new Map<number, string>();
            categories.forEach(c => categoryMap.set(c.id, c.type));

            (transactions || []).forEach(tx => {
                const type = categoryMap.get(tx.category_id) || 'expense';
                if (type === 'income') {
                    income += tx.amount;
                } else {
                    // Exclude Reallocations from raw expense sum to match dashboard balance
                    const isReallocation = (tx.source === 'Reallocation');
                    if (!isReallocation) {
                        expense += tx.amount;
                    }
                }
            });
            return income - expense;
        }

        return 0;
    };

    const handleAmountChange = (val: string) => {
        const raw = val.replace(/\D/g, '');
        const truncated = raw.slice(0, 17);
        const formatted = truncated ? new Intl.NumberFormat('id-ID').format(BigInt(truncated)) : '';
        setAmount(formatted);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        if (!categoryId || !amount) return;

        const valAmount = Number(amount.replace(/\./g, ''));

        // Validation: Check Source Funds
        if (source === 'General Savings') {
            const balance = getAvailableBalance('General Savings');
            if (valAmount > balance) {
                setError(`Insufficient General Savings! Available: ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(balance)}`);
                return;
            }
        } else if (source === 'invest') {
            const balance = getAvailableBalance('invest');
            if (valAmount > balance) {
                setError(`Insufficient Investment Funds! Available: ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(balance)}`);
                return;
            }
        } else if (source === 'income') {
            // Validation: Income -> Expense check (Wallet Balance)
            const targetCat = categories.find(c => c.id === Number(categoryId));
            if (targetCat && targetCat.type !== 'income') {
                const balance = getAvailableBalance('income');
                if (valAmount > balance) {
                    setError(`Insufficient Wallet Balance! Available: ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(balance)}`);
                    return;
                }
            }
        }

        setLoading(true);
        try {
            const submissionDate = transaction ? transaction.date : new Date().toISOString();

            await onSave({
                category_id: Number(categoryId),
                amount: valAmount,
                date: submissionDate,
                description,
                source
            });

            if (!transaction && onClose) {
                // Should we close? The parent usually handles close.
                // Or just reset? 
                setAmount('');
                setCategoryId('');
                setDate(new Date().toISOString().split('T')[0]);
                setDescription('');
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return {
        formState: { amount, categoryId, date, description, source, loading, error },
        setters: { setAmount, setCategoryId, setDate, setDescription, setSource },
        handlers: { handleAmountChange, handleSubmit }
    };
};
