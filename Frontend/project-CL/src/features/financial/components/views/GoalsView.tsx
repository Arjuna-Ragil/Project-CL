import React from 'react';
import { Target, Pencil, Trash2, Calendar, TrendingUp, CheckCircle2, Plus } from 'lucide-react';
import type { Goal } from '../../services/financialService';

interface GoalsViewProps {
    goals: Goal[];
    onEdit?: (goal: Goal) => void;
    onDelete?: (id: number) => void;
    onAdd?: () => void;
}

const GoalsView: React.FC<GoalsViewProps> = ({ goals, onEdit, onDelete, onAdd }) => {

    // Currency formatter
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(amount);
    };

    // Date formatter
    const formatDate = (dateString: string) => {
        if (!dateString) return 'No Deadline';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getDaysRemaining = (dateString: string) => {
        if (!dateString) return null;
        const today = new Date();
        const deadline = new Date(dateString);
        const diffTime = deadline.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    return (
        <div className="h-full w-full p-6 overflow-y-auto">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex justify-between items-end">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                            My Goals
                            <span className="bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded-full">{goals.length}</span>
                        </h2>
                        <p className="text-slate-500 mt-1">Track your savings targets and smash your goals.</p>
                    </div>
                    <div>
                        {/* Mobile Add Button if needed, currently reusing main header button context via financial.tsx, 
                            but good to have visual cue or empty state action */}
                    </div>
                </div>

                {/* Grid */}
                {goals.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
                        <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
                            <Target size={32} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">No Goals Set Yet</h3>
                        <p className="text-slate-500 mb-6 text-center max-w-md">The best way to predict the future is to create it. Start by setting your first financial goal.</p>
                        <button
                            onClick={onAdd}
                            className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-black transition-all"
                        >
                            <Plus size={18} />
                            Create New Goal
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {goals.map(goal => {
                            const percent = goal.target_amount > 0 ? (goal.saved_amount / goal.target_amount) * 100 : 0;
                            const daysLeft = getDaysRemaining(goal.deadline);
                            const isCompleted = goal.status === 'completed' || percent >= 100;

                            return (
                                <div key={goal.id} className="group bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden flex flex-col h-full">
                                    {/* Status Badge */}
                                    <div className="absolute top-4 right-4 z-10">
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${goal.status === 'completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                            goal.status === 'paused' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                                                'bg-blue-50 text-blue-600 border-blue-100'
                                            }`}>
                                            {goal.status}
                                        </span>
                                    </div>

                                    {/* Icon & Title */}
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className={`p-3 rounded-xl flex-none ${isCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'
                                            }`}>
                                            {isCompleted ? <CheckCircle2 size={24} /> : <Target size={24} />}
                                        </div>
                                        <div className="pr-16"> {/* Padding for badge */}
                                            <h3 className="font-bold text-slate-800 text-lg leading-tight mb-1 line-clamp-2">{goal.name}</h3>
                                            <p className="text-xs text-slate-400 line-clamp-1">{goal.description || 'No description'}</p>
                                        </div>
                                    </div>

                                    {/* Progress */}
                                    <div className="mb-4">
                                        <div className="flex justify-between items-end mb-1">
                                            <div className="flex flex-col">
                                                <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Saved</span>
                                                <span className={`text-xl font-bold ${isCompleted ? 'text-emerald-600' : 'text-blue-600'}`}>
                                                    {formatCurrency(goal.saved_amount)}
                                                </span>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-xs text-slate-400 font-medium">of {formatCurrency(goal.target_amount)}</span>
                                            </div>
                                        </div>
                                        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-1000 ${isCompleted ? 'bg-emerald-500' : 'bg-blue-600'
                                                    }`}
                                                style={{ width: `${Math.min(percent, 100)}%` }}
                                            ></div>
                                        </div>
                                        <div className="mt-1 text-right">
                                            <span className="text-xs font-bold text-slate-600">{percent.toFixed(0)}%</span>
                                        </div>
                                    </div>

                                    {/* Details Grid */}
                                    <div className="grid grid-cols-2 gap-2 mb-6 mt-auto">
                                        <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                                            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                                                <Calendar size={12} />
                                                <span className="text-[10px] font-bold uppercase">Deadline</span>
                                            </div>
                                            <div className="font-semibold text-slate-700 text-sm truncate">
                                                {formatDate(goal.deadline)}
                                            </div>
                                            {daysLeft !== null && !isCompleted && (
                                                <div className={`text-[10px] font-medium ${daysLeft < 0 ? 'text-rose-500' : 'text-slate-400'}`}>
                                                    {daysLeft < 0 ? `${Math.abs(daysLeft)} days overdue` : `${daysLeft} days left`}
                                                </div>
                                            )}
                                        </div>

                                        <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                                            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                                                <TrendingUp size={12} />
                                                <span className="text-[10px] font-bold uppercase">Target Daily</span>
                                            </div>
                                            <div className="font-semibold text-slate-700 text-sm truncate">
                                                {goal.target_daily > 0 ? formatCurrency(goal.target_daily) : '-'}
                                            </div>
                                            <div className="text-[10px] text-slate-400">per day</div>
                                        </div>
                                    </div>

                                    {/* Actions (Hover) */}
                                    <div className="absolute bottom-4 right-4 flex gap-1 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity bg-white/80 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none p-1 rounded-lg">
                                        <button
                                            onClick={() => onEdit?.(goal)}
                                            className="p-2 bg-white border border-slate-200 text-slate-500 hover:text-blue-600 hover:border-blue-200 rounded-lg shadow-sm transition-all"
                                            title="Edit Goal"
                                        >
                                            <Pencil size={14} />
                                        </button>
                                        <button
                                            onClick={() => onDelete?.(goal.id)}
                                            className="p-2 bg-white border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-200 rounded-lg shadow-sm transition-all"
                                            title="Delete Goal"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default GoalsView;
