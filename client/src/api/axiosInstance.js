import axios from "axios";

const api = axios.create({

    baseURL: import.meta.env.VITE_API_URL,

    timeout: 10000,

    headers: {
        "Content-Type": "application/json"
    }

});

// Public authentication endpoints
const isPublicAuthRequest = (config) => {

    return ["/auth/login", "/auth/register"]
        .includes(config?.url);

};

// Request Interceptor
api.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem("crm_token");

        if (token && !isPublicAuthRequest(config)) {

            config.headers.Authorization = `Bearer ${token}`;

        }

        return config;

    },

    (error) => {

        return Promise.reject(error);

    }

);

// Response Interceptor
api.interceptors.response.use(

    (response) => {

        return response;

    },

    (error) => {

        const status = error.response?.status;

        const requestToken =
            error.config?.headers?.Authorization;

        const storedToken =
            localStorage.getItem("crm_token");

        if (
            status === 401 &&
            !isPublicAuthRequest(error.config) &&
            storedToken &&
            requestToken === `Bearer ${storedToken}`
        ) {

            localStorage.removeItem("crm_token");

            window.dispatchEvent(
                new Event("crm:unauthorized")
            );

        }

        return Promise.reject(error);

    }

);

export default api;