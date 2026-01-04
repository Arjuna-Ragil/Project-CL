import api from "../../../services/api";

export interface Category {
    id: number;
    user_id: number;
    name: string;
    type: string;
    bucket: string;
}

export interface Transaction {
    id: number;
    user_id: number;
    category_id: number;
    category: Category;
    date: string; // Go time.Time usually serializes to string ISO format
    amount: number;
    description: string;
    source?: string; // 'income', 'saving', 'invest'
}

export interface Goal {
    id: number;
    user_id: number;
    name: string;
    target_amount: number;
    saved_amount: number;
    target_daily: number; // New field
    status: string;
    description: string;
    deadline: string; // ISO Date string
}

export const financialService = {
    // --- Categories ---
    getCategories: async () => {
        // Backend returns: { "fetch success": [...] } based on handler.go
        const response = await api.get<{ "fetch success": Category[] }>('/finance/category');
        return response.data["fetch success"];
    },
    createCategory: async (data: Partial<Category>) => {
        // Backend returns: { "create": ... }
        const response = await api.post<{ create: Category }>('/finance/category', data);
        return response.data.create;
    },
    updateCategory: async (id: number, data: Partial<Category>) => {
        // Backend returns: { "update": ... }
        const response = await api.put<{ update: Category }>(`/finance/category/${id}`, data);
        return response.data.update;
    },
    deleteCategory: async (id: number) => {
        // Backend returns: { "delete": ... }
        const response = await api.delete<{ delete: Category }>(`/finance/category/${id}`);
        return response.data.delete;
    },

    // --- Transactions ---
    getTransactions: async () => {
        // Backend returns: { "fetch success": [...] }
        const response = await api.get<{ "fetch success": Transaction[] }>('/finance/transaction');
        return response.data["fetch success"];
    },
    createTransaction: async (data: Partial<Transaction>) => {
        // Backend returns: { "create": ... }
        const response = await api.post<{ create: Transaction }>('/finance/transaction', data);
        return response.data.create;
    },
    updateTransaction: async (id: number, data: Partial<Transaction>) => {
        // Backend returns: { "update": ... }
        const response = await api.put<{ update: Transaction }>(`/finance/transaction/${id}`, data);
        return response.data.update;
    },
    deleteTransaction: async (id: number) => {
        // Backend returns: { "delete": ... }
        const response = await api.delete<{ delete: Transaction }>(`/finance/transaction/${id}`);
        return response.data.delete;
    },

    // --- Goals ---
    getGoals: async () => {
        // Backend returns: { "goals": [...] } NOTE: Different key than others
        const response = await api.get<{ goals: Goal[] }>('/finance/goal');
        return response.data.goals;
    },
    createGoal: async (data: Partial<Goal>) => {
        // Backend returns: { "create": ... }
        const response = await api.post<{ create: Goal }>('/finance/goal', data);
        return response.data.create;
    },
    updateGoal: async (id: number, data: Partial<Goal>) => {
        // Backend returns: { "update": ... }
        const response = await api.put<{ update: Goal }>(`/finance/goal/${id}`, data);
        return response.data.update;
    },
    deleteGoal: async (id: number) => {
        // Backend returns: { "delete": ... }
        const response = await api.delete<{ delete: Goal }>(`/finance/goal/${id}`);
        return response.data.delete;
    }
};
