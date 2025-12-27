import TaskCard, { type TaskProps } from "./TaskCard";
import { Pencil, Trash2 } from 'lucide-react';

interface SubjectColumnProps {
    subjectName: string;
    subjectColor: string;
    tasks: TaskProps[];
    onEdit: () => void;
    onDelete: () => void;
    onTaskClick: (task: TaskProps) => void;
}

export default function SubjectColumn({ subjectName, subjectColor, tasks, onEdit, onDelete, onTaskClick }: SubjectColumnProps) {
    return (
        <div className="min-w-[300px] shrink-0 flex flex-col h-full">
            <div className="p-3 rounded-t-xl border-b border-slate-200 flex justify-between items-center group relative" style={{ backgroundColor: subjectColor }}>
                <h3 className="font-bold text-slate-700 rounded-full bg-white border border-gray-300 px-2">{subjectName}</h3>

                <div className="flex items-center gap-2">
                    <div className="hidden group-hover:flex gap-1 bg-white/50 p-1 rounded-lg backdrop-blur-sm">
                        <button
                            onClick={(e) => { e.stopPropagation(); onEdit(); }}
                            className="p-1 hover:bg-white rounded text-slate-700 hover:text-blue-600 transition-colors"
                            title="Edit Subject"
                        >
                            <Pencil size={14} />
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); onDelete(); }}
                            className="p-1 hover:bg-white rounded text-slate-700 hover:text-red-600 transition-colors"
                            title="Delete Subject"
                        >
                            <Trash2 size={14} />
                        </button>
                    </div>
                    <span className="bg-slate-200 text-slate-600 text-xs font-bold px-2 py-1 rounded-full">{tasks.length}</span>
                </div>
            </div>
            <div className="bg-slate-50 p-3 flex-1 overflow-y-auto rounded-b-xl border border-slate-200 border-t-0">
                {tasks.length > 0 ? (
                    tasks.map(task => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            onClick={() => onTaskClick(task)}
                        />
                    ))
                ) : (
                    <div className="text-center py-8 text-slate-400 text-sm">
                        No active tasks
                    </div>
                )}
            </div>
        </div>
    );
}
