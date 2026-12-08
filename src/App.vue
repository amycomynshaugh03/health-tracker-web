<template>
  <div class="app-layout">
    <div class="container">
      <nav class="navbar navbar-expand-lg navbar-light px-3">
        <RouterLink class="navbar-brand" to="/">HealthTracker</RouterLink>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto" v-if="auth.isLoggedIn">
            <li class="nav-item">
              <RouterLink class="nav-link" to="/activities">My activities</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/goals">My goals</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/badges">Badges</RouterLink>
            </li>
          </ul>
          <ul class="navbar-nav ms-auto">
            <template v-if="auth.isLoggedIn">
              <li class="nav-item">
                <RouterLink class="nav-link streak-counter" :class="{ 'not-today': !streak.activeToday }" to="/badges"
                            :title="streak.activeToday ? 'You have been active today' : 'Log an activity today to keep your streak'">
                  🔥 {{ streak.current }}
                </RouterLink>
              </li>
              <li class="nav-item">
                <RouterLink class="nav-link" to="/profile">
                  <i class="fas fa-user me-1"></i>{{ auth.user ? auth.user.name : 'My profile' }}
                </RouterLink>
              </li>
              <li class="nav-item">
                <button class="btn btn-link nav-link" @click="logout">Log out</button>
              </li>
            </template>
            <template v-else>
              <li class="nav-item">
                <RouterLink class="nav-link" to="/login">Log in</RouterLink>
              </li>
              <li class="nav-item">
                <RouterLink class="nav-link" to="/register">Register</RouterLink>
              </li>
            </template>
          </ul>
        </div>
      </nav>
      <div class="content mt-3">
        <div class="container-fluid">
          <RouterView :key="$route.fullPath" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { auth } from './auth'
import { streak } from './streak'

export default {
  name: 'App',
  data: () => ({
    auth,
    streak
  }),
  created() {
    this.$router.afterEach(() => {
      if (auth.isLoggedIn) {
        streak.refresh()
      }
    })
  },
  methods: {
    logout() {
      this.auth.logout()
      this.streak.reset()
      this.$router.push('/login')
    }
  }
}
</script>

<style>
.navbar {
  background-color: #e3f2fd;
}

.streak-counter {
  font-weight: 600;
}

.streak-counter.not-today {
  opacity: 0.6;
}
</style>