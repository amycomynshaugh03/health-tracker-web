<template>
  <div class="d-flex justify-content-between align-items-center">
    <h2>My goals</h2>
    <button class="btn btn-primary" @click="showForm ? closeForm() : openAdd()">
      <i class="fa fa-plus me-1"></i>{{ showForm ? 'Cancel' : 'Add goal' }}
    </button>
  </div>

  <div v-if="showForm" class="card mt-3">
    <div class="card-header">{{ editingId ? 'Edit goal' : 'New goal' }}</div>
    <div class="card-body">
      <form @submit.prevent="saveGoal" class="row g-2">
        <div class="col-md-4">
          <label class="form-label">Title</label>
          <input class="form-control" v-model="form.title" maxlength="100" placeholder="e.g. Run 300 minutes"/>
        </div>
        <div class="col-md-2">
          <label class="form-label">Measure</label>
          <select class="form-select" v-model="form.measure">
            <option v-for="(label, value) in measures" :key="value" :value="value">{{ label }}</option>
          </select>
        </div>
        <div class="col-md-2">
          <label class="form-label">Target</label>
          <input class="form-control" v-model.number="form.target" type="number" step="any"/>
        </div>
        <div class="col-md-2">
          <label class="form-label">Start date</label>
          <input class="form-control" v-model="form.startDate" type="date"/>
        </div>
        <div class="col-md-2">
          <label class="form-label">End date</label>
          <input class="form-control" v-model="form.endDate" type="date"/>
        </div>
        <div class="col-12">
          <button class="btn btn-success" type="submit">{{ editingId ? 'Save changes' : 'Save goal' }}</button>
        </div>
      </form>
      <div v-if="error" class="alert alert-danger mt-2 mb-0">{{ error }}</div>
    </div>
  </div>

  <ul class="nav nav-tabs mt-4">
    <li class="nav-item">
      <button class="nav-link" :class="{ active: tab === 'current' }" @click="tab = 'current'">
        Current ({{ currentGoals.length }})
      </button>
    </li>
    <li class="nav-item">
      <button class="nav-link" :class="{ active: tab === 'previous' }" @click="tab = 'previous'">
        Previous ({{ previousGoals.length }})
      </button>
    </li>
  </ul>

  <div v-if="shownGoals.length === 0" class="alert alert-info mt-3">
    {{ tab === 'current' ? 'No current goals. Add one to get started!' : 'No finished goals yet.' }}
  </div>

  <div v-else class="row g-3 mt-1">
    <div class="col-md-6" v-for="goal in shownGoals" :key="goal.id">
      <div class="card h-100">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-start">
            <h5 class="card-title mb-1">{{ goal.title }}</h5>
            <div class="text-nowrap">
              <button title="Edit" class="btn btn-link p-0 me-2" @click="openEdit(goal)">
                <i class="fas fa-pen" aria-hidden="true"></i>
              </button>
              <button title="Delete" class="btn btn-link text-danger p-0" @click="deleteGoal(goal)">
                <i class="fas fa-trash" aria-hidden="true"></i>
              </button>
            </div>
          </div>
          <p class="card-text mb-2">
            <span class="badge bg-secondary me-2">{{ measures[goal.measure] }}</span>
            <span v-if="progress[goal.id]" class="badge" :class="statusInfo[progress[goal.id].status].badge">
              {{ statusInfo[progress[goal.id].status].label }}
            </span>
          </p>
          <p class="card-text text-muted small mb-2">
            {{ formatDate(goal.startDate) }} to {{ formatDate(goal.endDate) }}
          </p>

          <template v-if="progress[goal.id]">
            <div class="d-flex justify-content-between small mb-1">
              <span><strong>{{ num(progress[goal.id].current) }}</strong> / {{ num(goal.target) }} {{ units[goal.measure] }}</span>
              <span>{{ num(progress[goal.id].percentComplete) }}%</span>
            </div>
            <div class="progress mb-2" role="progressbar" :aria-valuenow="progress[goal.id].percentComplete" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-bar" :class="statusInfo[progress[goal.id].status].bar"
                   :style="{ width: Math.min(progress[goal.id].percentComplete, 100) + '%' }"></div>
            </div>
            <p class="card-text small mb-0">{{ progressText(goal, progress[goal.id]) }}</p>
            <p v-if="progress[goal.id].predictedFinish" class="card-text small mb-0"
               :class="finishesLate(goal, progress[goal.id]) ? 'text-danger' : 'text-success'">
              {{ predictionText(goal, progress[goal.id]) }}
            </p>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api'

const today = () => new Date().toISOString().slice(0, 10)

const emptyForm = () => ({ title: '', measure: 'DURATION', target: null, startDate: today(), endDate: '' })

