import React from 'react';

interface DeleteCategoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    categoryName: string;
}

export default function DeleteCategoryModal({ isOpen, onClose, onConfirm, categoryName }: DeleteCategoryModalProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden transform transition-all p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Delete Category</h3>
                <p className="text-gray-600 mb-6">
                    Are you sure you want to delete <span className="font-bold text-gray-900">"{categoryName}"</span>? This action cannot be undone.
                </p>

                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-xl font-semibold transition-colors border border-gray-200"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 rounded-xl font-bold transition-colors border border-red-100"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}
