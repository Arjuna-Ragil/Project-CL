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
    profile_url?: string;
}

export const profileService = {
    getUser: async () => {
        const response = await api.get<{ Success: UserProfile }>('/profile/user');
        return response.data.Success;
    },
    updateUser: async (data: Partial<UserProfile>) => {
        const response = await api.put<{ Success: UserProfile }>('/profile/user', data);
        return response.data.Success;
    },
    uploadAvatar: async (file: File) => {
        const formData = new FormData();
        formData.append('avatar', file);
        const response = await api.post<{ Success: string }>('/profile/upload/avatar', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data.Success;
    }
};
