<template>
  <div class="card h-100">
    <div class="card-header d-flex flex-wrap justify-content-between align-items-center gap-2">
      <span>My activity</span>
      <div class="d-flex gap-2">
        <select class="form-select form-select-sm" v-model="measure" aria-label="What to show">
          <option v-for="(option, key) in measures" :key="key" :value="key">{{ option.label }}</option>
        </select>
        <select class="form-select form-select-sm" v-model.number="days" aria-label="Time period">
          <option :value="7">Last 7 days</option>
          <option :value="30">Last 30 days</option>
          <option :value="90">Last 90 days</option>
        </select>
      </div>
    </div>
    <div class="card-body">
      <div class="chart-box">
        <canvas ref="canvas"></canvas>
      </div>
      <p v-if="loaded && total === 0" class="text-muted small text-center mt-2 mb-0">
        Nothing logged in this period yet.
      </p>
    </div>
  </div>
</template>

<script>
import Chart from 'chart.js/auto'
import api from '../api'

export default {
  name: 'ActivityChart',
  data: () => ({
    days: 7,
    measure: 'minutes',
    points: [],
    loaded: false,
    measures: {
      minutes: { label: 'Minutes', colour: '#0d6efd' },
      calories: { label: 'Calories', colour: '#fd7e14' },
      count: { label: 'Activities', colour: '#198754' }
    }
  }),
  computed: {
    total() {
      return this.points.reduce((sum, p) => sum + p[this.measure], 0)
    }
  },
  watch: {
    days() {
      this.load()
    },
    measure() {
      this.draw()
    }
  },
  created() {
    this.chart = null
  },
  mounted() {
    this.load()
  },
  beforeUnmount() {
    if (this.chart) {
      this.chart.destroy()
    }
  },
  methods: {
    load() {
      api.get(`/api/dashboard/activity?days=${this.days}`)
          .then(res => {
            this.points = res.data
            this.loaded = true
            this.draw()
          })
          .catch(() => alert('Error while fetching your activity chart'))
    },
    draw() {
      if (this.chart) {
        this.chart.destroy()
      }
      const option = this.measures[this.measure]
      this.chart = new Chart(this.$refs.canvas, {
        type: 'bar',
        data: {
          labels: this.points.map(p => this.label(p.date)),
          datasets: [{
            label: option.label,
            data: this.points.map(p => p[this.measure]),
            backgroundColor: option.colour,
            borderRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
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