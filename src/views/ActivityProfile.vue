<template>
  <div v-if="noActivityFound">
    <p>Sorry, we could not find this activity.</p>
    <p>View <RouterLink to="/activities">all activities</RouterLink>.</p>
  </div>
  <div class="card bg-light mb-3" v-if="activity">
    <div class="card-header">Activity Details</div>
    <div class="card-body">
      <form @submit.prevent>
        <label class="col-form-label">Activity ID:</label>
        <input class="form-control" v-model="activity.id" type="number" readonly/><br>
        <label class="col-form-label">Description:</label>
        <input class="form-control" v-model="activity.description" type="text" readonly/><br>
        <label class="col-form-label">Duration (mins):</label>
        <input class="form-control" v-model="activity.duration" type="number" readonly/><br>
        <label class="col-form-label">Calories:</label>
        <input class="form-control" v-model="activity.calories" type="number" readonly/><br>
        <label class="col-form-label">Started:</label>
        <input class="form-control" :value="new Date(activity.started).toLocaleString()" type="text" readonly/><br>
      </form>
    </div>
    <div class="card-footer">
      <span v-if="user">
        Done by <RouterLink :to="`/users/${user.id}`">{{ user.name }}</RouterLink>
      </span>
      <span v-else>
        Done by user {{ activity.userId }}
      </span>
    </div>
  </div>
</template>

<script>
import api from '../api'

export default {
  name: 'ActivityProfile',
  data: () => ({
    activity: null,
    user: null,
    noActivityFound: false
  }),
  created() {
    api.get(`/api/activities/${this.$route.params.id}`)
        .then(res => {
          this.activity = res.data
          return api.get(`/api/users/${this.activity.userId}`)
        })
        .then(res => this.user = res.data)
        .catch(() => {
          if (!this.activity) {
            this.noActivityFound = true
          }
        })
  }
}
</script>