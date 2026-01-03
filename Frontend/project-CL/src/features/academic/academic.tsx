import { useEffect, useState } from 'react';
import Header from "../../components/Header";
import type { TaskProps } from "./components/TaskCard";
import { Layout, Grid, Calendar, Clock } from 'lucide-react';
import { useSubject } from './hooks/useSubject';
import EditSubjectModal from "./components/EditSubjectModal";
import DeleteSubjectModal from "./components/DeleteSubjectModal";
import AddSubjectModal from "./components/AddSubjectModal";
import CreateTaskModal from "./components/CreateTaskModal";
import TaskDetailsModal from "./components/TaskDetailsModal";
import EditTaskModal from "./components/EditTaskModal";
import DeleteTaskModal from "./components/DeleteTaskModal";
import type { Subject } from "./services/academicService";

// Views
import KanbanBoard from "./components/views/KanbanBoard";
import SubjectsGrid from "./components/views/SubjectsGrid";
import CalendarView from "./components/views/CalendarView";
import TimelineView from "./components/views/TimelineView";
import AcademicHome from "./components/views/AcademicHome";

export default function Academic() {
    const [view, setView] = useState<'home' | 'board' | 'grid' | 'calendar' | 'timeline'>('home');

    const { subjects, tasks, loading, updateSubject, deleteSubject, createSubject, createTask, updateTask, deleteTask } = useSubject()

    // State for modals
    const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
    const [deletingSubject, setDeletingSubject] = useState<Subject | null>(null);
    const [isAddingSubject, setAddingSubject] = useState(false);
    const [isCreatingTask, setCreatingTask] = useState(false);
    const [selectedTask, setSelectedTask] = useState<TaskProps | null>(null);
    const [editingTask, setEditingTask] = useState<any | null>(null);
    const [deletingTask, setDeletingTask] = useState<TaskProps | null>(null);

    // Initial log
    useEffect(() => {
        // console.log(subjects, tasks)
    }, [subjects, tasks])

    const handleSaveSubject = async (name: string, color: string, category: string, dosen: string, room: string, schedule: string, status: string, grade: string, sks: string, semester: string) => {
        if (editingSubject) {
            await updateSubject(editingSubject.id, name, color, category, dosen, room, schedule, status, grade, sks, semester);
            setEditingSubject(null);
        }
    };

    const handleDeleteSubject = async () => {
        if (deletingSubject) {
            await deleteSubject(deletingSubject.id);
            setDeletingSubject(null);
        }
    };

    const handleCreateSubject = async (name: string, color: string, category: string, dosen: string, room: string, schedule: string, status: string, grade: string, sks: string, semester: string) => {
        await createSubject(name, color, category, dosen, room, schedule, status, grade, sks, semester);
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

    const onTaskClick = (task: any) => {
        // Create TaskProps format from raw task if needed or pass directly if compatible
        // The TaskDetailsModal expects TaskProps.
        const t: TaskProps = {
            id: String(task.id),
            title: task.title,
            description: task.description,
            deadline: new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            type: task.type,
            status: task.status,
            priority: task.priority
        }
        setSelectedTask(t);
    }

    if (loading) {
        return <div>Loading...</div>
    }

    const ViewButton = ({ id, label, icon: Icon }: any) => (
        <button
            onClick={() => setView(id)}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 font-medium ${view === id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
        >
            <Icon size={18} />
            <span>{label}</span>
        </button>
    );

    return (
        <div className="min-h-screen h-full w-full flex flex-col bg-white overflow-hidden">
            <div className="px-6 pt-6 pb-4 border-b border-slate-100 flex-none w-full">
                <Header title="Academic" subtitle="Manage your studies" />

                <div className="flex flex-col w-full gap-5 mt-4">
                    {/* Controls Row */}
                    <div className="flex justify-between items-center w-full gap-4">

                        {/* View Switcher - Main Nav */}
                        <div className="flex flex-wrap gap-2">
                            <ViewButton id="home" label="Home" icon={Layout} />
                            <ViewButton id="grid" label="Subjects" icon={Grid} />
                            <ViewButton id="board" label="Kanban" icon={Layout} />
                            <ViewButton id="calendar" label="Calendar" icon={Calendar} />
                            <ViewButton id="timeline" label="Timeline" icon={Clock} />
                        </div>
                        <button
                            onClick={() => {
                                if (view === 'grid') setAddingSubject(true);
                                else setCreatingTask(true);
                            }}
                            className={`${view === 'home' ? 'hidden' : ''} px-6 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-black font-bold transition-all shadow-lg flex items-center gap-2`}
                        >
                            <span>+ {view === 'grid' ? 'Subject' : 'Task'}</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* View Area */}
            <div className="flex-1 w-full overflow-hidden bg-slate-50 relative">
                {view === 'home' && (
                    <AcademicHome subjects={subjects} onChangeView={setView} />
                )}
                {view === 'board' && (
                    <KanbanBoard
                        subjects={subjects.filter(s => s.status !== 'Done')}
                        tasks={tasks.filter(t => {
                            const sub = subjects.find(s => s.id === t.subject_id);
                            return sub && sub.status !== 'Done';
                        })}
                        onAddSubject={() => setAddingSubject(true)}
                        onEditSubject={setEditingSubject}
                        onDeleteSubject={setDeletingSubject}
                        onTaskClick={onTaskClick}
                    />
                )}
                {view === 'grid' && (
                    <SubjectsGrid
                        subjects={subjects}
                        onEditSubject={setEditingSubject}
                        onDeleteSubject={setDeletingSubject}
                    />
                )}
                {view === 'calendar' && (
                    <CalendarView
                        subjects={subjects.filter(s => s.status !== 'Done')}
                        tasks={tasks.filter(t => {
                            const sub = subjects.find(s => s.id === t.subject_id);
                            return sub && sub.status !== 'Done';
                        })}
                        onTaskClick={onTaskClick}
                    />
                )}
                {view === 'timeline' && (
                    <TimelineView
                        tasks={tasks.filter(t => {
                            const sub = subjects.find(s => s.id === t.subject_id);
                            return sub && sub.status !== 'Done';
                        })}
                        subjects={subjects.filter(s => s.status !== 'Done')}
                        onTaskClick={onTaskClick}
                    />
                )}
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
                    initialDosen={editingSubject.dosen || ''}
                    initialRoom={editingSubject.room || ''}
                    initialSchedule={editingSubject.schedule || ''}
                    initialStatus={editingSubject.status || 'Current'}
                    initialGrade={editingSubject.grade || ''}
                    initialSks={editingSubject.sks || ''}
                    initialSemester={editingSubject.semester || ''}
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
                    const fullTask = tasks.find(t => String(t.id) === task.id);
                    setEditingTask(fullTask || task);
                }}
                onDelete={(task) => {
                    setDeletingTask(task);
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