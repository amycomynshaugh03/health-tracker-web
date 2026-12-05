<template>
  <div v-if="noUserFound">
    <p>We're sorry, we were not able to retrieve this user.</p>
    <p>View <RouterLink to="/users">all users</RouterLink>.</p>
  </div>
  <div class="card bg-light mb-3" v-if="user">
    <div class="card-header">
      <div class="row">
        <div class="col-6">User Profile</div>
        <div class="col text-end">
          <button title="Update" class="btn btn-info btn-simple btn-link" @click="updateUser()">
            <i class="far fa-save" aria-hidden="true"></i>
          </button>
          <button title="Delete" class="btn btn-info btn-simple btn-link" @click="deleteUser()">
            <i class="fas fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>
    <div class="card-body">
      <form @submit.prevent>
        <div class="input-group mb-3">
          <span class="input-group-text">User ID</span>
          <input type="number" class="form-control" v-model="user.id" name="id" readonly placeholder="Id"/>
        </div>
        <div class="input-group mb-3">
          <span class="input-group-text">Name</span>
          <input type="text" class="form-control" v-model="user.name" name="name" placeholder="Name"/>
        </div>
        <div class="input-group mb-3">
          <span class="input-group-text">Email</span>
          <input type="email" class="form-control" v-model="user.email" name="email" placeholder="Email"/>
        </div>
      </form>
    </div>
    <div class="card-footer text-start">
      <p v-if="activities.length === 0">No activities yet...</p>
      <p v-if="activities.length > 0">Activities so far...</p>
      <ul>
        <li v-for="activity in activities" :key="activity.id">
          {{ activity.description }} for {{ activity.duration }} minutes
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import api from '../api'

export default {
  name: 'UserProfile',
  data: () => ({
    user: null,
    noUserFound: false,
    activities: []
  }),
  computed: {
    userId() {
      return this.$route.params.id
    }
  },
  created() {
    api.get(`/api/users/${this.userId}`)
        .then(res => this.user = res.data)
        .catch(() => this.noUserFound = true)
    api.get(`/api/users/${this.userId}/activities`)
        .then(res => this.activities = res.data)
        .catch(error => console.log(error))
  },
  methods: {
    updateUser() {
      api.patch(`/api/users/${this.userId}`, {
        name: this.user.name,
        email: this.user.email
      })
          .then(() => alert('User updated!'))
          .catch(() => alert('Error updating user'))
    },
    deleteUser() {
      if (confirm('Do you really want to delete?')) {
        api.delete(`/api/users/${this.userId}`)
            .then(() => {
              alert('User deleted')
              this.$router.push('/users')
            })
            .catch(() => alert('Error deleting user'))
      }
    }
  }
}
</script>