import { reactive } from 'vue'
import api from './api'

export const streak = reactive({
    current: 0,
    best: 0,
    activeToday: false,

    async refresh() {
        try {
            const res = await api.get('/api/streaks')
            this.current = res.data.current
            this.best = res.data.best
            this.activeToday = res.data.activeToday
        } catch {
            this.reset()
        }
    },

    reset() {
        this.current = 0
        this.best = 0
        this.activeToday = false
    }
})