<template>
  <div class="game-wrapper">
    <GameHeader
      :has-program="hasProgram"
      :status="status"
      @generate="handleGenerate"
      @start-pause="handleStartPause"
    />
    <div class="main-layout">
      <HorseListPanel :horses="horses" />
      <RaceTrackPanel
        :current-round="currentRound"
        :finish-positions="finishPositions"
        :has-program="hasProgram"
        :round-duration-ms="roundDurationMs"
        :status="status"
      />
      <ProgramResultsPanel :has-program="hasProgram" :results="results" :schedule="schedule" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'

import GameHeader from '@/components/GameHeader/GameHeader.vue'
import HorseListPanel from '@/components/HorseList/HorseListPanel.vue'
import ProgramResultsPanel from '@/components/ProgramTable/ProgramResultsPanel.vue'
import RaceTrackPanel from '@/components/RaceTrack/RaceTrackPanel.vue'
import { useRaceEngine } from '@/composables/useRaceEngine'
import { useHorseStore } from '@/stores/horseStore'
import { useRaceStore } from '@/stores/raceStore'
import type { RaceRound } from '@/types'

const roundDurationMs = 3000

const horseStore = useHorseStore()
const raceStore = useRaceStore()
const { getFinishOrder } = useRaceEngine()

const { horses } = storeToRefs(horseStore)
const { schedule, results, status, currentRound } = storeToRefs(raceStore)

const roundTimerId = ref<number | null>(null)
const pendingRound = ref<RaceRound | null>(null)
const pendingFinishOrder = ref<number[]>([])

const hasProgram = computed(() => schedule.value.length > 0)
const finishPositions = computed<Record<number, number>>(() =>
  pendingFinishOrder.value.reduce<Record<number, number>>((acc, id, i) => {
    acc[id] = i + 1
    return acc
  }, {}),
)

function clearRoundTimer() {
  if (roundTimerId.value !== null) {
    window.clearTimeout(roundTimerId.value)
    roundTimerId.value = null
  }
}

function resetPending() {
  clearRoundTimer()
  pendingRound.value = null
  pendingFinishOrder.value = []
}

function handleGenerate() {
  resetPending()
  horseStore.generateHorses()
  raceStore.generateSchedule()
}

function handleStartPause() {
  if (!hasProgram.value || status.value === 'finished') return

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
    console.log('Finish order:', pendingFinishOrder.value)
  }

  raceStore.setStatus('running')
  roundTimerId.value = window.setTimeout(() => {
    finalizeRound()
  }, roundDurationMs)
}

function finalizeRound() {
  const round = pendingRound.value
  if (!round) return

  raceStore.recordResult(round, pendingFinishOrder.value)
  raceStore.advanceRound()
  resetPending()

  if (raceStore.status !== 'finished') {
    raceStore.setStatus('idle')
  }
}

onMounted(() => {
  if (!horses.value.length) {
    horseStore.generateHorses()
  }
})

onBeforeUnmount(() => clearRoundTimer())
</script>

<style scoped>
.game-wrapper {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #7a7a7a;
  font-size: 12px;
  font-family: Arial, Helvetica, sans-serif;
  overflow: hidden;
}

.main-layout {
  display: grid;
  grid-template-columns: 220px 1fr 420px;
  gap: 5px;
  padding: 5px;
  flex: 1;
  overflow: hidden;
  min-height: 0;
}
</style>

