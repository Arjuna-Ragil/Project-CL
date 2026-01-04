import React, { useState, useMemo } from 'react';
import { Calendar, Archive, Pencil, Trash2, Filter, ArrowUpDown, X, Lock } from 'lucide-react';
import type { Transaction, Category } from '../../services/financialService';

interface TransactionViewProps {
    transactions: Transaction[];
    categories: Category[];
    onEdit?: (transaction: Transaction) => void;
    onDelete?: (id: number) => void;
}

const TransactionView: React.FC<TransactionViewProps> = ({ transactions, categories, onEdit, onDelete }) => {

    // Helper to get category details
    const getCategory = (id: number) => categories.find(c => c.id === id);

    // Date formatter
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    // Currency formatter
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    // Filter & Sort State
    const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
    const [filterCategory, setFilterCategory] = useState<number | 'all'>('all');
    const [filterDate, setFilterDate] = useState<string>('');
    const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

    // Filter and Sort Logic
    const filteredAndSortedTransactions = useMemo(() => {
        let result = [...transactions];

        // 1. Filter by Type
        if (filterType !== 'all') {
            result = result.filter(t => {
                const cat = getCategory(t.category_id);
                // Hide Internal Reallocations
                if ((t.source || '').toLowerCase() === 'reallocation') return false;

                return cat?.type === filterType;
            });
        } else {
            // Even when 'all' is selected, we should likely filter reallocation unless specific behavior requested
            // But let's apply it globally or just here? 
            // Logic: "reallocation one is not needed" implies hiding it generally.
            // If filterType is 'all', they might want to see technicals, but user said "not needed".
            result = result.filter(t => (t.source || '').toLowerCase() !== 'reallocation');
        }

        // 2. Filter by Category
        if (filterCategory !== 'all') {
            result = result.filter(t => t.category_id === Number(filterCategory));
        }

        // 3. Filter by Date
        if (filterDate) {
            result = result.filter(t => t.date.startsWith(filterDate));
        }

        // 4. Sort
        result.sort((a, b) => {
            const dateA = new Date(a.date).getTime();
            const dateB = new Date(b.date).getTime();
            return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
        });

        return result;
    }, [transactions, filterType, filterCategory, filterDate, sortOrder, categories]);

    // Reset Filters
    const clearFilters = () => {
        setFilterType('all');
        setFilterCategory('all');
        setFilterDate('');
        setSortOrder('newest');
    };

    const hasActiveFilters = filterType !== 'all' || filterCategory !== 'all' || filterDate !== '';

    return (
        <div className="h-full w-full p-6 overflow-hidden flex flex-col">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex-1 overflow-hidden flex flex-col">

                {/* Header with Controls */}
                <div className="p-5 border-b border-slate-100 flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            Transaction History
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-xs font-medium text-slate-500">
                                {filteredAndSortedTransactions.length}
                            </span>
                        </h2>

                        {/* Sort Toggle */}
                        <button
                            onClick={() => setSortOrder(prev => prev === 'newest' ? 'oldest' : 'newest')}
                            className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg border border-transparent hover:border-slate-200"
                        >
                            <ArrowUpDown size={14} />
                            <span>{sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}</span>
                        </button>
                    </div>

                    {/* Filters Bar */}
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-lg border border-slate-100">
                            <Filter size={14} className="text-slate-400 ml-2" />

                            {/* Type Filter */}
                            <select
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value as any)}
                                className="bg-transparent text-sm border-none focus:ring-0 text-slate-600 font-medium py-1 pl-1 pr-6 cursor-pointer hover:bg-white rounded-md transition-colors"
                            >
                                <option value="all">All Types</option>
                                <option value="income">Income</option>
                                <option value="expense">Expense</option>
                            </select>

                            <div className="w-px h-4 bg-slate-200"></div>

                            {/* Category Filter */}
                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                                className="bg-transparent text-sm border-none focus:ring-0 text-slate-600 font-medium py-1 pl-1 pr-6 cursor-pointer hover:bg-white rounded-md transition-colors max-w-[150px]"
                            >
                                <option value="all">All Categories</option>
                                {categories.map(c => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>

                        {/* Date Filter */}
                        <div className="relative">
                            <input
                                type="date"
                                value={filterDate}
                                onChange={(e) => setFilterDate(e.target.value)}
                                className="bg-slate-50 border border-slate-100 text-slate-600 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block px-3 py-1.5 hover:bg-slate-100 transition-colors outline-none"
                            />
                        </div>

                        {/* Reset Button */}
                        {hasActiveFilters && (
                            <button
                                onClick={clearFilters}
                                className="flex items-center gap-1 text-xs text-rose-500 hover:text-rose-600 hover:bg-rose-50 px-2 py-1.5 rounded-lg transition-colors ml-auto md:ml-0"
                            >
                                <X size={12} />
                                Clear
                            </button>
                        )}
                    </div>
                </div>

                {/* Content Area with Sticky Header */}
                <div className="flex-1 overflow-y-auto relative">
                    {/* Sticky Table Header */}
                    <div className="sticky top-0 z-40 bg-slate-50 border-b border-slate-100 flex-none">
                        <div className="grid grid-cols-12 gap-4 px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                            <div className="col-span-1 text-left">No</div>
                            <div className="col-span-2 text-left">Date</div>
                            <div className="col-span-4 text-left">Title (Category)</div>
                            <div className="col-span-2 text-right">Amount</div>
                            <div className="col-span-2 text-center">Flow</div>
                            <div className="col-span-1 text-center">Action</div>
                        </div>
                    </div>

                    <div className="p-2 space-y-1 pb-20"> {/* pb-20 for bottom space */}
                        {filteredAndSortedTransactions.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                                <Archive size={48} className="mb-4 opacity-20" />
                                <p>{hasActiveFilters ? 'No matches found' : 'No transactions found'}</p>
                                {hasActiveFilters && (
                                    <button onClick={clearFilters} className="text-blue-500 text-sm hover:underline mt-2">
                                        Clear filters
                                    </button>
                                )}
                            </div>
                        ) : (
                            filteredAndSortedTransactions.map((t, index) => {
                                const cat = getCategory(t.category_id);
                                return (
                                    <div
                                        key={t.id}
                                        className="group grid grid-cols-12 gap-4 px-4 py-3 rounded-xl hover:bg-blue-50/50 transition-all border border-transparent hover:border-blue-100 relative cursor-default items-center"
                                    >
                                        {/* Description Tooltip - Now inside same context, high z-index should work better if needed, 
                                            but let's put it at the bottom left of title to avoid header entirely if possible */}
                                        {t.description && (
                                            <div className="absolute left-16 top-full mt-2 w-64 bg-slate-800 text-white text-xs p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl z-50 text-left">
                                                <div className="font-semibold mb-1 text-slate-300 uppercase tracking-wider text-[10px]">Description</div>
                                                {t.description}
                                                {/* Arrow pointing up */}
                                                <div className="absolute -top-1 left-4 w-2 h-2 bg-slate-800 rotate-45"></div>
                                            </div>
                                        )}

                                        <div className="col-span-1 text-slate-400 font-medium text-sm flex items-center">
                                            {index + 1}
                                        </div>

                                        <div className="col-span-2 text-slate-600/90 text-sm flex items-center gap-2">
                                            <Calendar size={14} className="text-slate-300" />
                                            {formatDate(t.date)}
                                        </div>

                                        <div className="col-span-4 font-semibold text-slate-700 flex items-center gap-2 truncate relative">
                                            <div className={`w-2 h-2 rounded-full flex-none ${cat?.type === 'income' ? 'bg-emerald-400' : 'bg-rose-400'}`}></div>
                                            <span className="truncate" title={cat?.name}>{cat?.name || 'Unknown'}</span>
                                        </div>

                                        <div className={`col-span-2 text-right font-bold text-sm flex items-center justify-end ${cat?.type === 'income' ? 'text-emerald-600' : 'text-slate-700'}`}>
                                            {formatCurrency(t.amount)}
                                        </div>

                                        <div className="col-span-2 flex items-center justify-center">
                                            <div className="flex items-center gap-1.5 text-xs font-medium">
                                                <span className={`px-2 py-0.5 rounded capitalize ${(t.source || 'income').toLowerCase() === 'income' ? 'bg-emerald-50 text-emerald-600' :
                                                    (t.source || 'income').toLowerCase().includes('saving') ? 'bg-cyan-50 text-cyan-600' :
                                                        (t.source || 'income').toLowerCase() === 'reallocation' ? 'bg-amber-50 text-amber-600' :
                                                            'bg-indigo-50 text-indigo-600'
                                                    }`}>
                                                    {t.source || 'Income'}
                                                </span>
                                                <span className="text-slate-300">→</span>
                                                <span className={`px-2 py-0.5 rounded capitalize max-w-[120px] truncate ${cat?.bucket === 'needs' ? 'bg-rose-50 text-rose-600' :
                                                    cat?.bucket === 'wants' ? 'bg-orange-50 text-orange-600' :
                                                        cat?.bucket === 'saving' || cat?.bucket === 'savings' ? 'bg-cyan-50 text-cyan-600' :
                                                            cat?.bucket === 'invest' ? 'bg-indigo-50 text-indigo-600' :
                                                                'bg-slate-100 text-slate-500'
                                                    }`}>
                                                    {cat?.name === 'General Savings' ? 'General Savings' : (cat?.bucket || 'Unset')}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="col-span-1 flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {/* Lock System Transactions */}
                                            {(cat?.name === 'General Investment') ? (
                                                <div className="p-1.5 text-slate-300 cursor-not-allowed" title="System Transaction">
                                                    <Lock size={14} />
                                                </div>
                                            ) : (
                                                <>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); onEdit?.(t); }}
                                                        className="p-1.5 hover:bg-blue-100 text-slate-400 hover:text-blue-600 rounded-lg transition-colors"
                                                        title="Edit"
                                                    >
                                                        <Pencil size={14} />
                                                    </button>
                                                    <button
                                                        onClick={(e) => { e.stopPropagation(); onDelete?.(t.id); }}
                                                        className="p-1.5 hover:bg-red-100 text-slate-400 hover:text-red-600 rounded-lg transition-colors"
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TransactionView;
