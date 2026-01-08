import api from '../../../services/api';

export interface LoginResponse {
    token: string;
    message: string;
}

export interface RegisterResponse {
    user: {
        ID: number;
        Username: string;
        Email: string;
    };
}

export const authService = {
    login: async (data: any) => {
        const response = await api.post<LoginResponse>('/login', data);
        return response.data;
    },
    register: async (data: any) => {
        const response = await api.post<RegisterResponse>('/register', data);
        return response.data;
    },
    logout: async () => {
        const response = await api.post('/logout');
        return response.data;
    }
};
