<template>
  <div class="race-area" data-testid="race-track">
    <div class="track-container">
      <div class="lanes">
        <template v-if="currentRound">
          <HorseLane
            v-for="(horse, index) in currentRound.horses"
            :key="`${currentRound.roundNumber}-${horse.id}`"
            :horse="horse"
            :lane-number="index + 1"
            :finish-position="finishPositions[horse.id] ?? null"
            :duration="roundDurationMs"
            :running="status === 'running'"
          />
        </template>
        <template v-else>
          <div v-for="n in 10" :key="n" class="empty-lane">
            <div class="empty-lane-num">{{ n }}</div>
            <div class="empty-lane-body"></div>
          </div>
        </template>
      </div>
      <div class="finish-line"></div>
    </div>
    <div class="track-footer">
      <span class="lap-label" data-testid="race-lap-label" v-if="currentRound">
        {{ getLapLabel(currentRound.roundNumber) }} Lap {{ currentRound.distance }}m
      </span>
      <span class="lap-label" data-testid="race-lap-label" v-else-if="hasProgram && status === 'finished'">
        Race Finished
      </span>
      <span class="lap-label" data-testid="race-lap-label" v-else>&mdash;</span>
      <span class="finish-word">FINISH</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import HorseLane from '@/components/RaceTrack/HorseLane.vue'
import type { RaceRound, RaceStatus } from '@/types'

defineProps<{
  currentRound: RaceRound | null
  finishPositions: Record<number, number>
  hasProgram: boolean
  roundDurationMs: number
  status: RaceStatus
}>()

function getLapLabel(n: number): string {
  const labels = ['1st', '2nd', '3rd', '4th', '5th', '6th']
  return labels[n - 1] ?? `${n}th`
}
</script>

<style scoped>
.race-area {
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #999;
  min-height: 0;
}

.track-container {
  flex: 1;
  position: relative;
  overflow: hidden;
  min-height: 0;
  background: #fff;
}

.lanes {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.finish-line {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 5px;
  background: #e63946;
  z-index: 2;
}

.track-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 5px 12px;
  background: #f0f0f0;
  border-top: 1px solid #ccc;
  flex-shrink: 0;
}

.lap-label {
  color: #e63946;
  font-weight: bold;
  font-size: 12px;
}

.finish-word {
  color: #e63946;
  font-weight: bold;
  font-size: 12px;
  margin-right: 6px;
}

.empty-lane {
  flex: 1;
  display: flex;
  align-items: stretch;
  border-bottom: 1px dashed #bbb;
  min-height: 0;
}

.empty-lane-num {
  width: 32px;
  min-width: 32px;
  background: #3a3a3a;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 13px;
}

.empty-lane-body {
  flex: 1;
  background: #fff;
}
</style>
