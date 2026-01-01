import api from "../../../services/api";

export interface Subject {
    id: number;
    name: string;
    color: string;
    category: string;
    dosen: string;
    room: string;
    schedule: string;
    status: string;
    grade: string;
    sks: string;
    semester: string;
}

export interface Task {
    id: number;
    subject_id: number;
    subject: Subject;
    title: string;
    description: string;
    notes: string;
    status: string;
    priority: number;
    deadline: Date;
    type: 'Assignment' | 'Exam' | 'Project';
}

export interface Note {
    id: number;
    task_id: number;
    task: Task;
    title: string;
    description: string;
}

export const academicService = {
    getSubjects: async () => {
        const response = await api.get<Subject[]>('/subjects')
        return response.data
    },
    createSubject: async (data: Partial<Subject>) => {
        const response = await api.post<Subject>('/subjects', data)
        return response.data
    },
    updateSubject: async (id: number, data: Partial<Subject>) => {
        const response = await api.put<Subject>(`/subjects/${id}`, data)
        return response.data
    },
    deleteSubject: async (id: number) => {
        const response = await api.delete<Subject>(`/subjects/${id}`)
        return response.data
    },
    getTasks: async () => {
        const response = await api.get<Task[]>('/tasks')
        return response.data
    },
    createTask: async (data: Partial<Task>) => {
        const response = await api.post<Task>('/tasks', data)
        return response.data
    },
    updateTask: async (id: number, data: Partial<Task>) => {
        const response = await api.put<Task>(`/tasks/${id}`, data)
        return response.data
    },
    deleteTask: async (id: number) => {
        const response = await api.delete<Task>(`/tasks/${id}`)
        return response.data
    },
    getNotes: async () => {
        const response = await api.get<Note[]>('/notes')
        return response.data
    },
    createNote: async (data: Partial<Note>) => {
        const response = await api.post<Note>('/notes', data)
        return response.data
    },
    updateNote: async (id: number, data: Partial<Note>) => {
        const response = await api.put<Note>(`/notes/${id}`, data)
        return response.data
    },
    deleteNote: async (id: number) => {
        const response = await api.delete<Note>(`/notes/${id}`)
        return response.data
    }
}   
