<template>
  <div class="row justify-content-center">
    <div class="col-md-5">
      <div class="card">
        <h5 class="card-header">Create an account</h5>
        <div class="card-body">
          <form @submit.prevent="submit">
            <div class="mb-3">
              <label class="form-label" for="name">Name</label>
              <input id="name" class="form-control" type="text" v-model="name" required/>
            </div>
            <div class="mb-3">
              <label class="form-label" for="email">Email</label>
              <input id="email" class="form-control" type="email" v-model="email" required/>
            </div>
            <div class="mb-3">
              <label class="form-label" for="password">Password</label>
              <input id="password" class="form-control" type="password" v-model="password" required minlength="8"/>
              <div class="form-text">At least 8 characters</div>
            </div>
            <div class="mb-3">
              <label class="form-label" for="confirm">Confirm password</label>
              <input id="confirm" class="form-control" type="password" v-model="confirmPassword" required/>
            </div>
            <div v-if="error" class="alert alert-danger">{{ error }}</div>
            <button class="btn btn-primary w-100" type="submit" :disabled="loading">
              {{ loading ? 'Creating account...' : 'Register' }}
            </button>
          </form>
          <p class="mt-3 mb-0 text-center">
            Already have an account? <RouterLink to="/login">Log in</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { auth } from '../auth'

export default {
  name: 'RegisterPage',
  data: () => ({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    error: '',
    loading: false
  }),
  methods: {
    async submit() {
      this.error = ''
      if (this.password.length < 8) {
        this.error = 'Password must be at least 8 characters'
        return
      }
      if (this.password !== this.confirmPassword) {
        this.error = 'Passwords do not match'
        return
      }
      this.loading = true
      try {
        await auth.register(this.name, this.email, this.password)
        this.$router.push('/')
      } catch (err) {
        this.error = err.response?.data?.error || 'Could not create account. Please try again.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>