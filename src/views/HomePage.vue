<template>
  <h2 class="mb-4">Hi {{ firstName }} </h2>

  <div class="row g-3">
    <div class="col-6 col-lg-3">
      <div class="card h-100">
        <div class="card-body">
          <p class="text-muted small mb-1">Activities</p>
          <h3 class="mb-0">{{ activities.length }}</h3>
        </div>
      </div>
    </div>
    <div class="col-6 col-lg-3">
      <div class="card h-100">
        <div class="card-body">
          <p class="text-muted small mb-1">Time active</p>
          <h3 class="mb-0">{{ totalMinutes }} <small class="fs-6 text-muted">mins</small></h3>
        </div>
      </div>
    </div>
    <div class="col-6 col-lg-3">
      <div class="card h-100">
        <div class="card-body">
          <p class="text-muted small mb-1">Calories burned</p>
          <h3 class="mb-0">{{ totalCalories }} <small class="fs-6 text-muted">kcal</small></h3>
        </div>
      </div>
    </div>
    <div class="col-6 col-lg-3">
      <RouterLink to="/badges" class="card h-100 text-decoration-none">
        <div class="card-body">
          <p class="text-muted small mb-1">Current streak</p>
          <h3 class="mb-0">🔥 {{ streak.current }} <small class="fs-6 text-muted">{{ streak.current === 1 ? 'day' : 'days' }}</small></h3>
        </div>
      </RouterLink>
    </div>
  </div>

  <div class="row g-3 mt-1">
    <div class="col-lg-6">
      <ActivityChart />
    </div>
    <div class="col-lg-6">
      <GoalChart />
    </div>
  </div>

  <div class="mt-4 d-flex flex-wrap gap-2">
    <RouterLink to="/activities" class="btn btn-primary">My activities</RouterLink>
    <RouterLink to="/goals" class="btn btn-outline-primary">My goals</RouterLink>
    <RouterLink to="/badges" class="btn btn-outline-primary">My badges</RouterLink>
  </div>
</template>

<script>
import api from '../api'
import { auth } from '../auth'
import { streak } from '../streak'
import ActivityChart from '../components/ActivityChart.vue'
import GoalChart from '../components/GoalChart.vue'

export default {
  name: 'HomePage',
  components: { ActivityChart, GoalChart },
  data: () => ({
    activities: [],
    streak
  }),
  computed: {
    firstName() {
      return auth.user ? auth.user.name.split(' ')[0] : ''
    },
    totalMinutes() {
      return Math.round(this.activities.reduce((sum, a) => sum + a.duration, 0))
    },
    totalCalories() {
      return this.activities.reduce((sum, a) => sum + a.calories, 0)
    }
  },
  created() {
    api.get('/api/activities')
        .then(res => this.activities = res.data)
        .catch(() => alert('Error while fetching your activities'))
  }
}
</script>