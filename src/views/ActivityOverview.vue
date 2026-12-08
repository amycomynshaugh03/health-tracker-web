<template>
  <div class="d-flex justify-content-between align-items-center">
    <h2>My activities</h2>
    <button class="btn btn-primary" @click="showForm = !showForm">
      <i class="fa fa-plus me-1"></i>{{ showForm ? 'Cancel' : 'Add activity' }}
    </button>
  </div>

  <div v-if="showForm" class="card mt-3">
    <div class="card-body">
      <form @submit.prevent="addActivity" class="row g-2">
        <div class="col-md-4">
          <input class="form-control" v-model="form.description" placeholder="Description" required/>
        </div>
        <div class="col-md-2">
          <input class="form-control" v-model.number="form.duration" type="number" min="1" step="0.1" placeholder="Minutes" required/>
        </div>
        <div class="col-md-2">
          <input class="form-control" v-model.number="form.calories" type="number" min="0" placeholder="Calories" required/>
        </div>
        <div class="col-md-3">
          <input class="form-control" v-model="form.started" type="datetime-local" required/>
        </div>
        <div class="col-md-1">
          <button class="btn btn-success w-100" type="submit">Save</button>
        </div>
      </form>
      <div v-if="error" class="alert alert-danger mt-2 mb-0">{{ error }}</div>
    </div>
  </div>

  <div v-if="activities.length === 0" class="alert alert-info mt-3">
    No activities yet. Add your first one!
  </div>

  <table v-else class="table table-striped table-hover mt-3">
    <thead>
    <tr>
      <th>Description</th>
      <th>Duration (mins)</th>
      <th>Calories</th>
      <th>Started</th>
      <th></th>
    </tr>
    </thead>
    <tbody>
    <tr v-for="(activity, index) in activities" :key="activity.id">
      <td><RouterLink :to="`/activities/${activity.id}`">{{ activity.description }}</RouterLink></td>
      <td>{{ activity.duration }}</td>
      <td>{{ activity.calories }}</td>
      <td>{{ new Date(activity.started).toLocaleString() }}</td>
      <td class="text-end">
        <button title="Delete" class="btn btn-link text-danger p-0" @click="deleteActivity(activity, index)">
          <i class="fas fa-trash" aria-hidden="true"></i>
        </button>
      </td>
    </tr>
    </tbody>
  </table>
</template>

<script>
import api from '../api'
import { streak } from '../streak'

const emptyForm = () => ({ description: '', duration: null, calories: null, started: '' })

export default {
  name: 'ActivityOverview',
  data: () => ({
    activities: [],
    showForm: false,
    form: emptyForm(),
    error: ''
  }),
  created() {
    api.get('/api/activities')
        .then(res => this.activities = res.data)
        .catch(() => alert('Error while fetching your activities'))
  },
  methods: {
    addActivity() {
      this.error = ''
      api.post('/api/activities', {
        id: 0,
        description: this.form.description,
        duration: this.form.duration,
        calories: this.form.calories,
        started: new Date(this.form.started).toISOString(),
        userId: 0
      })
          .then(res => {
            this.activities.push(res.data)
            this.form = emptyForm()
            this.showForm = false
            streak.refresh()
          })
          .catch(err => this.error = err.response?.data?.error || 'Could not save the activity')
    },
    deleteActivity(activity, index) {
      if (confirm(`Delete "${activity.description}"?`)) {
        api.delete(`/api/activities/${activity.id}`)
            .then(() => {
              this.activities.splice(index, 1)
              streak.refresh()
            })
            .catch(() => alert('Could not delete the activity'))
      }
    }
  }
}
</script>