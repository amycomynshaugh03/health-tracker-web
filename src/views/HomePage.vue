<template>
  <h2 class="mb-4">Hi {{ firstName }} </h2>
  <div class="row g-3">
    <div class="col-md-4">
      <div class="card h-100">
        <h5 class="card-header">Activities</h5>
        <div class="card-body">
          <h3 class="card-title">{{ activities.length }}</h3>
          <p class="card-text text-muted">logged so far</p>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card h-100">
        <h5 class="card-header">Time active</h5>
        <div class="card-body">
          <h3 class="card-title">{{ totalMinutes }} mins</h3>
          <p class="card-text text-muted">across all activities</p>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card h-100">
        <h5 class="card-header">Calories burned</h5>
        <div class="card-body">
          <h3 class="card-title">{{ totalCalories }}</h3>
          <p class="card-text text-muted">in total</p>
        </div>
      </div>
    </div>
  </div>
  <RouterLink to="/activities" class="btn btn-primary mt-4">View my activities</RouterLink>
</template>

<script>
import api from '../api'
import { auth } from '../auth'

export default {
  name: 'HomePage',
  data: () => ({
    activities: []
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