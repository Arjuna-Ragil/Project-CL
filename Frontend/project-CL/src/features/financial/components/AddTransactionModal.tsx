import { X, Calendar, Tag } from 'lucide-react';
import type { Category, Transaction } from '../services/financialService';
import { useTransactionForm } from '../hooks/useTransactionForm';

interface AddTransactionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: { category_id: number; amount: number; date: string; description: string; source: string }) => Promise<void>;
    categories: Category[];
    transactions?: Transaction[];
    transaction?: Transaction | null; // Optional for edit mode
}

export default function AddTransactionModal({ isOpen, onClose, onSave, categories, transactions, transaction }: AddTransactionModalProps) {
    const { formState, setters, handlers } = useTransactionForm(isOpen, onSave, categories, transactions, transaction, onClose);
    const { amount, categoryId, date, description, source, loading, error } = formState;

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden transform transition-all">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <h2 className="text-xl font-bold text-gray-800">{transaction ? 'Edit Transaction' : 'Add Transaction'}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handlers.handleSubmit} className="p-6 space-y-4">
                    {/* Error Message */}
                    {error && (
                        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
                            <span className="font-bold">Error:</span> {error}
                        </div>
                    )}

                    {/* Amount Input */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Amount</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <span className="font-bold text-sm">Rp</span>
                            </div>
                            <input
                                type="text"
                                required
                                value={amount}
                                onChange={(e) => handlers.handleAmountChange(e.target.value)}
                                placeholder="0"
                                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-mono font-medium"
                            />
                        </div>
                    </div>

                    {/* Source Selection - NEW */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Funds Source</label>
                        <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
                            {['income', 'General Savings', 'invest'].map((s) => (
                                <button
                                    key={s}
                                    type="button"
                                    onClick={() => setters.setSource(s === 'General Savings' ? 'General Savings' : s)}
                                    className={`flex-1 py-1.5 px-3 rounded-lg text-sm font-medium capitalize transition-all ${source === s
                                        ? 'bg-white text-blue-600 shadow-sm'
                                        : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Category Selection */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Category</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <Tag size={16} />
                            </div>
                            <select
                                required
                                value={categoryId}
                                onChange={(e) => setters.setCategoryId(Number(e.target.value))}
                                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all appearance-none bg-white"
                            >
                                <option value="" disabled>Select Category</option>
                                {categories
                                    .filter(c => c.name !== 'Initial Balance' && c.name !== 'General Investment')
                                    .map(cat => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.name} ({cat.type})
                                        </option>
                                    ))}
                            </select>
                        </div>
                    </div>

                    {/* Date Input */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Date</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                <Calendar size={16} />
                            </div>
                            <input
                                type="date"
                                required
                                readOnly
                                value={date}
                                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 bg-gray-100 text-gray-500 cursor-not-allowed outline-none focus:ring-0"
                            />
                        </div>
                    </div>

                    {/* Description Input */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Description (Optional)</label>
                        <textarea
                            value={description}
                            onChange={(e) => setters.setDescription(e.target.value)}
                            placeholder="What was this for?"
                            rows={3}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none"
                        />
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2 rounded-xl border border-gray-200 text-gray-600 font-semibold hover:bg-gray-50 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 px-4 py-2 rounded-xl bg-slate-900 text-white font-bold hover:bg-black transition-all shadow-lg shadow-slate-200 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Saving...' : (transaction ? 'Save Changes' : 'Add Transaction')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
