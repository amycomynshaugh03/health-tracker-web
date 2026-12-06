<template>
  <div class="row justify-content-center">
    <div class="col-md-5">
      <div class="card">
        <h5 class="card-header">Log in</h5>
        <div class="card-body">
          <form @submit.prevent="submit">
            <div class="mb-3">
              <label class="form-label" for="email">Email</label>
              <input id="email" class="form-control" type="email" v-model="email" required/>
            </div>
            <div class="mb-3">
              <label class="form-label" for="password">Password</label>
              <input id="password" class="form-control" type="password" v-model="password" required/>
            </div>
            <div v-if="error" class="alert alert-danger">{{ error }}</div>
            <button class="btn btn-primary w-100" type="submit" :disabled="loading">
              {{ loading ? 'Logging in...' : 'Log in' }}
            </button>
          </form>
          <p class="mt-3 mb-0 text-center">
            No account? <RouterLink to="/register">Register</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { auth } from '../auth'

export default {
  name: 'LoginPage',
  data: () => ({
    email: '',
    password: '',
    error: '',
    loading: false
  }),
  methods: {
    async submit() {
      this.error = ''
      this.loading = true
      try {
        await auth.login(this.email, this.password)
        this.$router.push(this.$route.query.redirect || '/')
      } catch (err) {
        this.error = err.response?.data?.error || 'Could not log in. Please try again.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>