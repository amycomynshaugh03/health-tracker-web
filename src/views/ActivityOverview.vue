<template>
  <h2>All Activities</h2>

  <div v-if="activities.length === 0" class="alert alert-info mt-3">
    No activities found.
  </div>

  <table v-else class="table table-striped table-hover mt-3">
    <thead>
    <tr>
      <th>ID</th>
      <th>Description</th>
      <th>Duration (mins)</th>
      <th>Calories</th>
      <th>Started</th>
      <th>User</th>
    </tr>
    </thead>
    <tbody>
    <tr v-for="activity in activities" :key="activity.id">
      <td>{{ activity.id }}</td>
      <td><RouterLink :to="`/activities/${activity.id}`">{{ activity.description }}</RouterLink></td>
      <td>{{ activity.duration }}</td>
      <td>{{ activity.calories }}</td>
      <td>{{ new Date(activity.started).toLocaleString() }}</td>
      <td><RouterLink :to="`/users/${activity.userId}`">User {{ activity.userId }}</RouterLink></td>
    </tr>
    </tbody>
  </table>
</template>

<script>
import api from '../api'

export default {
  name: 'ActivityOverview',
  data: () => ({
    activities: []
  }),
  created() {
    api.get('/api/activities')
        .then(res => this.activities = res.data)
        .catch(() => alert('Error while fetching activities'))
  }
}
</script>