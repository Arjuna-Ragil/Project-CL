import React, { useState } from 'react';
import { Target, TrendingUp, AlertCircle, CheckCircle2, PiggyBank, Wallet, Briefcase, Heart, ShoppingBag, Leaf, Zap, Coffee } from 'lucide-react';
import type { DashboardMetrics } from '../../hooks/useFinancialDashboard';

interface BudgetingViewProps {
    metrics: DashboardMetrics;
}

const BudgetingView: React.FC<BudgetingViewProps> = ({ metrics }) => {
    const { totalIncome, breakdown } = metrics;
    const [strategy, setStrategy] = useState<'balanced' | 'aggressive' | 'relaxed'>('balanced');

    // Helper to format currency
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    };

    // Strategy Definitions
    const strategies = {
        balanced: {
            name: "Balanced",
            description: "50/30/20 Rule",
            ratios: { needs: 0.5, wants: 0.3, saving: 0.1, invest: 0.1 },
            icon: Leaf,
            color: "text-emerald-500 bg-emerald-50"
        },
        aggressive: {
            name: "Saver",
            description: "Aggressive Saving",
            ratios: { needs: 0.5, wants: 0.1, saving: 0.2, invest: 0.2 },
            icon: Zap,
            color: "text-indigo-500 bg-indigo-50"
        },
        relaxed: {
            name: "Spender",
            description: "Relaxed Lifestyle",
            ratios: { needs: 0.5, wants: 0.4, saving: 0.05, invest: 0.05 },
            icon: Coffee,
            color: "text-orange-500 bg-orange-50"
        }
    };

    const currentStrategy = strategies[strategy];

    // Calculate Targets based on Strategy
    const targets = {
        needs: totalIncome * currentStrategy.ratios.needs,
        wants: totalIncome * currentStrategy.ratios.wants,
        saving: totalIncome * currentStrategy.ratios.saving,
        invest: totalIncome * currentStrategy.ratios.invest
    };

    // Card Component
    const BudgetCard = ({
        title,
        icon: Icon,
        actual,
        target,
        colorClass,
        bgClass,
        description
    }: {
        title: string;
        icon: any;
        actual: number;
        target: number;
        colorClass: string;
        bgClass: string;
        description: string;
    }) => {
        const percentUsed = target > 0 ? (actual / target) * 100 : 0;
        const isOverBudget = actual > target;
        const remaining = target - actual;

        return (
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col h-full relative overflow-hidden">
                {/* Background Decor */}
                <div className={`absolute top-0 right-0 p-4 opacity-5 ${colorClass}`}>
                    <Icon size={120} />
                </div>

                <div className="flex justify-between items-start mb-4 relative z-10">
                    <div className={`p-3 rounded-xl ${bgClass} ${colorClass}`}>
                        <Icon size={24} />
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold border ${isOverBudget ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                        {isOverBudget ? 'Over Budget' : 'On Track'}
                    </div>
                </div>

                <h3 className="text-slate-500 font-medium text-sm uppercase tracking-wider mb-1">{title}</h3>
                <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-2xl font-bold text-slate-800">{formatCurrency(actual)}</span>
                    <span className="text-sm text-slate-400">/ {formatCurrency(target)}</span>
                </div>
                <p className="text-xs text-slate-400 mb-6">{description}</p>

                {/* Progress Bar */}
                <div className="w-full bg-slate-100 rounded-full h-2.5 mb-2 overflow-hidden">
                    <div
                        className={`h-2.5 rounded-full transition-all duration-500 ${isOverBudget ? 'bg-rose-500' : colorClass.replace('text-', 'bg-')}`}
                        style={{ width: `${Math.min(percentUsed, 100)}%` }}
                    ></div>
                </div>

                <div className="flex justify-between items-center text-xs mt-auto">
                    <span className="font-semibold text-slate-600">{percentUsed.toFixed(0)}% Used</span>
                    <span className={`${remaining < 0 ? 'text-rose-500 font-bold' : 'text-slate-400'}`}>
                        {remaining < 0 ? `${formatCurrency(Math.abs(remaining))} Over` : `${formatCurrency(remaining)} Left`}
                    </span>
                </div>
            </div>
        );
    };

    return (
        <div className="h-full w-full p-6 overflow-y-auto">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                            Budget Advisor
                            <Target className="text-blue-500" size={24} />
                        </h2>
                        <p className="text-slate-500 mt-1 pb-4 md:pb-0">
                            Based on your total income of <span className="font-bold text-slate-700">{formatCurrency(totalIncome)}</span>,
                            using the <span className={`font-bold ${currentStrategy.color.split(' ')[0]}`}>{currentStrategy.name} Mode</span>.
                        </p>
                    </div>

                    {/* Strategy Selector */}
                    <div className="flex bg-slate-100 p-1 rounded-xl">
                        {(Object.keys(strategies) as Array<keyof typeof strategies>).map((key) => {
                            const s = strategies[key];
                            const isActive = strategy === key;
                            const Icon = s.icon;
                            return (
                                <button
                                    key={key}
                                    onClick={() => setStrategy(key)}
                                    className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all ${isActive
                                        ? 'bg-white text-slate-800 shadow-sm ring-1 ring-black/5'
                                        : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
                                        }`}
                                >
                                    <Icon size={14} className={isActive ? s.color.split(' ')[0] : ''} />
                                    <span className="hidden md:inline">{s.name}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Summary Badge */}
                    <div className="flex gap-2">
                        <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
                            <Wallet className="text-indigo-500" size={16} />
                            <span className="text-xs text-slate-500 font-bold">Total Income</span>
                            <span className="font-bold text-slate-800">{formatCurrency(totalIncome)}</span>
                        </div>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <BudgetCard
                        title={`Needs (${(currentStrategy.ratios.needs * 100).toFixed(0)}%)`}
                        icon={Heart}
                        actual={breakdown.needs}
                        target={targets.needs}
                        colorClass="text-rose-500"
                        bgClass="bg-rose-50"
                        description="Essentials: Rent, Food, Utilities"
                    />
                    <BudgetCard
                        title={`Wants (${(currentStrategy.ratios.wants * 100).toFixed(0)}%)`}
                        icon={ShoppingBag}
                        actual={breakdown.wants}
                        target={targets.wants}
                        colorClass="text-orange-500"
                        bgClass="bg-orange-50"
                        description="Lifestyle: Dining, Entertainment, Hobbies"
                    />
                    <BudgetCard
                        title={`Savings (${(currentStrategy.ratios.saving * 100).toFixed(0)}%)`}
                        icon={PiggyBank}
                        actual={breakdown.savings}
                        target={targets.saving}
                        colorClass="text-cyan-500"
                        bgClass="bg-cyan-50"
                        description="Short-term: Emergency Fund, Vacations"
                    />
                    <BudgetCard
                        title={`Invest (${(currentStrategy.ratios.invest * 100).toFixed(0)}%)`}
                        icon={TrendingUp}
                        actual={breakdown.invest}
                        target={targets.invest}
                        colorClass="text-indigo-500"
                        bgClass="bg-indigo-50"
                        description="Long-term: Stocks, Crypto, Retirement"
                    />
                </div>

                {/* AI Insight / Advice Section */}
                <div className="bg-linear-to-r from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-10">
                        <Target size={200} />
                    </div>

                    <div className="relative z-10 flex items-start gap-4">
                        <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm flex-none">
                            <Briefcase size={24} className="text-blue-300" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-2">Advisor Insight</h3>
                            <div className="space-y-2 text-slate-300 text-sm leading-relaxed max-w-2xl">
                                {totalIncome === 0 ? (
                                    <p>Start by adding some Income transactions to see your personalized budget breakdown.</p>
                                ) : (
                                    <>
                                        {breakdown.needs > targets.needs && (
                                            <p className="flex items-center gap-2">
                                                <AlertCircle size={14} className="text-rose-400" />
                                                Your <b>Needs</b> are high ({((breakdown.needs / totalIncome) * 100).toFixed(0)}%). Consider checking recurring bills or rent costs.
                                            </p>
                                        )}
                                        {breakdown.wants > targets.wants && (
                                            <p className="flex items-center gap-2">
                                                <AlertCircle size={14} className="text-orange-400" />
                                                Your <b>Wants</b> are taking up too much room. Try cutting back on dining out or subscriptions.
                                            </p>
                                        )}
                                        {breakdown.invest < targets.invest && (
                                            <p className="flex items-center gap-2">
                                                <AlertCircle size={14} className="text-indigo-400" />
                                                You're investing less than recommended. Try to allocate at least 10% to your future self.
                                            </p>
                                        )}
                                        {breakdown.needs <= targets.needs && breakdown.wants <= targets.wants && (
                                            <p className="flex items-center gap-2 text-emerald-300">
                                                <CheckCircle2 size={14} />
                                                Great job! Your spending is well-balanced within the recommended limits.
                                            </p>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

// Removed trailing import since it's now in the main import statement
export default BudgetingView;
