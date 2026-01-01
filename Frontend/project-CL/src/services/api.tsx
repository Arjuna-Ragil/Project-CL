import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    withCredentials: true,
    timeout: 5000,
    headers: {
        "Content-Type": "application/json",
    },
})

api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error("Api failed: ", error);
        return Promise.reject(error)
    }
)

export default api;