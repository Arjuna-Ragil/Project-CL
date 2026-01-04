import React, { useState, useEffect } from 'react';
import { X, Target, DollarSign, Clock, AlertCircle } from 'lucide-react';
import type { Goal } from '../services/financialService';

interface AddGoalModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: any) => Promise<void>;
    goal?: Goal | null;
}

const AddGoalModal: React.FC<AddGoalModalProps> = ({ isOpen, onClose, onSave, goal }) => {
    const [name, setName] = useState('');
    const [targetAmount, setTargetAmount] = useState<string>('');
    const [savedAmount, setSavedAmount] = useState<string>('');
    const [targetDaily, setTargetDaily] = useState<string>('');
    const [deadline, setDeadline] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('active');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Initialize logic
    useEffect(() => {
        if (isOpen) {
            if (goal) {
                // Edit Mode
                setName(goal.name);
                setTargetAmount(goal.target_amount.toString());
                setSavedAmount(goal.saved_amount.toString());
                setTargetDaily(goal.target_daily.toString()); // Ensure backend sends this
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

        return (remaining / diffDays).toFixed(2); // Keep decimals for accuracy then maybe round for UI? Let's keep strict
    };

    // Handlers for "Smart Fields"
    const handleTargetDailyChange = (val: string) => {
        setTargetDaily(val);
        const daily = parseFloat(val);
        const tgt = parseFloat(targetAmount) || 0;
        const svd = parseFloat(savedAmount) || 0;

        if (daily > 0 && tgt > svd) {
            const newDeadline = calculateDeadline(tgt, svd, daily);
            setDeadline(newDeadline);
        }
    };

    const handleDeadlineChange = (val: string) => {
        setDeadline(val);
        const tgt = parseFloat(targetAmount) || 0;
        const svd = parseFloat(savedAmount) || 0;

        if (val && tgt > svd) {
            const newDaily = calculateDaily(tgt, svd, val);
            setTargetDaily(newDaily);
        }
    };

    const handleTargetAmountChange = (val: string) => {
        setTargetAmount(val);
        // If we change target, and we have a daily set, recalculate deadline.
        // OR if we have deadline set, recalculate daily? 
        // User requested: "If user input target daily, deadline auto. If deadline input, target daily auto."
        // Strategy: Use the "Last Touched" logic? 
        // Simpler: If Daily is set (and valid), prioritize calculating Deadline.

        const tgt = parseFloat(val) || 0;
        const svd = parseFloat(savedAmount) || 0;
        const daily = parseFloat(targetDaily);

        if (daily > 0) {
            const newDeadline = calculateDeadline(tgt, svd, daily);
            setDeadline(newDeadline);
        } else if (deadline) {
            const newDaily = calculateDaily(tgt, svd, deadline);
            setTargetDaily(newDaily);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await onSave({
                name,
                target_amount: parseFloat(targetAmount) || 0,
                saved_amount: parseFloat(savedAmount) || 0,
                target_daily: parseFloat(targetDaily) || 0,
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

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl transform transition-all flex flex-col max-h-[90vh] overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        <Target className="text-blue-600" size={24} />
                        {goal ? 'Edit Goal' : 'New Goal'}
                    </h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <div className="overflow-y-auto p-6">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Goal Name</label>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none text-slate-700 font-medium placeholder:text-slate-400"
                                placeholder="e.g. New Macbook"
                            />
                        </div>

                        {/* Money Row */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Target Amount</label>
                                <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                                        <DollarSign size={16} />
                                    </div>
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        value={targetAmount}
                                        onChange={(e) => handleTargetAmountChange(e.target.value)}
                                        className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none text-slate-700 font-medium"
                                        placeholder="0"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Current Savings</label>
                                <div className="relative">
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                                        <DollarSign size={16} />
                                    </div>
                                    <input
                                        type="number"
                                        min="0"
                                        value={savedAmount}
                                        onChange={(e) => {
                                            setSavedAmount(e.target.value);
                                            // Recalculate remaining logic if needed? 
                                            // For simplicity, let's just update the dependent field if set.
                                            if (targetDaily) handleTargetDailyChange(targetDaily);
                                            else if (deadline) handleDeadlineChange(deadline);
                                        }}
                                        className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none text-slate-700 font-medium"
                                        placeholder="0"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Planning Row */}
                        <div className="grid grid-cols-2 gap-4 bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                            <div className="col-span-2 flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">
                                <Clock size={12} />
                                Planning Strategy
                            </div>

                            {/* Target Daily */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Target Daily Saving</label>
                                <div className="relative">
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={targetDaily}
                                        onChange={(e) => handleTargetDailyChange(e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none text-slate-700 text-sm"
                                        placeholder="Auto if deadline set"
                                    />
                                </div>
                            </div>

                            {/* Deadline */}
                            <div>
                                <label className="block text-xs font-semibold text-slate-600 mb-1">Target Deadline</label>
                                <div className="relative">
                                    <input
                                        type="date"
                                        value={deadline}
                                        onChange={(e) => handleDeadlineChange(e.target.value)}
                                        className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none text-slate-700 text-sm"
                                    />
                                </div>
                            </div>

                            <div className="col-span-2 text-[10px] text-blue-400/80 flex items-start gap-1">
                                <AlertCircle size={10} className="mt-0.5" />
                                <span>Adjust either field above to auto-calculate the other based on remaining amount.</span>
                            </div>
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Status</label>
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none text-slate-700 font-medium bg-white"
                            >
                                <option value="active">Active (On Progress)</option>
                                <option value="paused">Paused</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Description <span className="text-slate-400 font-normal">(Optional)</span></label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all outline-none text-slate-700 resize-none header-input placeholder:text-slate-400"
                                placeholder="Why do you want this?"
                            />
                        </div>

                        {/* Actions */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-3 bg-slate-900 hover:bg-black text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isSubmitting ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>
                                        {goal ? 'Save Changes' : 'Create Goal'}
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddGoalModal;
