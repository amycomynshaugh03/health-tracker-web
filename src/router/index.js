import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../auth'
import HomePage from '../views/HomePage.vue'
import UserOverview from '../views/UserOverview.vue'
import UserProfile from '../views/UserProfile.vue'
import UserActivityOverview from '../views/UserActivityOverview.vue'
import ActivityOverview from '../views/ActivityOverview.vue'
import ActivityProfile from '../views/ActivityProfile.vue'
import UserSearch from '../views/UserSearch.vue'
import LoginPage from '../views/LoginPage.vue'
import RegisterPage from '../views/RegisterPage.vue'
import MyProfile from '../views/MyProfile.vue'

const routes = [
    { path: '/login', component: LoginPage, meta: { public: true } },
    { path: '/register', component: RegisterPage, meta: { public: true } },
    { path: '/', component: HomePage },
    { path: '/profile', component: MyProfile },
    { path: '/users', component: UserOverview },
    { path: '/users/:id', component: UserProfile },
    { path: '/users/:id/activities', component: UserActivityOverview },
    { path: '/activities', component: ActivityOverview },
    { path: '/activities/:id', component: ActivityProfile },
    { path: '/search', component: UserSearch }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach(async to => {
    if (to.meta.public) {
        return auth.isLoggedIn ? '/' : true
    }
    if (!auth.isLoggedIn) {
        return { path: '/login', query: { redirect: to.fullPath } }
    }
    try {
        await auth.loadUser()
    } catch {
        auth.clear()
        return '/login'
    }
    return true
})

export default router