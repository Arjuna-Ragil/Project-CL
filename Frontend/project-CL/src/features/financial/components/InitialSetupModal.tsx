import React, { useState, useEffect } from 'react';
import { Wallet, PiggyBank, AlertCircle, ArrowRight } from 'lucide-react';

interface InitialSetupModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: { income: number; savings: number }) => void;
}

const InitialSetupModal: React.FC<InitialSetupModalProps> = ({ isOpen, onSave }) => {
    const [income, setIncome] = useState<string>('');
    const [savings, setSavings] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    // Reset when opening
    useEffect(() => {
        if (isOpen) {
            setIncome('');
            setSavings('');
            setError(null);
        }
    }, [isOpen]);

    const parseValue = (val: string) => Number(val.replace(/\./g, '') || 0);

    const calculateRemaining = () => {
        const inc = parseValue(income);
        const sav = parseValue(savings);
        return inc - sav;
    };

    const remaining = calculateRemaining();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const inc = parseValue(income);
        const sav = parseValue(savings);

        if (inc <= 0) {
            setError("Initial Income must be greater than 0");
            return;
        }

        if (remaining < 0) {
            setError("Allocations cannot exceed Initial Income");
            return;
        }

        onSave({ income: inc, savings: sav });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Welcome! 👋</h2>
                        <p className="text-sm text-slate-500 mt-1">Let's set up your starting balance.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                    {/* Error Alert */}
                    {error && (
                        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-center gap-2">
                            <AlertCircle size={16} />
                            {error}
                        </div>
                    )}

                    {/* 1. Initial Income */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                            <Wallet size={16} className="text-blue-500" />
                            Current Wallet Balance
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">Rp</span>
                            <input
                                type="text"
                                value={income}
                                onChange={(e) => {
                                    const raw = e.target.value.replace(/\D/g, '');
                                    const truncated = raw.slice(0, 17);
                                    const formatted = truncated ? new Intl.NumberFormat('id-ID').format(BigInt(truncated)) : '';
                                    setIncome(formatted);
                                    setError(null);
                                }}
                                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-lg font-bold text-slate-800 placeholder:text-slate-300 transition-all"
                                placeholder="0"
                                required
                            />
                        </div>
                        <p className="text-xs text-slate-400">Total liquid cash you have right now.</p>
                    </div>

                    <div className="relative py-2">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
                        <div className="relative flex justify-center"><span className="bg-white px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Allocate Funds (Optional)</span></div>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {/* 2. General Savings */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                                <PiggyBank size={14} className="text-cyan-500" />
                                General Savings Allocation
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">Rp</span>
                                <input
                                    type="text"
                                    value={savings}
                                    onChange={(e) => {
                                        const raw = e.target.value.replace(/\D/g, '');
                                        const truncated = raw.slice(0, 17);
                                        const formatted = truncated ? new Intl.NumberFormat('id-ID').format(BigInt(truncated)) : '';
                                        setSavings(formatted);
                                    }}
                                    className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 font-mono text-sm text-slate-800"
                                    placeholder="0"
                                />
                            </div>
                            <p className="text-xs text-slate-400">Funds set aside for future goals (not available for daily spending).</p>
                        </div>
                    </div>

                    {/* Summary Card */}
                    <div className={`p-4 rounded-xl border ${remaining < 0 ? 'bg-red-50 border-red-100' : 'bg-slate-50 border-slate-100'} transition-all`}>
                        <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-semibold text-slate-500">Remaining in Wallet</span>
                            <span className={`font-mono font-bold ${remaining < 0 ? 'text-red-500' : 'text-slate-700'}`}>
                                {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(remaining)}
                            </span>
                        </div>
                        {remaining < 0 && (
                            <p className="text-xs text-red-500 mt-1">Allocation exceeds balance!</p>
                        )}
                    </div>

                    {/* Actions */}
                    <button
                        type="submit"
                        className="w-full py-3.5 bg-slate-900 hover:bg-black text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                    >
                        Start Dashboard <ArrowRight size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default InitialSetupModal;
