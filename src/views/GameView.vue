<template>
  <div class="game">
    <header class="hero">
      <div>
        <p class="eyebrow">Interactive simulation</p>
        <h1>Horse Racing</h1>
        <p class="subtitle">Generate a race program, then play through each round from the home screen.</p>
      </div>

      <div class="actions">
        <button @click="handleGenerate" :disabled="status === 'running'">Generate Program</button>
        <button @click="handleStartPause" :disabled="!hasProgram || status === 'finished'">
          {{ status === 'running' ? 'Pause' : 'Start' }}
        </button>
      </div>
    </header>

    <section class="status-panel">
      <div>
        <span class="label">Status</span>
        <strong>{{ statusLabel }}</strong>
      </div>
      <div>
        <span class="label">Round</span>
        <strong>{{ currentRoundLabel }}</strong>
      </div>
      <div>
        <span class="label">Generated horses</span>
        <strong>{{ horses.length }}</strong>
      </div>
    </section>

    <section v-if="currentRound" class="panel">
      <div class="panel-header">
        <div>
          <h2>Current Round</h2>
          <p>Round {{ currentRound.roundNumber }} - {{ currentRound.distance }}m</p>
        </div>
        <p v-if="pendingFinishOrder.length" class="hint">Projected finish order is ready for this round.</p>
      </div>

      <div class="track">
        <HorseLane
          v-for="(horse, index) in currentRound.horses"
          :key="horse.id"
          :horse="horse"
          :lane-number="index + 1"
          :finish-position="finishPositions[horse.id] ?? null"
          :duration="roundDurationMs"
          :running="status === 'running'"
        />
      </div>
    </section>

    <section v-else class="panel empty-state">
      <h2>No race loaded</h2>
      <p>Generate a program to prepare horses and create the six-round schedule.</p>
    </section>

    <div class="grid">
      <section class="panel">
        <h2>Program</h2>
        <p v-if="!hasProgram" class="muted">No rounds scheduled yet.</p>
        <table v-else>
          <thead>
            <tr>
              <th>Round</th>
              <th>Distance</th>
              <th>Horses</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="round in schedule" :key="round.roundNumber">
              <td>{{ round.roundNumber }}</td>
              <td>{{ round.distance }}m</td>
              <td>{{ formatHorseNames(round.horses) }}</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section class="panel">
        <h2>Results</h2>
        <p v-if="!results.length" class="muted">Start the race to record finishing positions.</p>
        <table v-else>
          <thead>
            <tr>
              <th>Round</th>
              <th>Winner</th>
              <th>Podium</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="round in results" :key="round.roundNumber">
              <td>{{ round.roundNumber }}</td>
              <td>{{ round.results[0]?.name ?? 'TBD' }}</td>
              <td>{{ formatHorseNames(round.results.slice(0, 3)) }}</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { storeToRefs } from 'pinia'

import HorseLane from '@/components/RaceTrack/HorseLane.vue'
import { useRaceEngine } from '@/composables/useRaceEngine'
import { useHorseStore } from '@/stores/horseStore'
import { useRaceStore } from '@/stores/raceStore'
import type { Horse, RaceRound } from '@/types'

const roundDurationMs = 1800

const horseStore = useHorseStore()
const raceStore = useRaceStore()
const { getFinishOrder } = useRaceEngine()

const { horses } = storeToRefs(horseStore)
const { schedule, results, currentRoundIndex, status, currentRound } = storeToRefs(raceStore)

const roundTimerId = ref<number | null>(null)
const pendingRound = ref<RaceRound | null>(null)
const pendingFinishOrder = ref<number[]>([])

