import api from '../../../services/api';

export interface UserProfile {
    id: number;
    username: string;
    email: string;
    first_name: string;
    last_name: string;
    phone_number: string;
    country: string;
    tele_username: string;
}

export const profileService = {
    getUser: async () => {
        const response = await api.get<{ Success: UserProfile }>('/profile/user');
        return response.data.Success;
    },
    updateUser: async (data: Partial<UserProfile>) => {
        const response = await api.post<{ Success: UserProfile }>('/profile/user', data);
        return response.data.Success;
    }
};
