import type { Subject } from "../../services/academicService";
import { User, MapPin, Clock, Trash2 } from 'lucide-react';

interface SubjectsGridProps {
    subjects: Subject[];
    onEditSubject: (subject: Subject) => void;
    onDeleteSubject: (subject: Subject) => void;
}

export default function SubjectsGrid({ subjects, onEditSubject, onDeleteSubject }: SubjectsGridProps) {
    const currentSubjects = subjects.filter(s => s.status !== 'Done');
    const pastSubjects = subjects.filter(s => s.status === 'Done');

    const SubjectCard = ({ subject }: { subject: Subject }) => (
        <div
            onClick={() => onEditSubject(subject)}
            className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all cursor-pointer group relative"
        >
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSubject(subject);
                }}
                className="absolute bottom-4 right-4 p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                title="Delete Subject"
            >
                <Trash2 size={18} />
            </button>

            <div className="flex items-center justify-between mb-4">
                <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-sm"
                    style={{ backgroundColor: subject.color }}
                >
                    {subject.name.substring(0, 2).toUpperCase()}
                </div>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold">
                    {subject.category}
                </span>
            </div>

            <h3 className="text-lg font-bold text-slate-800 mb-4 group-hover:text-blue-600 transition-colors pr-8">
                {subject.name}
            </h3>

            <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-center gap-3">
                    <span className={`px-2 py-0.5 rounded textxs font-bold ${subject.status === 'Done' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                        {subject.status || 'Current'}
                    </span>
                    <span className="text-slate-400 text-xs">•</span>
                    <span className="text-xs font-medium text-slate-500">{subject.sks} SKS</span>
                    {subject.grade && (
                        <>
                            <span className="text-slate-400 text-xs">•</span>
                            <span className="text-xs font-bold text-slate-700">Grade: {subject.grade}</span>
                        </>
                    )}
                </div>
                <div className="flex items-center gap-3">
                    <User size={16} className="text-slate-400" />
                    <span>{subject.dosen || 'No Lecturer'}</span>
                </div>
                <div className="flex items-center gap-3">
                    <MapPin size={16} className="text-slate-400" />
                    <span>{subject.room || 'No Room'}</span>
                </div>
                <div className="flex items-center gap-3">
                    <Clock size={16} className="text-slate-400" />
                    <span>{subject.schedule || 'No Schedule'}</span>
                </div>
            </div>
        </div>
    );

    return (
        <div className="p-6 overflow-y-auto h-full space-y-8">
            {/* Current Subjects Section */}
            <div>
                <h2 className="text-lg font-bold text-slate-800 mb-4 px-1">Current Subjects</h2>
                {currentSubjects.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {currentSubjects.map(subject => (
                            <SubjectCard key={subject.id} subject={subject} />
                        ))}
                    </div>
                ) : (
                    <div className="text-slate-500 italic px-1">No current subjects found.</div>
                )}
            </div>

            {/* Past Subjects Section */}
            {pastSubjects.length > 0 && (
                <div>
                    <h2 className="text-lg font-bold text-slate-800 mb-4 px-1 pb-2 border-b border-slate-200">Past Subjects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {pastSubjects.map(subject => (
                            <SubjectCard key={subject.id} subject={subject} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
