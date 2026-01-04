import React, { useState } from 'react';
import { useFinancialDashboard } from './hooks/useFinancialDashboard';
import { DashboardCards } from './components/DashboardCards';
import Header from "../../components/Header";
import { Layout, Tags, ArrowRightLeft, PieChart, Target } from 'lucide-react';
import { financialService } from './services/financialService';

// Views
import CategoryView from './components/views/CategoryView';
import TransactionView from './components/views/TransactionView';
import BudgetingView from './components/views/BudgetingView';
import GoalsView from './components/views/GoalsView';

// Modals
import AddCategoryModal from './components/AddCategoryModal';
import DeleteCategoryModal from './components/DeleteCategoryModal';
import AddTransactionModal from './components/AddTransactionModal';
import DeleteTransactionModal from './components/DeleteTransactionModal';
import AddGoalModal from './components/AddGoalModal';
import DeleteGoalModal from './components/DeleteGoalModal';

const Financial: React.FC = () => {
    const [view, setView] = useState<'home' | 'category' | 'transaction' | 'budgeting' | 'goals'>('home');
    const { metrics, loading, error, categories, transactions, goals, refreshData } = useFinancialDashboard();

    // Modal States
    const [isAddingCategory, setIsAddingCategory] = useState(false);
    const [isAddingTransaction, setIsAddingTransaction] = useState(false);
    const [isDeletingCategory, setIsDeletingCategory] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
    const [categoryToDelete, setCategoryToDelete] = useState<any | null>(null);

    // Transaction States
    const [selectedTransaction, setSelectedTransaction] = useState<any | null>(null);
    const [transactionToDelete, setTransactionToDelete] = useState<any | null>(null);
    const [isDeletingTransaction, setIsDeletingTransaction] = useState(false);

    // Goal States
    const [isAddingGoal, setIsAddingGoal] = useState(false);
    const [isDeletingGoal, setIsDeletingGoal] = useState(false);
    const [selectedGoal, setSelectedGoal] = useState<any | null>(null);
    const [goalToDelete, setGoalToDelete] = useState<any | null>(null);

    // Handlers
    const handleSaveTransaction = async (data: { category_id: number; amount: number; date: string; description: string }) => {
        try {
            if (selectedTransaction) {
                await financialService.updateTransaction(selectedTransaction.id, {
                    ...data,
                    id: selectedTransaction.id,
                    user_id: 1 // TODO: Auth
                });
            } else {
                await financialService.createTransaction({
                    ...data,
                    user_id: 1 // TODO: Get from auth context
                });
            }
            await refreshData();
            setIsAddingTransaction(false);
            setSelectedTransaction(null);
        } catch (error) {
            console.error("Failed to save transaction", error);
        }
    };

    const handleSaveCategory = async (name: string, type: 'income' | 'expense', bucket: string) => {
        try {
            if (selectedCategory) {
                // Update
                await financialService.updateCategory(selectedCategory.id, {
                    name,
                    type,
                    bucket: type === 'income' ? 'income' : bucket
                });
            } else {
                // Create
                await financialService.createCategory({
                    name,
                    type,
                    bucket: type === 'income' ? 'income' : bucket,
                    user_id: 1 // TODO: Get from auth context
                });
            }
            await refreshData();
            setIsAddingCategory(false);
            setSelectedCategory(null);
        } catch (error) {
            console.error("Failed to save category", error);
            // Optional: Show toast error
        }
    };

    const handleEditCategory = (category: any) => {
        setSelectedCategory(category);
        setIsAddingCategory(true);
    };

    const handleDeleteCategory = (id: number) => {
        const category = categories.find(c => c.id === id);
        if (category) {
            setCategoryToDelete(category);
            setIsDeletingCategory(true);
        }
    };

    const confirmDeleteCategory = async () => {
        if (!categoryToDelete) return;
        try {
            await financialService.deleteCategory(categoryToDelete.id);
            await refreshData();
            setIsDeletingCategory(false);
            setCategoryToDelete(null);
        } catch (error) {
            console.error("Failed to delete category", error);
        }
    };

    // Transaction Actions
    const handleEditTransaction = (tx: any) => {
        setSelectedTransaction(tx);
        setIsAddingTransaction(true);
    };

    const handleDeleteTransaction = (id: number) => {
        const tx = transactions.find(t => t.id === id);
        if (tx) {
            setTransactionToDelete(tx);
            setIsDeletingTransaction(true);
        }
    };

    const confirmDeleteTransaction = async () => {
        if (!transactionToDelete) return;
        try {
            await financialService.deleteTransaction(transactionToDelete.id);
            await refreshData();
            setIsDeletingTransaction(false);
            setTransactionToDelete(null);
        } catch (error) {
            console.error("Failed to delete transaction", error);
        }
    };

    // Goal Actions
    const handleSaveGoal = async (data: any) => {
        try {
            if (selectedGoal) {
                await financialService.updateGoal(selectedGoal.id, {
                    ...data,
                    user_id: 1 // TODO: Auth
                });
            } else {
                await financialService.createGoal({
                    ...data,
                    user_id: 1 // TODO: Auth
                });
            }
            await refreshData();
            setIsAddingGoal(false);
            setSelectedGoal(null);
        } catch (error) {
            console.error("Failed to save goal", error);
        }
    };

    const handleEditGoal = (goal: any) => {
        setSelectedGoal(goal);
        setIsAddingGoal(true);
    };

    const handleDeleteGoal = (id: number) => {
        const goal = goals.find(g => g.id === id);
        if (goal) {
            setGoalToDelete(goal);
            setIsDeletingGoal(true);
        }
    };

    const confirmDeleteGoal = async () => {
        if (!goalToDelete) return;
        try {
            await financialService.deleteGoal(goalToDelete.id);
            await refreshData();
            setIsDeletingGoal(false);
            setGoalToDelete(null);
        } catch (error) {
            console.error("Failed to delete goal", error);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen w-full">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    const ViewButton = ({ id, label, icon: Icon }: any) => (
        <button
            onClick={() => setView(id)}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium ${view === id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
        >
            <Icon size={18} />
            <span>{label}</span>
        </button>
    );

    return (
        <div className="min-h-screen h-full w-full flex flex-col bg-white overflow-hidden">
            <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex-none w-full">
                <Header title="Financial" subtitle="Track your income, expenses, and savings goals" />

                <div className="flex flex-col w-full gap-5 mt-4">
                    {/* Controls Row */}
                    <div className="flex justify-between items-center w-full gap-4">

                        {/* View Switcher - Main Nav */}
                        <div className="flex flex-wrap gap-2">
                            <ViewButton id="home" label="Home" icon={Layout} />
                            <ViewButton id="category" label="Category" icon={Tags} />
                            <ViewButton id="transaction" label="Transaction" icon={ArrowRightLeft} />
                            <ViewButton id="budgeting" label="Budgeting" icon={PieChart} />
                            <ViewButton id="goals" label="Goals" icon={Target} />
                        </div>

                        {/* Context Action Button */}
                        <button
                            onClick={() => {
                                if (view === 'category') setIsAddingCategory(true);
                                if (view === 'transaction') setIsAddingTransaction(true);
                                if (view === 'goals') setIsAddingGoal(true);
                            }}
                            className={`px-6 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-black font-bold transition-all shadow-lg flex items-center gap-2 ${view === 'home' ? 'hidden' : ''}`}
                        >
                            <span>+ {view === 'category' ? 'Category' : view === 'transaction' ? 'Transaction' : view === 'goals' ? 'New Goal' : 'Add New'}</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* View Area */}
            <div className="flex-1 w-full overflow-hidden bg-slate-50 relative">
                {error ? (
                    <div className="flex items-center justify-center h-full text-red-500">
                        {error}
                    </div>
                ) : (
                    <>
                        {view === 'home' && <DashboardCards metrics={metrics} onViewChange={setView} />}
                        {view === 'category' && (
                            <CategoryView
                                categories={categories}
                                onEdit={handleEditCategory}
                                onDelete={handleDeleteCategory}
                            />
                        )}
                        {view === 'transaction' && (
                            <TransactionView
                                transactions={transactions}
                                categories={categories}
                                onEdit={handleEditTransaction}
                                onDelete={handleDeleteTransaction}
                            />
                        )}
                        {view === 'budgeting' && <BudgetingView metrics={metrics} />}
                        {view === 'goals' && (
                            <GoalsView
                                goals={goals}
                                onEdit={handleEditGoal}
                                onDelete={handleDeleteGoal}
                                onAdd={() => setIsAddingGoal(true)}
                            />
                        )}
                    </>
                )}
            </div>

            {/* Modals */}
            <AddCategoryModal
                isOpen={isAddingCategory}
                onClose={() => {
                    setIsAddingCategory(false);
                    setSelectedCategory(null);
                }}
                onSave={handleSaveCategory}
                category={selectedCategory}
            />

            <DeleteCategoryModal
                isOpen={isDeletingCategory}
                onClose={() => {
                    setIsDeletingCategory(false);
                    setCategoryToDelete(null);
                }}
                onConfirm={confirmDeleteCategory}
                categoryName={categoryToDelete?.name || ''}
            />

            <AddTransactionModal
                isOpen={isAddingTransaction}
                onClose={() => {
                    setIsAddingTransaction(false);
                    setSelectedTransaction(null);
                }}
                onSave={handleSaveTransaction}
                categories={categories}
                transaction={selectedTransaction}
            />

            <DeleteTransactionModal
                isOpen={isDeletingTransaction}
                onClose={() => setIsDeletingTransaction(false)}
                onConfirm={confirmDeleteTransaction}
            />

            <AddGoalModal
                isOpen={isAddingGoal}
                onClose={() => {
                    setIsAddingGoal(false);
                    setSelectedGoal(null);
                }}
                onSave={handleSaveGoal}
                goal={selectedGoal}
            />

            <DeleteGoalModal
                isOpen={isDeletingGoal}
                onClose={() => {
                    setIsDeletingGoal(false);
                    setGoalToDelete(null);
                }}
                onConfirm={confirmDeleteGoal}
            />
        </div>
    );
};

export default Financial;
