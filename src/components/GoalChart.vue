<template>
  <div class="card h-100">
    <div class="card-header d-flex flex-wrap justify-content-between align-items-center gap-2">
      <span>Goal progress</span>
      <select v-if="goals.length" class="form-select form-select-sm w-auto" v-model.number="goalId" aria-label="Pick a goal">
        <option v-for="goal in goals" :key="goal.id" :value="goal.id">{{ goal.title }}</option>
      </select>
    </div>
    <div class="card-body">
      <div v-if="loaded && goals.length === 0" class="text-center text-muted py-5">
        <p>No goals yet.</p>
        <RouterLink to="/goals" class="btn btn-outline-primary btn-sm">Set a goal</RouterLink>
      </div>
      <div v-show="goals.length" class="chart-box">
        <canvas ref="canvas"></canvas>
      </div>
    </div>
  </div>
</template>

<script>
import Chart from 'chart.js/auto'
import api from '../api'

const units = { DURATION: 'mins', CALORIES: 'kcal', COUNT: 'activities' }

export default {
  name: 'GoalChart',
  data: () => ({
    goals: [],
    goalId: null,
    loaded: false
  }),
  watch: {
    goalId(id) {
      if (id) this.loadTimeline(id)
    }
  },
  created() {
    this.chart = null
  },
  mounted() {
    api.get('/api/goals')
        .then(res => {
          const today = new Date().toISOString().slice(0, 10)
          const current = res.data.filter(g => g.endDate.slice(0, 10) >= today)
          const previous = res.data.filter(g => g.endDate.slice(0, 10) < today).reverse()
          this.goals = [...current, ...previous]
          this.loaded = true
          if (this.goals.length) this.goalId = this.goals[0].id
        })
        .catch(() => alert('Error while fetching your goals'))
  },
  beforeUnmount() {
    if (this.chart) {
      this.chart.destroy()
    }
  },
  methods: {
    loadTimeline(id) {
      api.get(`/api/goals/${id}/timeline`)
          .then(res => this.draw(res.data))
          .catch(() => alert('Error while fetching the goal chart'))
    },
    draw(timeline) {
      if (this.chart) {
        this.chart.destroy()
      }
      const points = timeline.points
      this.chart = new Chart(this.$refs.canvas, {
        type: 'line',
        data: {
          labels: points.map(p => this.label(p.date)),
          datasets: [
            {
              label: 'Actual',
              data: points.map(p => p.actual),
              borderColor: '#0d6efd',
              backgroundColor: 'rgba(13, 110, 253, 0.15)',
              fill: true,
              pointRadius: 2,
              tension: 0.2
            },
            {
              label: 'Required',
              data: points.map(p => p.required),
              borderColor: '#6c757d',
              borderDash: [6, 4],
              pointRadius: 0
            },
            {
              label: 'Predicted',
              data: points.map(p => p.predicted),
              borderColor: '#fd7e14',
              borderDash: [2, 3],
              pointRadius: 0
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { position: 'bottom' },
            tooltip: {
              callbacks: {
                label: item => `${item.dataset.label}: ${item.formattedValue} ${units[timeline.measure]}`
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              title: { display: true, text: units[timeline.measure] }
            }
          }
        }
      })
    },
    label(date) {
      return new Date(date + 'T00:00:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short' })
    }
  }
}
</script>

<style scoped>
.chart-box {
  position: relative;
  height: 260px;
}
</style>