export default {
  name: 'GoalsPage',
  data: () => ({
    goals: [],
    progress: {},
    tab: 'current',
    showForm: false,
    editingId: null,
    form: emptyForm(),
    error: '',
    measures: { DURATION: 'Minutes', CALORIES: 'Calories', COUNT: 'Activities' },
    units: { DURATION: 'mins', CALORIES: 'kcal', COUNT: 'activities' },
    statusInfo: {
      NOT_STARTED: { label: 'Not started', badge: 'bg-secondary', bar: 'bg-secondary' },
      ON_TRACK: { label: 'On track', badge: 'bg-success', bar: 'bg-success' },
      BEHIND: { label: 'Behind', badge: 'bg-warning text-dark', bar: 'bg-warning' },
      COMPLETED: { label: 'Completed 🎉', badge: 'bg-primary', bar: 'bg-primary' },
      MISSED: { label: 'Missed', badge: 'bg-danger', bar: 'bg-danger' }
    }
  }),
  computed: {
    currentGoals() {
      return this.goals.filter(g => g.endDate.slice(0, 10) >= today())
    },
    previousGoals() {
      return this.goals.filter(g => g.endDate.slice(0, 10) < today())
    },
    shownGoals() {
      return this.tab === 'current' ? this.currentGoals : this.previousGoals
    }
  },
  created() {
    this.loadGoals()
  },
  methods: {
    loadGoals() {
      api.get('/api/goals')
          .then(res => {
            this.goals = res.data
            this.loadProgress()
          })
          .catch(() => alert('Error while fetching your goals'))
    },
    loadProgress() {
      Promise.all(this.goals.map(goal => api.get(`/api/goals/${goal.id}/progress`)))
          .then(responses => {
            const progress = {}
            responses.forEach(res => progress[res.data.goalId] = res.data)
            this.progress = progress
          })
          .catch(() => alert('Error while fetching your goal progress'))
    },
    openAdd() {
      this.editingId = null
      this.form = emptyForm()
      this.error = ''
      this.showForm = true
    },
    openEdit(goal) {
      this.editingId = goal.id
      this.form = {
        title: goal.title,
        measure: goal.measure,
        target: goal.target,
        startDate: goal.startDate.slice(0, 10),
        endDate: goal.endDate.slice(0, 10)
      }
      this.error = ''
      this.showForm = true
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    closeForm() {
      this.showForm = false
      this.editingId = null
      this.error = ''
    },
    validate() {
      if (!this.form.title.trim()) return 'Please give your goal a title'
      if (!this.form.target || this.form.target <= 0) return 'Target must be more than 0'
      if (!this.form.startDate || !this.form.endDate) return 'Please pick a start and end date'
      if (this.form.endDate < this.form.startDate) return "End date can't be before the start date"
      return ''
    },
    saveGoal() {
      this.error = this.validate()
      if (this.error) return

      const body = { id: this.editingId || 0, ...this.form, title: this.form.title.trim(), userId: 0 }
      const request = this.editingId
          ? api.patch(`/api/goals/${this.editingId}`, body)
          : api.post('/api/goals', body)

      request
          .then(() => {
            this.closeForm()
            this.loadGoals()
          })
          .catch(err => this.error = err.response?.data?.error || 'Could not save the goal')
    },
    deleteGoal(goal) {
      if (confirm(`Delete "${goal.title}"?`)) {
        api.delete(`/api/goals/${goal.id}`)
            .then(() => this.goals = this.goals.filter(g => g.id !== goal.id))
            .catch(() => alert('Could not delete the goal'))
      }
    },
    num(value) {
      if (value == null) return 0
      return Number.isInteger(value) ? value : value.toFixed(1)
    },
    finishesLate(goal, p) {
      return p.predictedFinish.slice(0, 10) > goal.endDate.slice(0, 10)
    },
    progressText(goal, p) {
      const unit = this.units[goal.measure]
      if (p.status === 'COMPLETED') return 'Target reached!'
      if (p.status === 'MISSED') return `Ended with ${this.num(p.remaining)} ${unit} to go`
      if (p.status === 'NOT_STARTED') return `Starts on ${this.formatDate(goal.startDate)}`
      const days = p.daysLeft === 1 ? 'day' : 'days'
      return `${this.num(p.remaining)} ${unit} to go · ${p.daysLeft} ${days} left · ${this.num(p.requiredPerDay)} ${unit} a day needed`
    },
    predictionText(goal, p) {
      const date = this.formatDate(p.predictedFinish)
      return this.finishesLate(goal, p)
          ? `At this pace you'll finish on ${date}, after the end date`
          : `At this pace you'll finish by ${date}`
    },
    formatDate(value) {
      return new Date(value.slice(0, 10) + 'T00:00:00').toLocaleDateString()
    }
  }
}
</script>