const hasProgram = computed(() => schedule.value.length > 0)
const statusLabel = computed(() => status.value.charAt(0).toUpperCase() + status.value.slice(1))
const currentRoundLabel = computed(() => {
  if (!hasProgram.value) {
    return 'Not started'
  }

  if (status.value === 'finished' || !currentRound.value) {
    return `${schedule.value.length} / ${schedule.value.length}`
  }

  return `${currentRoundIndex.value + 1} / ${schedule.value.length}`
})
const finishPositions = computed<Record<number, number>>(() =>
  pendingFinishOrder.value.reduce<Record<number, number>>((positions, horseId, index) => {
    positions[horseId] = index + 1
    return positions
  }, {}),
)

function clearRoundTimer() {
  if (roundTimerId.value !== null) {
    window.clearTimeout(roundTimerId.value)
    roundTimerId.value = null
  }
}

function resetPendingRound() {
  clearRoundTimer()
  pendingRound.value = null
  pendingFinishOrder.value = []
}

function handleGenerate() {
  resetPendingRound()
  horseStore.generateHorses()
  raceStore.generateSchedule()
}

function handleStartPause() {
  if (!hasProgram.value || status.value === 'finished') {
    return
  }

  if (status.value === 'running') {
    clearRoundTimer()
    raceStore.setStatus('paused')
    return
  }

  startRound()
}

function startRound() {
  const round = currentRound.value

  if (!round) {
    raceStore.setStatus('finished')
    return
  }

  if (pendingRound.value?.roundNumber !== round.roundNumber) {
    pendingRound.value = round
    pendingFinishOrder.value = getFinishOrder(round.horses, round.distance)
  }

  raceStore.setStatus('running')
  roundTimerId.value = window.setTimeout(() => {
    finalizeRound()
  }, roundDurationMs)
}

function finalizeRound() {
  const round = pendingRound.value

  if (!round) {
    return
  }

  raceStore.recordResult(round, pendingFinishOrder.value)
  raceStore.advanceRound()
  resetPendingRound()

  if (raceStore.status !== 'finished') {
    raceStore.setStatus('idle')
  }
}

function formatHorseNames(roundHorses: Horse[]) {
  return roundHorses.map((horse) => horse.name).join(', ')
}

onBeforeUnmount(() => {
  clearRoundTimer()
})
</script>

<style scoped>
.game {
  display: grid;
  gap: 1.5rem;
}

.hero,
.panel,
.status-panel {
  background: #ffffff;
  border: 1px solid #d8e1ea;
  border-radius: 18px;
  box-shadow: 0 14px 40px rgba(15, 23, 42, 0.08);
}

.hero {
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.5rem;
}

.eyebrow {
  margin: 0 0 0.35rem;
  color: #4a7c59;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hero h1,
.panel h2 {
  margin: 0;
}

.subtitle,
.hint,
.muted {
  color: #526071;
}

.subtitle {
  margin: 0.5rem 0 0;
  max-width: 42rem;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 0.75rem;
}

button {
  border: none;
  border-radius: 999px;
  background: #4a7c59;
  color: #ffffff;
  cursor: pointer;
  font-weight: 700;
  padding: 0.9rem 1.2rem;
}

button:disabled {
  background: #a2b3bf;
  cursor: not-allowed;
}

.status-panel {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding: 1.25rem 1.5rem;
}

.label {
  display: block;
  color: #526071;
  font-size: 0.85rem;
  margin-bottom: 0.35rem;
}

.panel {
  padding: 1.25rem 1.5rem;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
}

.panel-header p {
  margin: 0.35rem 0 0;
}

.track {
  display: grid;
  gap: 0.35rem;
}

.empty-state {
  text-align: center;
}

.grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

table {
  border-collapse: collapse;
  width: 100%;
}

th,
td {
  border-top: 1px solid #e5ebf1;
  padding: 0.85rem 0;
  text-align: left;
  vertical-align: top;
}

thead th {
  border-top: none;
  color: #526071;
  font-size: 0.85rem;
  font-weight: 700;
}

@media (max-width: 900px) {
  .hero,
  .panel-header,
  .grid,
  .status-panel {
    grid-template-columns: 1fr;
  }

  .hero,
  .panel-header {
    display: grid;
  }
}
</style>
