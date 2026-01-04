import React from 'react';
import { Target, TrendingUp, AlertCircle, CheckCircle2, PiggyBank, Wallet, Briefcase, Heart } from 'lucide-react';
import type { DashboardMetrics } from '../../hooks/useFinancialDashboard';

interface BudgetingViewProps {
    metrics: DashboardMetrics;
}

const BudgetingView: React.FC<BudgetingViewProps> = ({ metrics }) => {
    const { totalIncome, breakdown } = metrics;

    // Helper to format currency
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    };

    // Calculate Targets based on 50/30/10/10 Rule
    // Needs: 50%, Wants: 30%, Saving: 10%, Invest: 10%
    const targets = {
        needs: totalIncome * 0.50,
        wants: totalIncome * 0.30,
        saving: totalIncome * 0.10,
        invest: totalIncome * 0.10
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
                        <p className="text-slate-500 mt-1">
                            Based on your total income of <span className="font-bold text-slate-700">{formatCurrency(totalIncome)}</span>,
                            here is the recommended allocation (50/30/10/10 Rule).
                        </p>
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
                        title="Needs (50%)"
                        icon={Heart}
                        actual={breakdown.needs}
                        target={targets.needs} // Fixed: was breakdown.needs
                        colorClass="text-rose-500"
                        bgClass="bg-rose-50"
                        description="Essentials: Rent, Food, Utilities"
                    />
                    <BudgetCard
                        title="Wants (30%)"
                        icon={ShoppingBag} // Need to import ShoppingBag or similar
                        actual={breakdown.wants}
                        target={targets.wants}
                        colorClass="text-orange-500"
                        bgClass="bg-orange-50"
                        description="Lifestyle: Dining, Entertainment, Hobbies"
                    />
                    <BudgetCard
                        title="Savings (10%)"
                        icon={PiggyBank}
                        actual={breakdown.savings}
                        target={targets.saving}
                        colorClass="text-cyan-500"
                        bgClass="bg-cyan-50"
                        description="Short-term: Emergency Fund, Vacations"
                    />
                    <BudgetCard
                        title="Invest (10%)"
                        icon={TrendingUp} // Or Chart bar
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

// Missing Import fix
import { ShoppingBag } from 'lucide-react';

export default BudgetingView;
