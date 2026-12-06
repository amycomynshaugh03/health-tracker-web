<template>
  <div class="card bg-light mb-3" v-if="auth.user">
    <h5 class="card-header">My profile</h5>
    <div class="card-body">
      <p><strong>Name:</strong> {{ auth.user.name }}</p>
      <p><strong>Email:</strong> {{ auth.user.email }}</p>
      <p><strong>User ID:</strong> {{ auth.user.id }}</p>
      <RouterLink :to="`/users/${auth.user.id}`" class="btn btn-primary me-2">Edit details</RouterLink>
      <RouterLink :to="`/users/${auth.user.id}/activities`" class="btn btn-outline-primary">My activities</RouterLink>
    </div>
  </div>
</template>

<script>
import { auth } from '../auth'

export default {
  name: 'MyProfile',
  data: () => ({
    auth
  })
}
</script>