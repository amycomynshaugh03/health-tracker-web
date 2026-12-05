<template>
  <div class="card bg-light mb-3">
    <div class="card-header">
      <div class="row">
        <div class="col-6">
          Users
        </div>
        <div class="col text-end">
          <button title="Add" class="btn btn-info btn-simple btn-link" @click="hideForm = !hideForm">
            <i class="fa fa-plus" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </div>
    <div class="card-body" :class="{ 'd-none': hideForm }">
      <form id="addUser" @submit.prevent>
        <div class="input-group mb-3">
          <span class="input-group-text">Name</span>
          <input type="text" class="form-control" v-model="formData.name" name="name" placeholder="Name"/>
        </div>
        <div class="input-group mb-3">
          <span class="input-group-text">Email</span>
          <input type="email" class="form-control" v-model="formData.email" name="email" placeholder="Email"/>
        </div>
      </form>
      <button title="Add User" class="btn btn-info btn-simple btn-link" @click="addUser()">Add User</button>
    </div>
  </div>
  <div class="list-group list-group-flush">
    <div class="list-group-item d-flex align-items-start" v-for="(user, index) in users" :key="user.id">
      <div class="me-auto p-2">
        <RouterLink :to="`/users/${user.id}`">{{ user.name }} ({{ user.email }})</RouterLink>
      </div>
      <div class="p-2">
        <RouterLink :to="`/users/${user.id}`" class="btn btn-info btn-simple btn-link" title="Update">
          <i class="fa fa-pencil" aria-hidden="true"></i>
        </RouterLink>
        <button title="Delete" class="btn btn-info btn-simple btn-link" @click="deleteUser(user, index)">
          <i class="fas fa-trash" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api'

export default {
  name: 'UserOverview',
  data: () => ({
    users: [],
    formData: { name: '', email: '' },
    hideForm: true
  }),
  created() {
    this.fetchUsers()
  },
  methods: {
    fetchUsers() {
      api.get('/api/users')
          .then(res => this.users = res.data)
          .catch(() => alert('Error while fetching users'))
    },
    deleteUser(user, index) {
      if (confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
        api.delete(`/api/users/${user.id}`)
            .then(() => this.users.splice(index, 1))
            .catch(error => console.log(error))
      }
    },
    addUser() {
      api.post('/api/users', {
        name: this.formData.name,
        email: this.formData.email
      })
          .then(response => {
            this.users.push(response.data)
            this.formData = { name: '', email: '' }
            this.hideForm = true
          })
          .catch(error => console.log(error))
    }
  }
}
</script>