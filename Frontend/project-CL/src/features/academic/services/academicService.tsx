import api from "../../../services/api";

export interface Subject {
    id: number;
    code: string;
    name: string;
    color: string;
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
}

export const academicService = {
    getSubjects: async() => {
        const response = await api.get<Subject[]>('/subjects')
        console.log(response.data)
        return response.data
    },
    createSubject: async() => {
        const response = await api.post<Subject>('/subjects')
        return response.data
    },
    getTasks: async() => {
        const response = await api.get<Task[]>('/tasks')
        return response.data
    },
    createTask: async() => {
        const response = await api.post<Task>('/tasks')
        return response.data
    },
    updateTask: async() => {
        const response = await api.put<Task>('/tasks')
        return response.data
    },
    deleteTask: async() => {
        const response = await api.delete<Task>('/tasks')
        return response.data
    }    
}   
