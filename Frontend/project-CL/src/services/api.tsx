import axios from "axios";

const api = axios.create({
    baseURL: "http://100.111.195.90:8080/api",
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