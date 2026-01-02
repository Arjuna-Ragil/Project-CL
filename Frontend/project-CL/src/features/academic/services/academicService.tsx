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
        const response = await api.get<Subject[]>('/academic/subjects')
        return response.data
    },
    createSubject: async (data: Partial<Subject>) => {
        const response = await api.post<Subject>('/academic/subjects', data)
        return response.data
    },
    updateSubject: async (id: number, data: Partial<Subject>) => {
        const response = await api.put<Subject>(`/academic/subjects/${id}`, data)
        return response.data
    },
    deleteSubject: async (id: number) => {
        const response = await api.delete<Subject>(`/academic/subjects/${id}`)
        return response.data
    },
    getTasks: async () => {
        const response = await api.get<Task[]>('/academic/tasks')
        return response.data
    },
    createTask: async (data: Partial<Task>) => {
        const response = await api.post<Task>('/academic/tasks', data)
        return response.data
    },
    updateTask: async (id: number, data: Partial<Task>) => {
        const response = await api.put<Task>(`/academic/tasks/${id}`, data)
        return response.data
    },
    deleteTask: async (id: number) => {
        const response = await api.delete<Task>(`/academic/tasks/${id}`)
        return response.data
    },
    getNotes: async () => {
        const response = await api.get<Note[]>('/academic/notes')
        return response.data
    },
    createNote: async (data: Partial<Note>) => {
        const response = await api.post<Note>('/academic/notes', data)
        return response.data
    },
    updateNote: async (id: number, data: Partial<Note>) => {
        const response = await api.put<Note>(`/academic/notes/${id}`, data)
        return response.data
    },
    deleteNote: async (id: number) => {
        const response = await api.delete<Note>(`/academic/notes/${id}`)
        return response.data
    }
}   
