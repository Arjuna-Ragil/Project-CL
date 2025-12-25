import Header from "../components/Header";
import ModuleCard from "../components/ModuleCard";
import Card from "../components/Card";

export default function Home() {
    return (
        <div className="min-h-screen bg-slate-50 p-8 font-sans">
            <div className="max-w-6xl mx-auto space-y-8">
                <Header title="Personal ERP" subtitle="Welcome back, Arjuna" />

                {/* Quick Stats / Summary Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="bg-linear-to-br from-indigo-500 to-purple-600 border-none text-white">
                        <div className="text-indigo-100 text-sm font-medium mb-1">Total Assets</div>
                        <div className="text-3xl font-bold">RP 12.5M</div>
                        <div className="mt-4 text-xs bg-white/20 inline-block px-2 py-1 rounded">+2.5% this month</div>
                    </Card>
                    <Card>
                        <div className="text-slate-500 text-sm font-medium mb-1">Pending Tasks</div>
                        <div className="text-3xl font-bold text-slate-900">5</div>
                        <div className="mt-4 text-xs text-orange-600 bg-orange-50 inline-block px-2 py-1 rounded font-medium">3 High Priority</div>
                    </Card>
                    <Card>
                        <div className="text-slate-500 text-sm font-medium mb-1">Academic Status</div>
                        <div className="text-3xl font-bold text-slate-900">3.8 GPA</div>
                        <div className="mt-4 text-xs text-green-600 bg-green-50 inline-block px-2 py-1 rounded font-medium">Excellent</div>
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
                        <ModuleCard
                            title="Projects"
                            description="Manage personal and academic projects."
                            to="/projects"
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                                </svg>
                            }
                            color="bg-amber-50 text-amber-600"
                        />
                        <ModuleCard
                            title="Inventory"
                            description="Keep track of personal items and assets."
                            to="/inventory"
                            icon={
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                            }
                            color="bg-rose-50 text-rose-600"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}