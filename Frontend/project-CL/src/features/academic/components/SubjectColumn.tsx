import TaskCard, { type TaskProps } from "./TaskCard";

interface SubjectColumnProps {
    subjectName: string;
    tasks: TaskProps[];
}

export default function SubjectColumn({ subjectName, tasks }: SubjectColumnProps) {
    return (
        <div className="min-w-[300px] shrink-0 flex flex-col h-full">
            <div className="bg-slate-100 p-3 rounded-t-xl border-b border-slate-200 flex justify-between items-center">
                <h3 className="font-bold text-slate-700">{subjectName}</h3>
                <span className="bg-slate-200 text-slate-600 text-xs font-bold px-2 py-1 rounded-full">{tasks.length}</span>
            </div>
            <div className="bg-slate-50 p-3 flex-1 overflow-y-auto rounded-b-xl border border-slate-200 border-t-0">
                {tasks.length > 0 ? (
                    tasks.map(task => (
                        <TaskCard key={task.id} task={task} />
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
