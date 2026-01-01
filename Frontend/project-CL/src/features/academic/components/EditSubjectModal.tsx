import { useState, useEffect } from 'react';

interface EditSubjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (name: string, color: string, category: string, dosen: string, room: string, schedule: string, status: string, grade: string, sks: string, semester: string) => void;
    initialName: string;
    initialColor: string;
    initialCategory: string;
    initialDosen: string;
    initialRoom: string;
    initialSchedule: string;
    initialStatus: string;
    initialGrade: string;
    initialSks: string;
    initialSemester: string;
}

const COLORS = [
    '#FF0000', // Red
    '#FFFF00', // Yellow
    '#00FF00', // Green
    '#0000FF', // Blue
    '#800080', // Purple
    '#008080', // Teal
];

const STATUS_OPTIONS = ['Current', 'Done'];

export default function EditSubjectModal({ isOpen, onClose, onSave, initialName, initialColor, initialCategory, initialDosen, initialRoom, initialSchedule, initialStatus, initialGrade, initialSks, initialSemester }: EditSubjectModalProps) {
    const [name, setName] = useState(initialName);
    const [color, setColor] = useState(initialColor);
    const [category, setCategory] = useState(initialCategory);
    const [dosen, setDosen] = useState(initialDosen);
    const [room, setRoom] = useState(initialRoom);
    const [schedule, setSchedule] = useState(initialSchedule);
    const [status, setStatus] = useState(initialStatus || 'Current');
    const [grade, setGrade] = useState(initialGrade || '');
    const [sks, setSks] = useState(initialSks || '');
    const [semester, setSemester] = useState(initialSemester || '');

    useEffect(() => {
        setName(initialName);
        setColor(initialColor);
        setCategory(initialCategory);
        setDosen(initialDosen);
        setRoom(initialRoom);
        setSchedule(initialSchedule);
        setStatus(initialStatus || 'Current');
        setGrade(initialGrade || '');
        setSks(initialSks || '');
        setSemester(initialSemester || '');
    }, [initialName, initialColor, initialCategory, initialDosen, initialRoom, initialSchedule, initialStatus, initialGrade, initialSks, initialSemester, isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
                <h2 className="text-xl font-bold text-slate-800 mb-4">Edit Subject</h2>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Subject Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter subject name"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                            <input
                                type="text"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g. Core, Elective, Lab"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                            <select
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                {STATUS_OPTIONS.map(opt => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Lecturer (Dosen)</label>
                        <input
                            type="text"
                            value={dosen}
                            onChange={(e) => setDosen(e.target.value)}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Lecturer Name"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Room</label>
                            <input
                                type="text"
                                value={room}
                                onChange={(e) => setRoom(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Room Number"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Schedule</label>
                            <input
                                type="text"
                                value={schedule}
                                onChange={(e) => setSchedule(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g. Mon 10:00"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">SKS</label>
                            <input
                                type="number"
                                value={sks}
                                onChange={(e) => setSks(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g. 3"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Semester</label>
                            <input
                                type="number"
                                value={semester}
                                onChange={(e) => setSemester(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g. 1"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Grade</label>
                            <input
                                type="text"
                                value={grade}
                                onChange={(e) => setGrade(e.target.value)}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="e.g. A"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Subject Color</label>
                        <div className="flex flex-wrap gap-2">
                            {COLORS.map((c) => (
                                <button
                                    key={c}
                                    onClick={() => setColor(c)}
                                    className={`w-8 h-8 rounded-full border-2 transition-all ${color === c ? 'border-slate-800 scale-110' : 'border-transparent hover:scale-105'
                                        }`}
                                    style={{ backgroundColor: c }}
                                    aria-label={`Select color ${c}`}
                                />
                            ))}
                            {/* Custom Color Input fallback */}
                            <input
                                type="color"
                                value={color}
                                onChange={(e) => setColor(e.target.value)}
                                className="w-8 h-8 p-0 border-0 rounded-full overflow-hidden cursor-pointer"
                            />
                        </div>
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
                        onClick={() => onSave(name, color, category, dosen, room, schedule, status, grade, sks, semester)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
