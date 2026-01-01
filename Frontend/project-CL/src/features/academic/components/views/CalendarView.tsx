import type { Subject, Task } from "../../services/academicService";
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarViewProps {
    subjects: Subject[];
    tasks: Task[];
    onTaskClick: (task: Task) => void;
}

export default function CalendarView({ subjects, tasks, onTaskClick }: CalendarViewProps) {
    const [currentDate, setCurrentDate] = useState(new Date());

    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay(); // 0 = Sun

    // Adjust for Monday start if needed, currently let's assume Sunday start for standard Layout
    // But academic usually Monday start? Let's use standard Sunday start for simplicity, user can request mod.

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const isSameDay = (d1: Date, d2: Date) => {
        return d1.getDate() === d2.getDate() &&
            d1.getMonth() === d2.getMonth() &&
            d1.getFullYear() === d2.getFullYear();
    };

    // Helper to check if a subject schedule matches the day of week
    // Assuming schedule string contains "Mon", "Tue", etc.
    const getSubjectsForDay = (date: Date) => {
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' }); // "Mon", "Tue"
        return subjects.filter(s => s.schedule && s.schedule.includes(dayName));
    };

    const getTasksForDay = (date: Date) => {
        return tasks.filter(t => {
            const taskDate = new Date(t.deadline);
            return isSameDay(taskDate, date);
        });
    };

    const renderCalendarGrid = () => {
        const slots = [];
        // Empty slots for previous month
        for (let i = 0; i < firstDayOfMonth; i++) {
            slots.push(<div key={`empty-${i}`} className="h-32 bg-slate-50 border border-slate-100"></div>);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
            const daySubjects = getSubjectsForDay(date);
            const dayTasks = getTasksForDay(date);
            const isToday = isSameDay(date, new Date());

            slots.push(
                <div key={day} className={`h-32 border border-slate-100 p-2 overflow-y-auto ${isToday ? 'bg-blue-50/50' : 'bg-white'}`}>
                    <div className={`font-semibold text-sm mb-1 ${isToday ? 'text-blue-600' : 'text-slate-500'}`}>{day}</div>

                    <div className="flex flex-col gap-1">
                        {/* Subjects/Classes */}
                        {daySubjects.map((sub) => (
                            <div key={`sub-${sub.id}`} className="px-1.5 py-0.5 rounded text-[10px] font-medium truncate text-white"
                                style={{ backgroundColor: sub.color }}>
                                {sub.name} ({sub.room})
                            </div>
                        ))}

                        {/* Tasks */}
                        {dayTasks.map((task) => (
                            <div
                                key={`task-${task.id}`}
                                onClick={() => onTaskClick(task)}
                                className="px-1.5 py-0.5 rounded text-[10px] font-medium truncate bg-slate-100 text-slate-700 border border-slate-200 cursor-pointer hover:bg-slate-200"
                            >
                                {task.type === 'Exam' ? 'Please Study!' : ''} {task.title}
                            </div>
                        ))}
                    </div>
                </div>
            );
        }
        return slots;
    };

    return (
        <div className="h-full flex flex-col p-4">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-slate-800">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                <div className="flex gap-2">
                    <button onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-lg text-slate-600">
                        <ChevronLeft size={20} />
                    </button>
                    <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-lg text-slate-600">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            {/* Weekday Header */}
            <div className="grid grid-cols-7 mb-2 text-center">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                    <div key={d} className="text-sm font-semibold text-slate-400 uppercase tracking-wider">{d}</div>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-7 flex-1 border border-slate-200 rounded-lg overflow-hidden">
                {renderCalendarGrid()}
            </div>
        </div>
    );
}
