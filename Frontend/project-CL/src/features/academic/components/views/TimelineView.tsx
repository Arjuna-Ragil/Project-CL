import { useEffect, useRef } from 'react';
import type { Task, Subject } from "../../services/academicService";

interface TimelineViewProps {
    tasks: Task[];
    subjects: Subject[];
    onTaskClick: (task: Task) => void;
}

interface TimelineItem {
    type: 'group' | 'today';
    date: number; // timestamp
    data?: Task[];
}

export default function TimelineView({ tasks, subjects, onTaskClick }: TimelineViewProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    // 1. Prepare items: Group Tasks by Date + Today Marker
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const getSubjectColor = (subjectId?: number) => {
        if (!subjectId) return '#cbd5e1';
        const sub = subjects.find(s => s.id === subjectId);
        return sub ? sub.color : '#cbd5e1';
    };

    // Group tasks by date
    const tasksByDate = new Map<string, Task[]>();
    tasks.forEach(task => {
        const d = new Date(task.deadline);
        d.setHours(0, 0, 0, 0);
        const key = d.getTime();
        const existing = tasksByDate.get(String(key)) || [];
        existing.push(task);
        tasksByDate.set(String(key), existing);
    });

    const timelineItems: TimelineItem[] = [];

    // Add Task Groups
    tasksByDate.forEach((groupTasks, dateStr) => {
        timelineItems.push({
            type: 'group',
            date: Number(dateStr),
            data: groupTasks
        });
    });

    // Add Today Marker
    timelineItems.push({
        type: 'today',
        date: today.getTime()
    });

    // Sort by date
    timelineItems.sort((a, b) => a.date - b.date);

    // Scroll to "Today" on mount
    useEffect(() => {
        // Small timeout to ensure render
        setTimeout(() => {
            if (scrollContainerRef.current) {
                const todayEl = scrollContainerRef.current.querySelector('#timeline-today');
                if (todayEl) {
                    todayEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                }
            }
        }, 100);
    }, [tasks]);

    return (
        <div ref={scrollContainerRef} className="h-full w-full overflow-x-auto overflow-y-hidden bg-slate-50 relative custom-scrollbar flex flex-col justify-center">

            <div className="min-w-max flex items-stretch h-[calc(100%-4rem)] px-20 relative my-auto">
                {/* Main Horizontal Line */}
                <div className="absolute left-0 right-0 top-1/2 h-1 bg-slate-200 -translate-y-1/2 z-0 rounded-full"></div>

                {timelineItems.map((item, index) => {
                    if (item.type === 'today') {
                        return (
                            <div key="today" id="timeline-today" className="flex flex-col justify-center items-center gap-2 mx-8 relative z-10 transition-all duration-500 animate-in fade-in zoom-in">
                                <div className="w-4 h-4 rounded-full bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.4)]"></div>
                                <div className="absolute top-1/2 pt-6 text-orange-500 font-bold text-sm whitespace-nowrap">Today</div>
                            </div>
                        );
                    }

                    const groupTasks = item.data as Task[];
                    // Allow multiple tasks to share the same top/bottom slot
                    const isTop = index % 2 === 0;

                    return (
                        <div key={item.date} className="flex flex-col justify-center min-w-[320px] mx-4 relative group">

                            {/* Top Section */}
                            <div className={`flex-1 flex flex-col justify-end pb-8 relative transition-all duration-300 ${isTop ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                                {isTop && (
                                    <div className="flex flex-col gap-3 relative">
                                        {groupTasks.map((task) => (
                                            <CardContent key={task.id} task={task} color={getSubjectColor(task.subject_id)} onClick={() => onTaskClick(task)} />
                                        ))}
                                        {/* Connector Line - attach to bottom of the stack */}
                                        <div className="absolute -bottom-8 left-1/2 w-[2px] h-8 bg-slate-200 -translate-x-1/2"></div>
                                    </div>
                                )}
                            </div>

                            {/* Center Dot */}
                            <div className="h-0 flex items-center justify-center relative z-10">
                                <div
                                    className="w-3 h-3 rounded-full border-2 border-white shadow-sm transition-transform hover:scale-125"
                                    style={{ backgroundColor: groupTasks.length > 1 ? '#64748b' : getSubjectColor(groupTasks[0].subject_id) }}
                                    title={`${groupTasks.length} Task${groupTasks.length > 1 ? 's' : ''}`}
                                ></div>
                            </div>

                            {/* Bottom Section */}
                            <div className={`flex-1 flex flex-col justify-start pt-8 relative transition-all duration-300 ${!isTop ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                                {!isTop && (
                                    <div className="flex flex-col gap-3 relative">
                                        {/* Connector Line - attach to top of the stack */}
                                        <div className="absolute -top-8 left-1/2 w-[2px] h-8 bg-slate-200 -translate-x-1/2"></div>
                                        {groupTasks.map((task) => (
                                            <CardContent key={task.id} task={task} color={getSubjectColor(task.subject_id)} onClick={() => onTaskClick(task)} />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function CardContent({ task, color, onClick }: { task: Task, color: string, onClick: () => void }) {
    return (
        <div
            onClick={onClick}
            className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer hover:-translate-y-1 relative overflow-hidden group"
        >
            {/* Color accent strip */}
            <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: color }}></div>

            <div className="pl-2">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                        {new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${task.type === 'Exam' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                        }`}>
                        {task.type}
                    </span>
                </div>

                <h4 className="text-slate-800 font-bold mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors" title={task.title}>{task.title}</h4>

                <div className="flex items-center justify-between text-xs text-slate-500 mt-2">
                    <span>{new Date(task.deadline).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                    <span className={task.status === 'Done' ? 'text-green-600 font-bold' : ''}>{task.status}</span>
                </div>
            </div>
        </div>
    )
}
