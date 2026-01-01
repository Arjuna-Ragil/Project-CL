import SubjectColumn from "../SubjectColumn";
import type { TaskProps } from "../TaskCard";
import type { Subject, Task } from "../../services/academicService";

interface KanbanBoardProps {
    subjects: Subject[];
    tasks: Task[];
    onEditSubject: (subject: Subject) => void;
    onDeleteSubject: (subject: Subject) => void;
    onTaskClick: (task: TaskProps) => void;
    onAddSubject: () => void;
}

export default function KanbanBoard({ subjects, tasks, onEditSubject, onDeleteSubject, onTaskClick, onAddSubject }: KanbanBoardProps) {
    return (
        <div className="flex h-full gap-6 w-full overflow-x-scroll p-2">
            {subjects.map((subject) => {
                const subjectTasks: TaskProps[] = tasks.filter(task => task.subject_id === subject.id).map(task => ({
                    id: String(task.id),
                    title: task.title,
                    deadline: new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                    type: task.type as 'Assignment' | 'Exam' | 'Project',
                    status: task.status as 'Pending' | 'In Progress' | 'Done',
                    description: task.description,
                    priority: task.priority
                }));

                return (
                    <SubjectColumn
                        key={subject.id}
                        subjectName={subject.name}
                        subjectColor={subject.color}
                        tasks={subjectTasks}
                        onEdit={() => onEditSubject(subject)}
                        onDelete={() => onDeleteSubject(subject)}
                        onTaskClick={(task) => onTaskClick(task)}
                    />
                )
            })}
            {/* Add Subject Placeholder */}
            <div
                onClick={onAddSubject}
                className="min-w-[300px] shrink-0 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-xl hover:border-slate-300 hover:bg-slate-50 cursor-pointer transition-all"
            >
                <span className="text-slate-400 font-medium">+ Add Subject</span>
            </div>
        </div>
    );
}
