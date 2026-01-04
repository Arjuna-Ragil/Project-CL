import React from 'react';

interface DeleteGoalModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

const DeleteGoalModal: React.FC<DeleteGoalModalProps> = ({ isOpen, onClose, onConfirm }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl p-6 transform transition-all scale-100">
                <div className="mb-4">
                    <h3 className="text-lg font-bold text-slate-800">Delete Goal?</h3>
                    <p className="text-slate-500 text-sm mt-1">
                        Are you sure you want to delete this goal? This action cannot be undone.
                    </p>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 py-2.5 rounded-xl bg-rose-500 text-white font-semibold hover:bg-rose-600 shadow-md hover:shadow-lg transition-all"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteGoalModal;
