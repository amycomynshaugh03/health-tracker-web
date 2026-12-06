import { reactive } from 'vue'
import api, { TOKEN_KEY } from './api'

export const auth = reactive({
    token: localStorage.getItem(TOKEN_KEY),
    user: null,

    get isLoggedIn() {
        return !!this.token
    },

    async login(email, password) {
        const res = await api.post('/api/auth/login', { email, password })
        this.setSession(res.data)
    },

    async register(name, email, password) {
        const res = await api.post('/api/auth/register', { name, email, password })
        this.setSession(res.data)
    },

    async loadUser() {
        if (!this.token || this.user) return
        const res = await api.get('/api/auth/me')
        this.user = res.data
    },

    logout() {
        api.post('/api/auth/logout').catch(() => {})
        this.clear()
    },

    setSession(data) {
        this.token = data.token
        this.user = data.user
        localStorage.setItem(TOKEN_KEY, data.token)
    },

    clear() {
        this.token = null
        this.user = null
        localStorage.removeItem(TOKEN_KEY)
    }
})