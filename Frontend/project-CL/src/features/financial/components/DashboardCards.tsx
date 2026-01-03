import React from 'react';
import type { DashboardMetrics } from '../hooks/useFinancialDashboard';
import { Wallet, PiggyBank, ShieldAlert, AlertTriangle, CheckCircle, TrendingUp, Layers, Target, Tags, ArrowRightLeft, PieChart } from 'lucide-react';

interface DashboardCardsProps {
    metrics: DashboardMetrics;
    onViewChange: (view: 'home' | 'category' | 'transaction' | 'budgeting' | 'goals') => void;
}

export const DashboardCards: React.FC<DashboardCardsProps> = ({ metrics, onViewChange }) => {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(amount);
    };

    // Budget Status Logic
    const getBudgetStatusColor = (percentage: number) => {
        if (percentage < 50) return { bg: 'bg-emerald-50', text: 'text-emerald-600', icon: CheckCircle };
        if (percentage > 80) return { bg: 'bg-rose-50', text: 'text-rose-600', icon: AlertTriangle };
        return { bg: 'bg-amber-50', text: 'text-amber-600', icon: TrendingUp };
    };

    const statusStyle = getBudgetStatusColor(metrics.budgetStatus);
    const StatusIcon = statusStyle.icon;

    return (
        <div className="h-full w-full p-4 overflow-y-auto bg-slate-50 rounded-3xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">

                {/* LEFT COLUMN: PRIMARY STATS (Balance, Safe to Spend, Budget Status) + NAVIGATION */}
                <div className="flex flex-col gap-6">

                    {/* Main Balance Card */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden flex-none">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <Wallet size={120} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-500 mb-2 uppercase tracking-wide">Remaining Wallet</h2>
                        <div className="text-5xl lg:text-6xl font-extrabold text-blue-600 mb-2 truncate">
                            {formatCurrency(metrics.balance)}
                        </div>
                        <p className="text-slate-400 font-medium">
                            Calculated from Income - Expenses
                        </p>
                    </div>

                    {/* Safe to Spend & Budget Status Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-none">
                        {/* Daily Safe to Spend */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-purple-50 rounded-xl text-purple-600">
                                    <ShieldAlert size={24} />
                                </div>
                                <h3 className="font-bold text-slate-600">Daily Safe Limit</h3>
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-slate-800">{formatCurrency(metrics.dailySafeToSpend)}</div>
                                <p className="text-xs text-slate-400 mt-1">Per day remaining</p>
                            </div>
                        </div>

                        {/* Budget Status */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
                            <div className="flex items-center gap-3 mb-4">
                                <div className={`p-3 rounded-xl ${statusStyle.bg} ${statusStyle.text}`}>
                                    <StatusIcon size={24} />
                                </div>
                                <h3 className="font-bold text-slate-600">Budget Health</h3>
                            </div>
                            <div>
                                <div className={`text-2xl font-bold ${statusStyle.text}`}>
                                    {metrics.budgetStatus.toFixed(1)}% <span className="text-sm font-normal text-slate-400">Used</span>
                                </div>
                                <div className="w-full bg-slate-100 h-2 rounded-full mt-3 overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${statusStyle.text.replace('text-', 'bg-')}`}
                                        style={{ width: `${Math.min(metrics.budgetStatus, 100)}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Grid (Quick Actions) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 content-start">
                        <NavCard
                            title="Categories"
                            desc="Manage buckets"
                            icon={<Tags size={24} />}
                            color="bg-pink-50 text-pink-600 hover:bg-pink-100"
                            onClick={() => onViewChange('category')}
                        />
                        <NavCard
                            title="Transactions"
                            desc="View history"
                            icon={<ArrowRightLeft size={24} />}
                            color="bg-indigo-50 text-indigo-600 hover:bg-indigo-100"
                            onClick={() => onViewChange('transaction')}
                        />
                        <NavCard
                            title="Budgeting"
                            desc="Plan spending"
                            icon={<PieChart size={24} />}
                            color="bg-cyan-50 text-cyan-600 hover:bg-cyan-100"
                            onClick={() => onViewChange('budgeting')}
                        />
                        <NavCard
                            title="Goals"
                            desc="Track savings"
                            icon={<Target size={24} />}
                            color="bg-teal-50 text-teal-600 hover:bg-teal-100"
                            onClick={() => onViewChange('goals')}
                        />
                    </div>
                </div>

                {/* RIGHT COLUMN: BREAKDOWNS & SAVINGS */}
                <div className="flex flex-col gap-4">
                    {/* Total Savings - Featured Top Right */}
                    <StatRow
                        title="Total Savings"
                        value={formatCurrency(metrics.goalsTotalSaved)}
                        desc="Accumulated in Goals"
                        icon={<PiggyBank size={32} />}
                        color="bg-emerald-50 text-emerald-600"
                    />

                    <div className="mt-4 mb-2">
                        <h3 className="text-lg font-bold text-slate-700 flex items-center gap-2">
                            <Layers size={20} className="text-blue-500" />
                            Expense Breakdown
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        <StatRow
                            title="Needs"
                            value={formatCurrency(metrics.breakdown.needs)}
                            desc="Essential expenses"
                            icon={<Target size={32} />}
                            color="bg-rose-50 text-rose-600"
                        />
                        <StatRow
                            title="Wants"
                            value={formatCurrency(metrics.breakdown.wants)}
                            desc="Discretionary spending"
                            icon={<Wallet size={32} />}
                            color="bg-orange-50 text-orange-600"
                        />
                        <StatRow
                            title="Investments"
                            value={formatCurrency(metrics.breakdown.invest)}
                            desc="Future growth"
                            icon={<TrendingUp size={32} />}
                            color="bg-blue-50 text-blue-600"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper Component for Stats
interface StatRowProps {
    title: string;
    value: string;
    desc: string;
    icon: React.ReactNode;
    color: string;
}

const StatRow: React.FC<StatRowProps> = ({ title, value, desc, icon, color }) => {
    return (
        <div className={`w-full p-4 lg:p-6 rounded-2xl border border-transparent flex items-center gap-4 lg:gap-6 shadow-sm ${color} transition-all hover:scale-[1.01]`}>
            <div className="p-3 lg:p-4 bg-white rounded-xl shadow-sm shrink-0">
                {icon}
            </div>
            <div className="flex-1 min-w-0">
                <p className="opacity-80 text-xs lg:text-sm font-bold uppercase tracking-wider mb-1">{title}</p>
                <h3 className="text-lg lg:text-2xl font-bold truncate">{value}</h3>
                <p className="opacity-70 text-xs font-medium truncate">{desc}</p>
            </div>
        </div>
    );
}

// Helper Component for Navigation
interface NavCardProps {
    title: string;
    desc: string;
    icon: React.ReactNode;
    color: string;
    onClick: () => void;
}

const NavCard: React.FC<NavCardProps> = ({ title, desc, icon, color, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`w-full p-5 rounded-2xl border border-transparent flex items-center gap-4 shadow-sm transition-all hover:scale-[1.02] active:scale-95 text-left ${color}`}
        >
            <div className="p-3 bg-white/60 rounded-xl shadow-sm shrink-0">
                {icon}
            </div>
            <div>
                <h3 className="font-bold text-lg leading-tight">{title}</h3>
                <p className="opacity-70 text-sm">{desc}</p>
            </div>
        </button>
    )
}
