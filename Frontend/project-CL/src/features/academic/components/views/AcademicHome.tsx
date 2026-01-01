import { useMemo } from 'react';
import type { Subject } from "../../services/academicService";
import { Layout, Grid, Calendar, Clock, BookOpen, GraduationCap } from 'lucide-react';

interface AcademicHomeProps {
    subjects: Subject[];
    onChangeView: (view: 'board' | 'grid' | 'calendar' | 'timeline') => void;
}

export default function AcademicHome({ subjects, onChangeView }: AcademicHomeProps) {

    // GPA Calculation Logic
    const stats = useMemo(() => {
        let totalSKS = 0;
        let totalPoints = 0;
        const semesterPoints: Record<string, { points: number, sks: number }> = {};

        subjects.forEach(sub => {
            const sks = parseFloat(sub.sks) || 0;
            const points = getGradePoints(sub.grade);

            if (sks > 0 && sub.grade) { // Only count if SKS and Grade exist
                totalSKS += sks;
                totalPoints += (points * sks);

                const sem = sub.semester || 'Unknown';
                if (!semesterPoints[sem]) semesterPoints[sem] = { points: 0, sks: 0 };
                semesterPoints[sem].points += (points * sks);
                semesterPoints[sem].sks += sks;
            }
        });

        const ipk = totalSKS > 0 ? (totalPoints / totalSKS).toFixed(2) : '0.00';

        // Calculate IPS per semester
        const ipsList = Object.keys(semesterPoints).map(sem => ({
            semester: sem,
            ips: (semesterPoints[sem].points / semesterPoints[sem].sks).toFixed(2)
        })).sort((a, b) => Number(b.semester) - Number(a.semester)); // Newest first

        return { ipk, ipsList, totalSKS };
    }, [subjects]);

    return (
        <div className="h-full w-full p-8 overflow-y-auto bg-slate-50">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full max-w-6xl mx-auto">

                {/* LEFT COLUMN: STATS */}
                <div className="flex flex-col gap-6">
                    {/* IPK Card */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <GraduationCap size={120} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-500 mb-2 uppercase tracking-wide">Cumulative GPA (IPK)</h2>
                        <div className="text-6xl font-extrabold text-blue-600 mb-2">{stats.ipk}</div>
                        <p className="text-slate-400 font-medium">Total Credits (SKS): <span className="text-slate-600">{stats.totalSKS}</span></p>
                    </div>

                    {/* IPS List */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex-1 overflow-hidden flex flex-col">
                        <h2 className="text-lg font-bold text-slate-700 mb-6 flex items-center gap-2">
                            <BookOpen className="text-blue-500" />
                            GPA per Semester (IPS)
                        </h2>
                        <div className="overflow-y-auto pr-2 custom-scrollbar space-y-4">
                            {stats.ipsList.length > 0 ? (
                                stats.ipsList.map((item) => (
                                    <div key={item.semester} className="flex justify-between items-center p-4 rounded-xl bg-slate-50 border border-slate-100">
                                        <span className="font-bold text-slate-600">Semester {item.semester}</span>
                                        <span className="text-2xl font-bold text-slate-800">{item.ips}</span>
                                    </div>
                                ))
                            ) : (
                                <div className="text-slate-400 italic text-center py-4">No completed semesters yet.</div>
                            )}
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: NAVIGATION */}
                <div className="grid grid-cols-1 gap-4 content-center">
                    <NavButton
                        title="Subjects Grid"
                        desc="View all courses"
                        icon={<Grid size={32} />}
                        onClick={() => onChangeView('grid')}
                        color="bg-purple-50 text-purple-600 hover:bg-purple-100"
                    />
                    <NavButton
                        title="Kanban Board"
                        desc="Manage current tasks"
                        icon={<Layout size={32} />}
                        onClick={() => onChangeView('board')}
                        color="bg-blue-50 text-blue-600 hover:bg-blue-100"
                    />
                    <NavButton
                        title="Calendar"
                        desc="Monthly schedule"
                        icon={<Calendar size={32} />}
                        onClick={() => onChangeView('calendar')}
                        color="bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                    />
                    <NavButton
                        title="Timeline"
                        desc="Project roadmap"
                        icon={<Clock size={32} />}
                        onClick={() => onChangeView('timeline')}
                        color="bg-orange-50 text-orange-600 hover:bg-orange-100"
                    />
                </div>
            </div>
        </div>
    );
}

function NavButton({ title, desc, icon, onClick, color }: any) {
    return (
        <button
            onClick={onClick}
            className={`w-full p-6 rounded-2xl border border-transparent transition-all duration-200 hover:scale-[1.02] active:scale-95 flex items-center gap-6 shadow-sm ${color}`}
        >
            <div className="p-4 bg-white rounded-xl shadow-sm">
                {icon}
            </div>
            <div className="text-left">
                <h3 className="text-xl font-bold mb-1">{title}</h3>
                <p className="opacity-80 text-sm font-medium">{desc}</p>
            </div>
        </button>
    )
}

function getGradePoints(grade: string): number {
    const g = grade.toUpperCase().trim();
    if (g === 'A') return 4.0;
    if (g === 'A-') return 3.7;
    if (g === 'B+') return 3.3;
    if (g === 'B') return 3.0;
    if (g === 'B-') return 2.7;
    if (g === 'C+') return 2.3;
    if (g === 'C') return 2.0;
    if (g === 'D') return 1.0;
    if (g === 'E') return 0.0;
    return 0.0;
}
