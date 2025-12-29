interface DeleteSubjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    subjectName: string;
}

export default function DeleteSubjectModal({ isOpen, onClose, onConfirm, subjectName }: DeleteSubjectModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6">
                <h2 className="text-xl font-bold text-slate-800 mb-2">Delete Subject</h2>
                <p className="text-slate-600 mb-6">
                    Are you sure you want to delete <span className="font-semibold text-slate-800">{subjectName}</span>?
                    This action cannot be undone and will delete all associated tasks.
                </p>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
