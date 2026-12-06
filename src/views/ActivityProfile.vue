<template>
  <div v-if="notFound">
    <p>Sorry, we could not find this activity.</p>
    <p>Back to <RouterLink to="/activities">my activities</RouterLink>.</p>
  </div>
  <div class="card bg-light mb-3" v-if="activity">
    <div class="card-header d-flex justify-content-between align-items-center">
      <span>Activity details</span>
      <div>
        <button title="Save" class="btn btn-link" @click="updateActivity()">
          <i class="far fa-save" aria-hidden="true"></i>
        </button>
        <button title="Delete" class="btn btn-link text-danger" @click="deleteActivity()">
          <i class="fas fa-trash" aria-hidden="true"></i>
        </button>
      </div>
    </div>
    <div class="card-body">
      <form @submit.prevent>
        <label class="col-form-label">Description:</label>
        <input class="form-control" v-model="activity.description" type="text"/><br>
        <label class="col-form-label">Duration (mins):</label>
        <input class="form-control" v-model.number="activity.duration" type="number" step="0.1"/><br>
        <label class="col-form-label">Calories:</label>
        <input class="form-control" v-model.number="activity.calories" type="number"/><br>
        <label class="col-form-label">Started:</label>
        <input class="form-control" :value="new Date(activity.started).toLocaleString()" type="text" readonly/><br>
      </form>
    </div>
  </div>
</template>

<script>
import api from '../api'

export default {
  name: 'ActivityProfile',
  data: () => ({
    activity: null,
    notFound: false
  }),
  created() {
    api.get(`/api/activities/${this.$route.params.id}`)
        .then(res => this.activity = res.data)
        .catch(() => this.notFound = true)
  },
  methods: {
    updateActivity() {
      api.patch(`/api/activities/${this.activity.id}`, this.activity)
          .then(() => alert('Activity updated!'))
          .catch(() => alert('Could not update the activity'))
    },
    deleteActivity() {
      if (confirm('Delete this activity?')) {
        api.delete(`/api/activities/${this.activity.id}`)
            .then(() => this.$router.push('/activities'))
            .catch(() => alert('Could not delete the activity'))
      }
    }
  }
}
</script>