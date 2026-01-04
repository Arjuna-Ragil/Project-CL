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
        let targetCategoryName = '';
        if (sourceName === 'General Savings') targetCategoryName = 'General Savings';
        if (sourceName === 'invest') targetCategoryName = 'General Investment';

        if (!targetCategoryName) return 0;

        const category = categories.find(c => c.name === targetCategoryName);
        if (!category) return 0;

        const balance = (transactions || [])
            .filter((t: Transaction) => t.category_id === category.id)
            .reduce((sum: number, t: Transaction) => sum + t.amount, 0);

        return balance;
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
        }

        if (source === 'invest') {
            const balance = getAvailableBalance('invest');
            if (valAmount > balance) {
                setError(`Insufficient Investment Funds! Available: ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(balance)}`);
                return;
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
