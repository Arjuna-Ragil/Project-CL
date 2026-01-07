export const authService = {
    login: async (data: any) => {
        // Placeholder for login logic
        console.log('Login service called', data);
        return Promise.resolve({ user: { name: 'User' }, token: 'jwt-token' });
    },
    register: async (data: any) => {
        // Placeholder for register logic
        console.log('Register service called', data);
        return Promise.resolve({ user: { name: 'User' }, token: 'jwt-token' });
    }
};
