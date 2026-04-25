import { computed, ref } from 'vue'
import { useRaceEngine } from './useRaceEngine'
import { useHorseStore } from '@/stores/horseStore'
import { useRaceStore } from '@/stores/raceStore'
import type { RaceRound } from '@/types'

export const ROUND_DURATION_MS = 3000

export function useRaceControl() {
  const horseStore = useHorseStore()
  const raceStore = useRaceStore()
  const { getFinishOrder } = useRaceEngine()

  const roundTimerId = ref<ReturnType<typeof setTimeout> | null>(null)
  const pendingRound = ref<RaceRound | null>(null)
  const pendingFinishOrder = ref<number[]>([])

  const finishPositions = computed<Record<number, number>>(() =>
    pendingFinishOrder.value.reduce<Record<number, number>>((acc, id, i) => {
      acc[id] = i + 1
      return acc
    }, {}),
  )

  function clearRoundTimer() {
    if (roundTimerId.value !== null) {
      clearTimeout(roundTimerId.value)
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
    const { status, schedule } = raceStore

    if (!schedule.length || status === 'finished') return

    if (status === 'running') {
      clearRoundTimer()
      raceStore.setStatus('paused')
      return
    }

    startRound()
  }

  function startRound() {
    const round = raceStore.currentRound
    if (!round) {
      raceStore.setStatus('finished')
      return
    }

    if (pendingRound.value?.roundNumber !== round.roundNumber) {
      pendingRound.value = round
      pendingFinishOrder.value = getFinishOrder(round.horses, round.distance)
    }

    raceStore.setStatus('running')
    roundTimerId.value = setTimeout(() => finalizeRound(), ROUND_DURATION_MS)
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

  return {
    finishPositions,
    handleGenerate,
    handleStartPause,
    cleanup: clearRoundTimer,
  }
}
