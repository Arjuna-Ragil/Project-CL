import React, { useState } from 'react';
import { useFinancialDashboard } from './hooks/useFinancialDashboard';
import { DashboardCards } from './components/DashboardCards';
import Header from "../../components/Header";
import { Layout, Tags, ArrowRightLeft, PieChart, Target, RotateCcw } from 'lucide-react';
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
import InitialSetupModal from './components/InitialSetupModal';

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

    // Initial Setup State
    const [isInitialSetupOpen, setIsInitialSetupOpen] = useState(false);

    // Goal States
    const [isAddingGoal, setIsAddingGoal] = useState(false);
    const [isDeletingGoal, setIsDeletingGoal] = useState(false);
    const [selectedGoal, setSelectedGoal] = useState<any | null>(null);
    const [goalToDelete, setGoalToDelete] = useState<any | null>(null);


    // Check for Initial Setup
    React.useEffect(() => {
        if (!loading && transactions.length === 0 && categories.length === 0) {
            setIsInitialSetupOpen(true);
        }
    }, [loading, transactions.length, categories.length]);

    // Handlers
    const handleInitialSetup = async (data: { income: number; savings: number }) => {
        try {
            // 1. Create Categories
            const incomeCat = await financialService.createCategory({ name: "Initial Balance", type: "income", bucket: "income", user_id: 1 });
            const savingCat = await financialService.createCategory({ name: "General Savings", type: "expense", bucket: "saving", user_id: 1 });

            // 2. Create Transactions
            // Initial Balance (Income)
            if (data.income > 0) {
                await financialService.createTransaction({
                    category_id: incomeCat.id,
                    amount: data.income,
                    date: new Date().toISOString(),
                    description: "Initial Wallet Balance",
                    user_id: 1
                });
            }

            // General Savings (Expense)
            if (data.savings > 0) {
                await financialService.createTransaction({
                    category_id: savingCat.id,
                    amount: data.savings,
                    date: new Date().toISOString(),
                    description: "Initial Savings Allocation",
                    user_id: 1
                });
            }



            await refreshData();
            setIsInitialSetupOpen(false);
        } catch (error) {
            console.error("Failed initial setup", error);
        }
    };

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
            // 1. Delete the Category
            await financialService.deleteCategory(categoryToDelete.id);

            // 2. Cascade: Delete Linked Goal (if Category was a Saving bucket)
            if (categoryToDelete.bucket === 'saving' || categoryToDelete.bucket === 'savings') {
                const linkedGoal = goals.find(g => g.name.toLowerCase() === categoryToDelete.name.toLowerCase());
                if (linkedGoal) {
                    await financialService.deleteGoal(linkedGoal.id);
                }
            }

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

                // NEW: Validation & Reallocation Logic for Initial Deposit
                let contraAmount = 0;
                let generalSavingsCatId = -1;

                if (data.saved_amount > 0) {
                    // Calculate Liquid Assets (Wallet Balance + General Savings Balance)
                    const genSavingsCat = categories.find(c => c.name === "General Savings" && (c.bucket === 'saving' || c.bucket === 'savings'));

                    let genSavingsBalance = 0;
                    if (genSavingsCat) {
                        generalSavingsCatId = genSavingsCat.id;
                        genSavingsBalance = transactions
                            .filter(t => t.category_id === genSavingsCat.id)
                            .reduce((sum, t) => sum + t.amount, 0);
                    }

                    // Available Funds = Current Balance + General Savings (since Balance = Income - Expenses, and Savings is an Expense)
                    const distinctLiquidFunds = metrics.balance + genSavingsBalance;

                    if (data.saved_amount > distinctLiquidFunds) {
                        alert(`Cannot allocate ${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(data.saved_amount)}. Exceeds available funds (${new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(distinctLiquidFunds)})`);
                        return;
                    }

                    // Calculate Reallocation: Take from General Savings first
                    contraAmount = Math.min(data.saved_amount, genSavingsBalance);
                }

                // 1. Create Goal
                await financialService.createGoal({
                    ...data,
                    user_id: 1 // TODO: Auth
                });

                // 2. Check/Create Category
                const existingCat = categories.find(c =>
                    c.name.toLowerCase() === data.name.toLowerCase() &&
                    (c.bucket === 'saving' || c.bucket === 'savings')
                );

                let categoryId = existingCat?.id;

                if (!existingCat) {
                    const newCat = await financialService.createCategory({
                        name: data.name,
                        type: 'expense',
                        bucket: 'saving',
                        user_id: 1
                    });
                    categoryId = newCat.id;
                }

                // 3. Create Initial Transaction(s) with Source Tracking
                if (data.saved_amount > 0 && categoryId) {

                    // A. Fund from General Savings
                    if (contraAmount > 0) {
                        // 1. Expense on Goal (Funded by Savings)
                        await financialService.createTransaction({
                            category_id: categoryId,
                            amount: contraAmount,
                            date: new Date().toISOString(),
                            description: `Initial savings for ${data.name} (from General Savings)`,
                            source: 'General Savings', // Custom Source
                            user_id: 1
                        });

                        // 2. Reduce General Savings (Contra Entry)
                        if (generalSavingsCatId !== -1) {
                            await financialService.createTransaction({
                                category_id: generalSavingsCatId,
                                amount: -contraAmount,
                                date: new Date().toISOString(),
                                description: `Reallocation to ${data.name}`,
                                source: 'Reallocation',
                                user_id: 1
                            });
                        }
                    }

                    // B. Fund from Income (Remaining Amount)
                    const remainingAmount = data.saved_amount - contraAmount;
                    if (remainingAmount > 0) {
                        await financialService.createTransaction({
                            category_id: categoryId,
                            amount: remainingAmount,
                            date: new Date().toISOString(),
                            description: `Initial savings for ${data.name} (from Income)`,
                            source: 'income',
                            user_id: 1
                        });
                    }
                }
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
            // 1. Delete the Goal
            await financialService.deleteGoal(goalToDelete.id);

            // 2. Cascade: Delete Linked Category and its Transactions
            const linkedCategory = categories.find(c =>
                c.name.toLowerCase() === goalToDelete.name.toLowerCase() &&
                (c.bucket === 'saving' || c.bucket === 'savings')
            );

            if (linkedCategory) {
                // 2a. Delete all transactions associated with this category
                // This effectively "refunds" the money to the wallet because the expenses are removed.
                const linkedTransactions = transactions.filter(t => t.category_id === linkedCategory.id);
                for (const tx of linkedTransactions) {
                    await financialService.deleteTransaction(tx.id);
                }

                // 2b. Delete the Category
                await financialService.deleteCategory(linkedCategory.id);
            }

            await refreshData();
            setIsDeletingGoal(false);
            setGoalToDelete(null);
        } catch (error) {
            console.error("Failed to delete goal", error);
        }
    };

    // DEBUG: Reset Everything
    const handleDebugReset = async () => {
        if (!window.confirm("⚠️ DEBUG: ARE YOU SURE? This will DELETE ALL DATA (Transactions, Goals, Categories) and restart the flow.")) return;

        try {
            // 1. Delete All Transactions
            for (const t of transactions) {
                await financialService.deleteTransaction(t.id);
            }

            // 2. Delete All Goals
            for (const g of goals) {
                await financialService.deleteGoal(g.id);
            }

            // 3. Delete All Categories
            for (const c of categories) {
                await financialService.deleteCategory(c.id);
            }

            // 4. Refresh -> Triggers Initial Setup
            await refreshData();
        } catch (error) {
            console.error("Reset failed", error);
            alert("Reset failed. Check console.");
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

                        <div className="flex items-center gap-3">
                            {/* DEBUG RESET BUTTON */}
                            <button
                                onClick={handleDebugReset}
                                className="p-2.5 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors border border-dashed border-rose-200"
                                title="DEBUG: Reset Everything"
                            >
                                <RotateCcw size={20} />
                            </button>

                            {/* Context Action Button */}
                            <button
                                onClick={() => {
                                    if (view === 'category') setIsAddingCategory(true);
                                    if (view === 'transaction') setIsAddingTransaction(true);
                                    if (view === 'goals') setIsAddingGoal(true);
                                }}
                                className={`px-6 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-black font-bold transition-all shadow-lg flex items-center gap-2 ${view === 'home' || view === 'budgeting' ? 'hidden' : ''}`}
                            >
                                <span>+ {view === 'category' ? 'Category' : view === 'transaction' ? 'Transaction' : view === 'goals' ? 'New Goal' : 'Add New'}</span>
                            </button>
                        </div>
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
                transactions={transactions}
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

            <InitialSetupModal
                isOpen={isInitialSetupOpen}
                onClose={() => setIsInitialSetupOpen(false)}
                onSave={handleInitialSetup}
            />
        </div>
    );
};

export default Financial;
