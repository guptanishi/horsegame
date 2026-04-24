import { defineStore } from 'pinia'
import type { RaceRound, RaceStatus } from '@/types'
import { useHorseStore } from './horseStore'

const ROUND_DISTANCES = [1200, 1400, 1600, 1800, 2000, 2200]

export const useRaceStore = defineStore('race', {
  state: () => ({
    schedule: [] as RaceRound[],
    results: [] as RaceRound[],
    currentRoundIndex: 0,
    status: 'idle' as RaceStatus,
  }),
  getters: {
    currentRound: (state) => state.schedule[state.currentRoundIndex] ?? null,
    isFinished: (state) => state.currentRoundIndex >= state.schedule.length,
  },
  actions: {
    generateSchedule() {
      const horseStore = useHorseStore()
      this.schedule = ROUND_DISTANCES.map((distance, i) => ({
        roundNumber: i + 1,
        distance,
        horses: horseStore.selectRandomHorses(10),
        results: [],
      }))
      this.results = []
      this.currentRoundIndex = 0
      this.status = 'idle'
    },
    recordResult(round: RaceRound, finishOrder: number[]) {
      const finished = {
        ...round,
        results: finishOrder.map((id) => round.horses.find((h) => h.id === id)!),
      }
      this.results.push(finished)
    },
    advanceRound() {
      this.currentRoundIndex++
      if (this.currentRoundIndex >= this.schedule.length) {
        this.status = 'finished'
      }
    },
    setStatus(status: RaceStatus) {
      this.status = status
    },
  },
})
