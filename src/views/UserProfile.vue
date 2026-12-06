<template>
  <div v-if="notAllowed">
    <p>You can only view your own profile.</p>
    <p>Go to <RouterLink to="/profile">my profile</RouterLink>.</p>
  </div>
  <div class="card bg-light mb-3" v-if="user">
    <div class="card-header">Edit my details</div>
    <div class="card-body">
      <form @submit.prevent="updateUser">
        <div class="input-group mb-3">
          <span class="input-group-text">Name</span>
          <input type="text" class="form-control" v-model="user.name" required/>
        </div>
        <div class="input-group mb-3">
          <span class="input-group-text">Email</span>
          <input type="email" class="form-control" v-model="user.email" required/>
        </div>
        <button class="btn btn-primary me-2" type="submit">Save changes</button>
        <button class="btn btn-outline-danger" type="button" @click="deleteAccount">Delete my account</button>
      </form>
    </div>
  </div>
</template>

<script>
import api from '../api'
import { auth } from '../auth'

export default {
  name: 'UserProfile',
  data: () => ({
    user: null,
    notAllowed: false
  }),
  computed: {
    userId() {
      return this.$route.params.id
    }
  },
  created() {
    api.get(`/api/users/${this.userId}`)
        .then(res => this.user = res.data)
        .catch(() => this.notAllowed = true)
  },
  methods: {
    updateUser() {
      api.patch(`/api/users/${this.userId}`, {
        id: this.user.id,
        name: this.user.name,
        email: this.user.email
      })
          .then(() => {
            auth.user = { ...this.user }
            alert('Details updated!')
          })
          .catch(() => alert('Could not update your details'))
    },
    deleteAccount() {
      if (confirm('Delete your account and all your activities? This cannot be undone.')) {
        api.delete(`/api/users/${this.userId}`)
            .then(() => {
              auth.clear()
              this.$router.push('/register')
            })
            .catch(() => alert('Could not delete your account'))
      }
    }
  }
}
</script>