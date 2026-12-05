import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import UserOverview from '../views/UserOverview.vue'
import UserProfile from '../views/UserProfile.vue'
import UserActivityOverview from '../views/UserActivityOverview.vue'
import ActivityOverview from '../views/ActivityOverview.vue'
import ActivityProfile from '../views/ActivityProfile.vue'
import UserSearch from '../views/UserSearch.vue'

const routes = [
    { path: '/', component: HomePage },
    { path: '/users', component: UserOverview },
    { path: '/users/:id', component: UserProfile },
    { path: '/users/:id/activities', component: UserActivityOverview },
    { path: '/activities', component: ActivityOverview },
    { path: '/activities/:id', component: ActivityProfile },
    { path: '/search', component: UserSearch }
]

export default createRouter({
    history: createWebHistory(),
    routes
})