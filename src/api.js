import axios from 'axios'

export const TOKEN_KEY = 'healthTrackerToken'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

api.interceptors.request.use(config => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

api.interceptors.response.use(
    response => response,
    error => {
        const url = error.config?.url || ''
        const isLoginOrRegister = url.startsWith('/api/auth/login') || url.startsWith('/api/auth/register')
        if (error.response?.status === 401 && !isLoginOrRegister) {
            localStorage.removeItem(TOKEN_KEY)
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

export default api