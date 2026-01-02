import React from 'react';
import { useFinancialDashboard } from './hooks/useFinancialDashboard';
import { DashboardCards } from './components/DashboardCards';
import Header from "../../components/Header";

const Financial: React.FC = () => {
    const { metrics, loading, error } = useFinancialDashboard();

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen w-full">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen h-full w-full flex flex-col bg-white overflow-hidden">
            <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex-none w-full">
                <Header title="Financial" subtitle="Track your income, expenses, and savings goals" />

                {/* Future: Toolbar / Filters similar to Academic could go here */}
            </div>

            {/* View Area */}
            <div className="flex-1 w-full overflow-hidden bg-slate-50 relative">
                {!error ? (
                    <div className="flex items-center justify-center h-full text-red-500">
                        {error}
                    </div>
                ) : (
                    <DashboardCards metrics={metrics} />
                )}
            </div>
        </div>
    );
};

export default Financial;
