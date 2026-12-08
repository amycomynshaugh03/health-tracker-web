<template>
  <h2 class="mb-4">My badges</h2>

  <div class="row g-3">
    <div class="col-md-6">
      <div class="card h-100 text-center">
        <div class="card-body">
          <div class="display-6">🔥 {{ streak.current }}</div>
          <p class="card-text text-muted mb-0">day current streak</p>
        </div>
      </div>
    </div>
    <div class="col-md-6">
      <div class="card h-100 text-center">
        <div class="card-body">
          <div class="display-6">🏆 {{ streak.best }}</div>
          <p class="card-text text-muted mb-0">day best streak</p>
        </div>
      </div>
    </div>
  </div>

  <div class="alert mt-3" :class="streakMessage.style">{{ streakMessage.text }}</div>

  <div v-if="badges.length">
    <div class="d-flex justify-content-between align-items-center mt-4 mb-2">
      <h4 class="mb-0">Badges</h4>
      <span class="text-muted">{{ earnedCount }} of {{ badges.length }} earned</span>
    </div>
    <div class="progress mb-4" role="progressbar" :aria-valuenow="earnedCount" aria-valuemin="0" :aria-valuemax="badges.length">
      <div class="progress-bar bg-success" :style="{ width: (earnedCount / badges.length * 100) + '%' }"></div>
    </div>

    <div class="row g-3">
      <div class="col-6 col-md-4 col-lg-3" v-for="badge in badges" :key="badge.id">
        <div class="card h-100 text-center badge-card" :class="{ locked: !badge.earned }">
          <div class="card-body">
            <div class="badge-icon">{{ icons[badge.id] || '🏅' }}</div>
            <h6 class="card-title mt-2 mb-1">{{ badge.title }}</h6>
            <p class="card-text small text-muted mb-2">{{ badge.description }}</p>
            <span v-if="badge.earned" class="badge bg-success">Earned {{ formatDate(badge.earnedOn) }}</span>
            <span v-else class="badge bg-secondary">🔒 Locked</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '../api'
import { streak } from '../streak'

export default {
  name: 'BadgesPage',
  data: () => ({
    streak,
    badges: [],
    icons: {
      FIRST_STEP: '👟',
      STREAK_3: '🔥',
      STREAK_7: '📅',
      STREAK_30: '🏆',
      ACTIVITIES_10: '💪',
      ACTIVITIES_50: '🥇',
      CALORIES_1000: '⚡'
    }
  }),
  computed: {
    earnedCount() {
      return this.badges.filter(b => b.earned).length
    },
    streakMessage() {
      if (this.streak.current === 0) {
        return { style: 'alert-info', text: 'No streak yet. Log an activity today to start one!' }
      }
      if (!this.streak.activeToday) {
        return { style: 'alert-warning', text: 'Log an activity today to keep your streak going!' }
      }
      return { style: 'alert-success', text: "Nice one, you've been active today!" }
    }
  },
  created() {
    streak.refresh()
    api.get('/api/badges')
        .then(res => this.badges = res.data)
        .catch(() => alert('Error while fetching your badges'))
  },
  methods: {
    formatDate(value) {
      return new Date(value + 'T00:00:00').toLocaleDateString()
    }
  }
}
</script>

<style scoped>
.badge-icon {
  font-size: 2.5rem;
}

.badge-card.locked {
  opacity: 0.5;
  filter: grayscale(1);
}
</style>