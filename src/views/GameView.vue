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
        :round-duration-ms="ROUND_DURATION_MS"
        :status="status"
      />
      <ProgramResultsPanel :has-program="hasProgram" :results="results" :schedule="schedule" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { storeToRefs } from 'pinia'

import GameHeader from '@/components/GameHeader/GameHeader.vue'
import HorseListPanel from '@/components/HorseList/HorseListPanel.vue'
import ProgramResultsPanel from '@/components/ProgramTable/ProgramResultsPanel.vue'
import RaceTrackPanel from '@/components/RaceTrack/RaceTrackPanel.vue'
import { useRaceControl, ROUND_DURATION_MS } from '@/composables/useRaceControl'
import { useHorseStore } from '@/stores/horseStore'
import { useRaceStore } from '@/stores/raceStore'

const horseStore = useHorseStore()
const raceStore = useRaceStore()

const { horses } = storeToRefs(horseStore)
const { schedule, results, status, currentRound } = storeToRefs(raceStore)

const { finishPositions, handleGenerate, handleStartPause, cleanup } = useRaceControl()

const hasProgram = computed(() => schedule.value.length > 0)

onMounted(() => {
  if (!horses.value.length) horseStore.generateHorses()
})

onBeforeUnmount(() => cleanup())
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

