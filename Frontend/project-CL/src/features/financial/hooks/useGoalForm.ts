import { useState, useEffect } from 'react';
import type { Goal } from '../services/financialService';

export const useGoalForm = (isOpen: boolean, goal?: Goal | null, onSave?: (data: any) => Promise<void>, onClose?: () => void) => {
    const [name, setName] = useState('');
    const [targetAmount, setTargetAmount] = useState<string>('');
    const [savedAmount, setSavedAmount] = useState<string>('');
    const [targetDaily, setTargetDaily] = useState<string>('');
    const [deadline, setDeadline] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('active');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Helper functions
    const formatVal = (num: number) => new Intl.NumberFormat('id-ID').format(num);
    const parseVal = (str: string) => Number(str.replace(/\./g, '').replace(/\D/g, '') || 0);
    const formatInput = (val: string) => {
        const raw = val.replace(/\D/g, '');
        const truncated = raw.slice(0, 17);
        return truncated ? new Intl.NumberFormat('id-ID').format(BigInt(truncated)) : '';
    };

    // Initialize logic
    useEffect(() => {
        if (isOpen) {
            if (goal) {
                // Edit Mode
                setName(goal.name);
                setTargetAmount(formatVal(goal.target_amount));
                setSavedAmount(formatVal(goal.saved_amount));
                setTargetDaily(formatVal(goal.target_daily || 0));
                setDeadline(goal.deadline ? new Date(goal.deadline).toISOString().split('T')[0] : '');
                setDescription(goal.description || '');
                setStatus(goal.status || 'active');
            } else {
                // Add Mode
                setName('');
                setTargetAmount('');
                setSavedAmount('0');
                setTargetDaily('');
                setDeadline('');
                setDescription('');
                setStatus('active');
            }
        }
    }, [isOpen, goal]);

    // Auto-Calculation Logic
    const calculateDeadline = (target: number, saved: number, daily: number) => {
        if (daily <= 0) return '';
        const remaining = target - saved;
        if (remaining <= 0) return new Date().toISOString().split('T')[0];

        const daysNeeded = Math.ceil(remaining / daily);
        const date = new Date();
        date.setDate(date.getDate() + daysNeeded);
        return date.toISOString().split('T')[0];
    };

    const calculateDaily = (target: number, saved: number, dateString: string) => {
        if (!dateString) return '';
        const remaining = target - saved;
        if (remaining <= 0) return '0';

        const today = new Date();
        const futureDate = new Date(dateString);

        // Difference in days
        const diffTime = futureDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 0) return remaining.toString(); // If today or past, need all today

        return (remaining / diffDays).toFixed(2);
    };

    // Handlers for "Smart Fields"
    const handleTargetDailyChange = (val: string) => {
        const formatted = formatInput(val);
        setTargetDaily(formatted);

        const daily = parseVal(formatted);
        const tgt = parseVal(targetAmount);
        const svd = parseVal(savedAmount);

        if (daily > 0 && tgt > svd) {
            const newDeadline = calculateDeadline(tgt, svd, daily);
            setDeadline(newDeadline);
        }
    };

    const handleDeadlineChange = (val: string) => {
        setDeadline(val);
        const tgt = parseVal(targetAmount);
        const svd = parseVal(savedAmount);

        if (val && tgt > svd) {
            const newDaily = calculateDaily(tgt, svd, val);
            const dailyNum = Math.ceil(Number(newDaily));
            setTargetDaily(formatVal(dailyNum));
        }
    };

    const handleTargetAmountChange = (val: string) => {
        const formatted = formatInput(val);
        setTargetAmount(formatted);

        const tgt = parseVal(formatted);
        const svd = parseVal(savedAmount);
        const daily = parseVal(targetDaily);

        if (daily > 0) {
            const newDeadline = calculateDeadline(tgt, svd, daily);
            setDeadline(newDeadline);
        } else if (deadline) {
            const newDaily = calculateDaily(tgt, svd, deadline);
            const dailyNum = Math.ceil(Number(newDaily));
            setTargetDaily(formatVal(dailyNum));
        }
    };

    const handleSavedAmountChange = (val: string) => {
        const formatted = formatInput(val);
        setSavedAmount(formatted);

        const svd = parseVal(formatted);
        const tgt = parseVal(targetAmount);
        const daily = parseVal(targetDaily);

        if (targetDaily && daily > 0) {
            const newDeadline = calculateDeadline(tgt, svd, daily);
            setDeadline(newDeadline);
        } else if (deadline) {
            const newDaily = calculateDaily(tgt, svd, deadline);
            const dailyNum = Math.ceil(Number(newDaily));
            setTargetDaily(formatVal(dailyNum));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!onSave || !onClose) return;

        setIsSubmitting(true);
        try {
            await onSave({
                name,
                target_amount: parseVal(targetAmount),
                saved_amount: parseVal(savedAmount),
                target_daily: parseVal(targetDaily),
                deadline: deadline ? new Date(deadline).toISOString() : null,
                description,
                status
            });
            onClose();
        } catch (error) {
            console.error("Failed to save goal", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        formState: {
            name, targetAmount, savedAmount, targetDaily, deadline, description, status, isSubmitting
        },
        setters: {
            setName, setDescription, setStatus
        },
        handlers: {
            handleTargetAmountChange,
            handleSavedAmountChange,
            handleTargetDailyChange,
            handleDeadlineChange,
            handleSubmit
        }
    };
};
