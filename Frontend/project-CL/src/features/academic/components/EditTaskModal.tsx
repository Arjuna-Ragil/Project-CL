import { useState, useEffect } from 'react';
import type { Subject, Task } from '../services/academicService';

interface EditTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (id: number, task: Partial<Task>) => void;
    subjects: Subject[];
    initialTask: any;
}

export default function EditTaskModal({ isOpen, onClose, onSave, subjects, initialTask }: EditTaskModalProps) {
    const [title, setTitle] = useState('');
    const [subjectId, setSubjectId] = useState<number | ''>('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState(1);
    const [deadline, setDeadline] = useState('');
    const [status, setStatus] = useState('Pending');
    const [type, setType] = useState('Assignment');

    useEffect(() => {
        if (initialTask) {
            setTitle(initialTask.title || '');
            setSubjectId(Number(initialTask.subject_id) || '');
            setDescription(initialTask.description || '');
            setPriority(initialTask.priority || 1);
            setType(initialTask.type || 'Assignment');

            // Format deadline for datetime-local input (YYYY-MM-DDThh:mm)
            if (initialTask.deadline) {
                const date = new Date(initialTask.deadline);
                // Adjust to local ISO string for input
                const localIso = new Date(date.getTime() - (date.getTimezoneOffset() * 60000)).toISOString().slice(0, 16);
                setDeadline(localIso);
            } else {
                setDeadline('');
            }
            setStatus(initialTask.status || 'Pending');
        }
    }, [initialTask]);

    if (!isOpen) return null;

    const handleSubmit = () => {
        if (!title.trim() || !subjectId || !deadline) return;

        onSave(Number(initialTask.id), {
            title,
            subject_id: Number(subjectId),
            description,
            priority: Number(priority),
            deadline: new Date(deadline).toISOString() as any,
            status,
            type: type as any
        });

        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
                <h2 className="text-xl font-bold text-slate-800 mb-4">Edit Task</h2>

                <div className="space-y-4">
                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Task Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter task title"
                        />
                    </div>

                    {/* Subject & Type */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                            <select
                                value={subjectId}
                                onChange={(e) => setSubjectId(Number(e.target.value))}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="" disabled>Select a subject</option>
                                {subjects.map(subject => (
                                    <option key={subject.id} value={subject.id}>
                                        {subject.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                            <select
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="Assignment">Assignment</option>
                                <option value="Exam">Exam</option>
                                <option value="Project">Project</option>
                            </select>
                        </div>
                    </div>

                    {/* Deadline & Priority */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Deadline</label>
                            <input
                                type="datetime-local"
                                value={deadline}
                                onChange={(e) => setDeadline(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Priority</label>
                            <select
                                value={priority}
                                onChange={(e) => setPriority(Number(e.target.value))}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value={1}>Low</option>
                                <option value={2}>Medium</option>
                                <option value={3}>High</option>
                            </select>
                        </div>
                    </div>

                    {/* Status */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Done">Done</option>
                        </select>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            rows={3}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                            placeholder="Add task details..."
                        />
                    </div>
                </div>

                <div className="flex justify-end gap-3 mt-6">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={!title.trim() || !subjectId || !deadline}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
