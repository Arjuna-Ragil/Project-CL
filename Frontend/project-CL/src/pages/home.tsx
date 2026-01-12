import Header from "../components/Header";
import ModuleCard from "../components/ModuleCard";
import Card from "../components/Card";
import { useFinancialDashboard } from "../features/financial/hooks/useFinancialDashboard";
import { useAcademicDashboard } from "../features/academic/hooks/useAcademicDashboard";

export default function Home() {
    const { metrics: finMetrics, loading: finLoading } = useFinancialDashboard();
    const { metrics: acadMetrics, loading: acadLoading } = useAcademicDashboard();

    const formatCurrency = (val: number) => {
        if (Math.abs(val) >= 1_000_000_000) {
            return `Rp ${(val / 1_000_000_000).toFixed(1)}B`;
        } else if (Math.abs(val) >= 1_000_000) {
            return `Rp ${(val / 1_000_000).toFixed(1)}M`;
        }
        return `Rp ${(val / 1000).toFixed(0)}k`;
    };

    return (
        <div className="min-h-screen bg-slate-50 p-8 font-sans">
            <div className="max-w-6xl mx-auto space-y-8">
                <Header title="Personal ERP" subtitle="Welcome back, Arjuna" />

                {/* Quick Stats / Summary Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="bg-linear-to-br from-indigo-500 to-purple-600 border-none text-white">
                        <div className="text-indigo-100 text-sm font-medium mb-1">Total Assets</div>
                        <div className="text-3xl font-bold">
                            {finLoading ? "Loading..." : formatCurrency(finMetrics.balance)}
                        </div>
                        <div className="mt-4 text-xs bg-white/20 inline-block px-2 py-1 rounded">
                            {finLoading ? "..." : (finMetrics.totalIncome > 0 ? "Active" : "No Income")}
                        </div>
                    </Card>
                    <Card>
                        <div className="text-slate-500 text-sm font-medium mb-1">Pending Tasks</div>
                        <div className="text-3xl font-bold text-slate-900">
                            {acadLoading ? "..." : acadMetrics.pendingTasks}
                        </div>
                        <div className="mt-4 text-xs text-orange-600 bg-orange-50 inline-block px-2 py-1 rounded font-medium">
                            {acadLoading ? "..." : `${acadMetrics.upcomingDeadlines.length} Upcoming`}
                        </div>
                    </Card>
                    <Card>
                        <div className="text-slate-500 text-sm font-medium mb-1">Academic Status</div>
                        <div className="text-3xl font-bold text-slate-900">
                            {acadLoading ? "..." : `${acadMetrics.gpa.toFixed(2)} GPA`}
                        </div>
                        <div className="mt-4 text-xs text-green-600 bg-green-50 inline-block px-2 py-1 rounded font-medium">
                            {acadLoading ? "..." : `${acadMetrics.totalSks} SKS Completed`}
                        </div>
                    </Card>
                </div>

                {/* Modules Grid */}
                <div>
                    <h2 className="text-xl font-bold text-slate-800 mb-6">Modules</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <ModuleCard
                            title="Academic"
                            description="Manage courses, grades, and schedules."
                            to="/academic"
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                </svg>
                            }
                            color="bg-indigo-50 text-indigo-600"
                        />
                        <ModuleCard
                            title="Finance"
                            description="Track income, expenses, and investments."
                            to="/finance"
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            }
                            color="bg-emerald-50 text-emerald-600"
                        />

                        {/* More Modules Placeholder */}
                        <div className="flex flex-col items-center justify-center p-6 bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 h-full min-h-[160px]">
                            <div className="text-slate-400 mb-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                            <span className="text-slate-500 font-medium">More modules to come</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
