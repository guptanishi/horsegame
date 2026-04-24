import { ref } from 'vue'
import type { Horse } from '@/types'

export function useRaceEngine() {
  const isRunning = ref(false)

  // Calculates finish time based on condition + randomness
  function calculateFinishTime(horse: Horse, distance: number): number {
    const baseSpeed = horse.condition / 100 // 0–1
    const randomFactor = 0.85 + Math.random() * 0.3 // 0.85–1.15
    return distance / (baseSpeed * randomFactor + 0.5)
  }

  function getFinishOrder(horses: Horse[], distance: number): number[] {
    const times = horses.map((h) => ({
      id: h.id,
      time: calculateFinishTime(h, distance),
    }))
    return times.sort((a, b) => a.time - b.time).map((t) => t.id)
  }

  return { isRunning, getFinishOrder }
}
