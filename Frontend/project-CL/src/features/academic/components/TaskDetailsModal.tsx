import { useState } from 'react';
import type { TaskProps } from './TaskCard';
import { useSubject } from '../hooks/useSubject';
import type { Note } from '../services/academicService';

interface TaskDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    task: TaskProps | null;
    onEdit: (task: TaskProps) => void;
    onDelete: (task: TaskProps) => void;
}

export default function TaskDetailsModal({ isOpen, onClose, task, onEdit, onDelete }: TaskDetailsModalProps) {
    // Hooks should strictly be called unconditionally. 
    // However, if we return null early, we violate hooks rules if useSubject is used.
    // So we must move early return AFTER hooks.

    // We need useSubject for notes
    const { notes, createNote, updateNote, deleteNote } = useSubject();

    const [newNoteTitle, setNewNoteTitle] = useState('');
    const [newNoteDesc, setNewNoteDesc] = useState('');
    const [isAddingNote, setIsAddingNote] = useState(false);
    const [editingNoteId, setEditingNoteId] = useState<number | null>(null);
    const [editNoteTitle, setEditNoteTitle] = useState('');
    const [editNoteDesc, setEditNoteDesc] = useState('');

    if (!isOpen || !task) return null;

    const taskNotes = notes.filter(n => n.task_id === Number(task.id));

    const handleAddNote = async () => {
        if (!newNoteTitle.trim()) return;
        await createNote({
            task_id: Number(task.id),
            title: newNoteTitle,
            description: newNoteDesc
        });
        setNewNoteTitle('');
        setNewNoteDesc('');
        setIsAddingNote(false);
    };

    const handleStartEditNote = (note: Note) => {
        setEditingNoteId(note.id);
        setEditNoteTitle(note.title);
        setEditNoteDesc(note.description);
    };

    const handleUpdateNote = async (id: number) => {
        await updateNote(id, {
            title: editNoteTitle,
            description: editNoteDesc
        });
        setEditingNoteId(null);
    };


    const typeColors = {
        'Assignment': 'bg-blue-100 text-blue-700',
        'Exam': 'bg-red-100 text-red-700',
        'Project': 'bg-purple-100 text-purple-700',
    };

    const statusColors = {
        'Pending': 'bg-slate-100 text-slate-700',
        'In Progress': 'bg-blue-100 text-blue-700',
        'Done': 'bg-green-100 text-green-700',
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
            <div
                className="bg-white rounded-xl shadow-xl w-full max-w-2xl p-6 relative max-h-[90vh] overflow-y-auto"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex justify-between items-start mb-6 border-b border-slate-100 pb-4">
                    <div>
                        <div className="flex gap-2 mb-2">
                            <span className={`text-xs font-semibold px-2 py-1 rounded ${typeColors[task.type]}`}>
                                {task.type}
                            </span>
                            <span className={`text-xs font-semibold px-2 py-1 rounded ${statusColors[task.status]}`}>
                                {task.status}
                            </span>
                            <span className={`text-xs font-semibold px-2 py-1 rounded ${task.priority === 3 ? 'bg-red-100 text-red-700' :
                                task.priority === 2 ? 'bg-orange-100 text-orange-700' :
                                    'bg-slate-100 text-slate-600'
                                }`}>
                                {task.priority === 3 ? 'High' : task.priority === 2 ? 'Medium' : 'Low'}
                            </span>
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800">{task.title}</h2>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={() => {
                                onClose();
                                onEdit(task);
                            }}
                            className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors flex items-center gap-1 text-sm font-medium"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                            Edit
                        </button>
                        <button
                            onClick={() => {
                                onClose();
                                onDelete(task);
                            }}
                            className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors flex items-center gap-1 text-sm font-medium"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            Delete
                        </button>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Left Column: Task Details */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-sm font-medium text-slate-500 mb-1">Description</h3>
                            <p className="text-slate-700 whitespace-pre-wrap text-sm leading-relaxed">
                                {task.description || "No description provided."}
                            </p>
                        </div>

                        <div className="flex gap-8">
                            <div>
                                <h3 className="text-sm font-medium text-slate-500 mb-1">Due Date</h3>
                                <div className="flex items-center text-slate-700 font-medium">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    {task.deadline}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Notes */}
                    <div className="bg-slate-50 rounded-xl p-4 h-full flex flex-col">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-slate-700 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM5 7a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h3a1 1 0 100-2H6z" clipRule="evenodd" />
                                </svg>
                                Notes
                            </h3>
                            {!isAddingNote && (
                                <button
                                    onClick={() => setIsAddingNote(true)}
                                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors"
                                >
                                    + Add Note
                                </button>
                            )}
                        </div>

                        <div className="flex-1 overflow-y-auto space-y-3 pr-1 max-h-[300px]">
                            {isAddingNote && (
                                <div className="bg-white p-3 rounded-lg shadow-sm border border-blue-200">
                                    <input
                                        type="text"
                                        placeholder="Note Title"
                                        className="w-full text-sm font-semibold mb-2 focus:outline-none"
                                        value={newNoteTitle}
                                        onChange={e => setNewNoteTitle(e.target.value)}
                                        autoFocus
                                    />
                                    <textarea
                                        placeholder="Details..."
                                        className="w-full text-xs text-slate-600 focus:outline-none resize-none mb-2"
                                        rows={2}
                                        value={newNoteDesc}
                                        onChange={e => setNewNoteDesc(e.target.value)}
                                    />
                                    <div className="flex justify-end gap-2">
                                        <button
                                            onClick={() => setIsAddingNote(false)}
                                            className="text-xs text-slate-500 hover:text-slate-700"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleAddNote}
                                            className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                                            disabled={!newNoteTitle.trim()}
                                        >
                                            Add
                                        </button>
                                    </div>
                                </div>
                            )}

                            {taskNotes.length === 0 && !isAddingNote ? (
                                <p className="text-center text-slate-400 text-sm py-8">No notes yet.</p>
                            ) : (
                                taskNotes.map(note => (
                                    <div
                                        key={note.id}
                                        className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 group relative hover:border-blue-300 transition-colors"
                                    >
                                        {/* Hover Actions */}
                                        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 rounded-md p-0.5 backdrop-blur-sm">
                                            <button
                                                onClick={() => handleStartEditNote(note)}
                                                className="p-1 hover:bg-blue-50 text-blue-600 rounded transition-colors"
                                                title="Edit Note"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                                </svg>
                                            </button>
                                            <button
                                                onClick={() => deleteNote(note.id)}
                                                className="p-1 hover:bg-red-50 text-red-600 rounded transition-colors"
                                                title="Delete Note"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                                </svg>
                                            </button>
                                        </div>

                                        {editingNoteId === note.id ? (
                                            <div>
                                                <input
                                                    type="text"
                                                    className="w-full text-sm font-semibold mb-1 focus:outline-none border-b border-blue-200"
                                                    value={editNoteTitle}
                                                    onChange={e => setEditNoteTitle(e.target.value)}
                                                    autoFocus
                                                />
                                                <textarea
                                                    className="w-full text-xs text-slate-600 focus:outline-none resize-none mb-2 border-b border-blue-200 bg-slate-50 p-1 rounded"
                                                    rows={2}
                                                    value={editNoteDesc}
                                                    onChange={e => setEditNoteDesc(e.target.value)}
                                                />
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() => setEditingNoteId(null)}
                                                        className="text-[10px] text-slate-500 hover:text-slate-700"
                                                    >
                                                        Cancel
                                                    </button>
                                                    <button
                                                        onClick={() => handleUpdateNote(note.id)}
                                                        className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded hover:bg-blue-700"
                                                    >
                                                        Save
                                                    </button>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <h4 className="font-semibold text-sm text-slate-800 pr-12">{note.title}</h4>
                                                <p className="text-xs text-slate-500 mt-1">{note.description}</p>
                                            </>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
