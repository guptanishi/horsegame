import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { RaceRound, RaceStatus } from '@/types'
import { useHorseStore } from './horseStore'

const ROUND_DISTANCES = [1200, 1400, 1600, 1800, 2000, 2200]

export const useRaceStore = defineStore('race', () => {
  const schedule = ref<RaceRound[]>([])
  const results = ref<RaceRound[]>([])
  const currentRoundIndex = ref(0)
  const status = ref<RaceStatus>('idle')

  const currentRound = computed(() => schedule.value[currentRoundIndex.value] ?? null)
  const isFinished = computed(() => currentRoundIndex.value >= schedule.value.length)

  function generateSchedule() {
    const horseStore = useHorseStore()
    schedule.value = ROUND_DISTANCES.map((distance, i) => ({
      roundNumber: i + 1,
      distance,
      horses: horseStore.selectRandomHorses(10),
      results: [],
    }))
    results.value = []
    currentRoundIndex.value = 0
    status.value = 'idle'
  }

  function recordResult(round: RaceRound, finishOrder: number[]) {
    const completedRound = {
      ...round,
      results: finishOrder.map((id) => round.horses.find((h) => h.id === id)!),
    }
    results.value.push(completedRound)
  }

  function advanceRound() {
    currentRoundIndex.value++
    if (currentRoundIndex.value >= schedule.value.length) {
      status.value = 'finished'
    }
  }

  function setStatus(s: RaceStatus) {
    status.value = s
  }

  return { schedule, results, currentRoundIndex, status, currentRound, isFinished, generateSchedule, recordResult, advanceRound, setStatus }
})
