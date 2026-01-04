import React from 'react';
import { Target, Wallet, TrendingUp, PiggyBank, Pencil, Trash2, Lock } from 'lucide-react';
import type { Category } from '../../services/financialService';

interface CategoryViewProps {
    categories: Category[];
    onEdit?: (category: Category) => void;
    onDelete?: (id: number) => void;
}

const CategoryView: React.FC<CategoryViewProps> = ({ categories, onEdit, onDelete }) => {

    // Group categories by bucket
    const buckets = {
        needs: categories.filter(c => c.type === 'expense' && c.bucket.toLowerCase() === 'needs'),
        wants: categories.filter(c => c.type === 'expense' && c.bucket.toLowerCase() === 'wants'),
        saving: categories.filter(c => c.type === 'expense' && (c.bucket.toLowerCase() === 'saving' || c.bucket.toLowerCase() === 'savings')),
        invest: categories.filter(c => c.type === 'expense' && c.bucket.toLowerCase() === 'invest'),
        income: categories.filter(c => c.type === 'income')
    };

    const BucketColumn = ({ title, items, color, icon: Icon }: any) => (
        <div className="flex flex-col h-full min-w-[280px] w-full bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            {/* Header */}
            <div className={`p-4 border-b border-slate-100 flex items-center gap-3 ${color.bg}`}>
                <div className={`p-2 rounded-lg bg-white/60 ${color.text}`}>
                    <Icon size={20} />
                </div>
                <div>
                    <h3 className={`font-bold ${color.text} `}>{title}</h3>
                    <p className="text-xs opacity-70 font-medium">{items.length} Categories</p>
                </div>
            </div>

            {/* List */}
            <div className="flex-1 p-3 overflow-y-auto space-y-2">
                {items.length === 0 ? (
                    <div className="text-center py-10 text-slate-400 text-sm">
                        No categories yet
                    </div>
                ) : (
                    items.map((cat: Category) => (
                        <div key={cat.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl hover:bg-slate-100 transition-colors group relative flex justify-between items-center">
                            <span className="font-semibold text-slate-700">{cat.name}</span>

                            {/* Hover Actions */}
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                {(cat.name === 'Initial Balance') ? (
                                    <div className="p-1.5 text-slate-300 cursor-not-allowed" title="System Category">
                                        <Lock size={14} />
                                    </div>
                                ) : (
                                    <>
                                        <button
                                            onClick={() => onEdit?.(cat)}
                                            className="p-1.5 hover:bg-blue-100 text-slate-400 hover:text-blue-600 rounded-lg transition-colors"
                                            title="Edit"
                                        >
                                            <Pencil size={14} />
                                        </button>
                                        <button
                                            onClick={() => onDelete?.(cat.id)}
                                            className="p-1.5 hover:bg-red-100 text-slate-400 hover:text-red-600 rounded-lg transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );

    return (
        <div className="h-full w-full p-6 overflow-x-auto">
            <div className="flex gap-6 h-full min-w-max">
                {/* Income Column (Optional but good to have) */}
                <BucketColumn
                    title="Income Sources"
                    items={buckets.income}
                    color={{ bg: 'bg-emerald-50', text: 'text-emerald-700' }}
                    icon={Wallet}
                />

                {/* Expense Buckets */}
                <BucketColumn
                    title="Needs (Essentials)"
                    items={buckets.needs}
                    color={{ bg: 'bg-rose-50', text: 'text-rose-700' }}
                    icon={Target}
                />
                <BucketColumn
                    title="Wants (Lifestyle)"
                    items={buckets.wants}
                    color={{ bg: 'bg-orange-50', text: 'text-orange-700' }}
                    icon={Wallet}
                />
                <BucketColumn
                    title="Saving (Future)"
                    items={buckets.saving}
                    color={{ bg: 'bg-cyan-50', text: 'text-cyan-700' }}
                    icon={PiggyBank}
                />
                <BucketColumn
                    title="Investments"
                    items={buckets.invest}
                    color={{ bg: 'bg-indigo-50', text: 'text-indigo-700' }}
                    icon={TrendingUp}
                />
            </div>
        </div>
    );
};

export default CategoryView;
