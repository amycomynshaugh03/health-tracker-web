<template>
  <div>
    <h3>Activities list</h3>
    <p v-if="activities.length === 0">No activities yet...</p>
    <ul>
      <li v-for="activity in activities" :key="activity.id">
        {{ activity.id }}: {{ activity.description }} for {{ activity.duration }} minutes
      </li>
    </ul>
  </div>
</template>

<script>
import api from '../api'

export default {
  name: 'UserActivityOverview',
  data: () => ({
    activities: []
  }),
  created() {
    api.get(`/api/users/${this.$route.params.id}/activities`)
        .then(res => this.activities = res.data)
        .catch(() => alert('Error while fetching activities'))
  }
}
</script>