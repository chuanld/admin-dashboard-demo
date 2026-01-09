import axios from "axios";
import { useAuth } from "../features/auth/useAuth";
const api = axios.create({
    baseURL: "https://api.example.com",
    timeout: 5000,
});

let retryCount = 0;
const MAX_RETRIES = 3;

api.interceptors.request.use((config => {
    const {token} = useAuth();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    config.cancelToken = new axios.CancelToken((cancel) => {

    })
    return config;
})

);

api.interceptors.response.use((response)=> response, async (error) => {
    if (axios.isCancel(error)) {
        console.log("Request canceled", error.message);
        return Promise.reject(error);
    }

    if (error.response?.status === 401) {
        useAuth().logout();
        return Promise.reject(error);
    }

    if (error.response?.status === 500 && retryCount < MAX_RETRIES) {
        retryCount++;
        await new Promise(res => setTimeout(res, 1000*retryCount));
        return api(error.config);
    }

    retryCount = 0;
    return Promise.reject(error);
});

export default api;