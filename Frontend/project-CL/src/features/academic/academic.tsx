import { useEffect, useState } from 'react';
import Header from "../../components/Header";
import SubjectColumn from "./components/SubjectColumn";
import type { TaskProps } from "./components/TaskCard";
import { Search } from 'lucide-react';
import { useSubject } from './hooks/useSubject';
import EditSubjectModal from "./components/EditSubjectModal";
import DeleteSubjectModal from "./components/DeleteSubjectModal";
import AddSubjectModal from "./components/AddSubjectModal";
import CreateTaskModal from "./components/CreateTaskModal";
import TaskDetailsModal from "./components/TaskDetailsModal";
import EditTaskModal from "./components/EditTaskModal";
import DeleteTaskModal from "./components/DeleteTaskModal";
import type { Subject } from "./services/academicService";

export default function Academic() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [sortBy, setSortBy] = useState('Date');

    const { subjects, tasks, loading, error, refetch, updateSubject, deleteSubject, createSubject, createTask, updateTask, deleteTask } = useSubject()

    // State for modals
    const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
    const [deletingSubject, setDeletingSubject] = useState<Subject | null>(null);
    const [isAddingSubject, setAddingSubject] = useState(false);
    const [isCreatingTask, setCreatingTask] = useState(false);
    const [selectedTask, setSelectedTask] = useState<TaskProps | null>(null);
    const [editingTask, setEditingTask] = useState<any | null>(null);
    const [deletingTask, setDeletingTask] = useState<TaskProps | null>(null);

    useEffect(() => {
        console.log(subjects)
        console.log(tasks)
    }, [subjects])

    const handleSaveSubject = async (name: string, color: string, category: string) => {
        if (editingSubject) {
            await updateSubject(editingSubject.id, name, color, category);
            setEditingSubject(null);
        }
    };

    const handleDeleteSubject = async () => {
        if (deletingSubject) {
            await deleteSubject(deletingSubject.id);
            setDeletingSubject(null);
        }
    };

    const handleCreateSubject = async (name: string, color: string, category: string) => {
        await createSubject(name, color, category);
        setAddingSubject(false);
    }

    const handleCreateTask = async (task: any) => {
        await createTask(task);
        setCreatingTask(false);
    }

    const handleUpdateTask = async (id: number, task: any) => {
        await updateTask(id, task);
        setEditingTask(null);
    }

    const handleDeleteTask = async () => {
        if (deletingTask) {
            await deleteTask(Number(deletingTask.id));
            setDeletingTask(null);
        }
    }

    if (loading) {
        return <div>Loading...</div>
    }

    return (
        <div className="min-h-screen h-full w-full flex flex-col bg-white overflow-hidden">
            <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex-none w-full">
                <Header title="Academic" subtitle="Manage your studies" />

                <div className="flex flex-col w-full gap-5">
                    {/* Search */}
                    <div className="flex flex-row group items-center w-full p-2 gap-5 bg-slate-50 border border-slate-200 rounded-lg">
                        <Search />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            className="outline-none w-full"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    {/* Filter and Sort */}
                    <div className="flex flex-row gap-5">
                        <select
                            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                        >
                            <option value="All">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Done">Done</option>
                        </select>
                        <select
                            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="Date">Sort by Date</option>
                            <option value="Priority">Sort by Priority</option>
                        </select>
                        <button
                            onClick={() => setCreatingTask(true)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors shadow-sm whitespace-nowrap">
                            + New Task
                        </button>
                    </div>
                </div>
            </div>

            {/* Kanban Board Area */}
            <div className="flex-1 p-4 w-full ">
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
                                onEdit={() => setEditingSubject(subject)}
                                onDelete={() => setDeletingSubject(subject)}
                                onTaskClick={(task) => setSelectedTask(task)}
                            />
                        )
                    })}
                    {/* Add Subject Placeholder */}
                    <div
                        onClick={() => setAddingSubject(true)}
                        className="min-w-[300px] shrink-0 flex items-center justify-center border-2 border-dashed border-slate-200 rounded-xl hover:border-slate-300 hover:bg-slate-50 cursor-pointer transition-all"
                    >
                        <span className="text-slate-400 font-medium">+ Add Subject</span>
                    </div>
                </div>
            </div>

            {/* Modals */}
            {editingSubject && (
                <EditSubjectModal
                    isOpen={!!editingSubject}
                    onClose={() => setEditingSubject(null)}
                    onSave={handleSaveSubject}
                    initialName={editingSubject.name}
                    initialColor={editingSubject.color}
                    initialCategory={editingSubject.category || ''}
                />
            )}

            <DeleteSubjectModal
                isOpen={!!deletingSubject}
                onClose={() => setDeletingSubject(null)}
                onConfirm={handleDeleteSubject}
                subjectName={deletingSubject?.name || ''}
            />

            <AddSubjectModal
                isOpen={isAddingSubject}
                onClose={() => setAddingSubject(false)}
                onSave={handleCreateSubject}
            />

            <CreateTaskModal
                isOpen={isCreatingTask}
                onClose={() => setCreatingTask(false)}
                onSave={handleCreateTask}
                subjects={subjects}
            />

            <TaskDetailsModal
                isOpen={!!selectedTask}
                onClose={() => setSelectedTask(null)}
                task={selectedTask}
                onEdit={(task) => {
                    // Find full task details from tasks array if needed, or pass current props
                    // Tasks array has full details? TaskProps in TaskCard has subset?
                    // Task in hook has full details. We need to match ID.
                    const fullTask = tasks.find(t => String(t.id) === task.id);
                    setEditingTask(fullTask || task);
                    // setSelectedTask(null); // Keep details open? Or close? User request implies edit from details. Usually closes details.
                }}
                onDelete={(task) => {
                    setDeletingTask(task);
                    // setSelectedTask(null);
                }}
            />

            <EditTaskModal
                isOpen={!!editingTask}
                onClose={() => setEditingTask(null)}
                onSave={handleUpdateTask}
                subjects={subjects}
                initialTask={editingTask}
            />

            <DeleteTaskModal
                isOpen={!!deletingTask}
                onClose={() => setDeletingTask(null)}
                onConfirm={handleDeleteTask}
                taskTitle={deletingTask?.title || ''}
            />
        </div>
    )
}