import Card from "../../../components/Card";

export interface TaskProps {
    id: string;
    title: string;
    description?: string;
    deadline: string;
    type: 'Assignment' | 'Exam' | 'Project';
    status: 'Pending' | 'In Progress' | 'Done';
    priority: number;
}

interface TaskCardProps {
    task: TaskProps;
    onClick: () => void;
}

export default function TaskCard({ task, onClick }: TaskCardProps) {
    const typeColors = {
        'Assignment': 'bg-blue-100 text-blue-700',
        'Exam': 'bg-red-100 text-red-700',
        'Project': 'bg-purple-100 text-purple-700',
    };

    const priorityConfig = {
        1: { label: 'Low', color: 'bg-slate-100 text-slate-600' },
        2: { label: 'Medium', color: 'bg-orange-100 text-orange-700' },
        3: { label: 'High', color: 'bg-red-100 text-red-700' },
    };

    const priorityInfo = priorityConfig[task.priority as 1 | 2 | 3] || priorityConfig[1];

    return (
        <Card onClick={onClick} className="p-4 mb-3 hover:shadow-md cursor-pointer border-l-4 border-l-transparent hover:border-l-blue-500 transition-all">
            <div className="flex justify-between items-start mb-2">
                <div className="flex gap-2">
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${typeColors[task.type]}`}>
                        {task.type}
                    </span>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${priorityInfo.color}`}>
                        {priorityInfo.label}
                    </span>
                </div>
                {task.status === 'Done' && (
                    <span className="text-xs font-bold text-green-600">✓ Done</span>
                )}
            </div>
            <h4 className="font-semibold text-slate-800 mb-1 leading-tight">{task.title}</h4>
            <div className="flex items-center text-xs text-slate-500 mt-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {task.deadline}
            </div>
        </Card>
    );
}
