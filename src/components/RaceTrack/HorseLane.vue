<template>
  <div class="lane">
    <div class="lane-num">{{ laneNumber }}</div>
    <div class="lane-body">
      <div ref="horseEl" class="horse-icon" :style="horseStyle"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import horseAsset from '@/assets/horse.svg'
import type { Horse } from '@/types'
import { computed, ref, watch } from 'vue'

const START_OFFSET_PX = 1
const HORSE_WIDTH_PX = 40
const TOTAL_LANES = 10
const MIN_FINISH_PERCENT = 64
const MAX_FINISH_PERCENT = 96

const props = defineProps<{
  horse: Horse
  laneNumber: number
  finishPosition: number | null
  duration: number
  running: boolean
}>()

const horseEl = ref<HTMLElement | null>(null)
const leftPosition = ref(`${START_OFFSET_PX}px`)

const horseStyle = computed(() => ({
  left: leftPosition.value,
  backgroundColor: props.horse.color,
  maskImage: `url(${horseAsset})`,
  WebkitMaskImage: `url(${horseAsset})`,
}))

function getFinishLeft(position: number | null): string {
  if (position === null) {
    return `${START_OFFSET_PX}px`
  }

  const clampedPosition = Math.min(Math.max(position, 1), TOTAL_LANES)
  const spread = MAX_FINISH_PERCENT - MIN_FINISH_PERCENT
  const progressPercent =
    MAX_FINISH_PERCENT - ((clampedPosition - 1) * spread) / (TOTAL_LANES - 1)

  return `calc(${progressPercent}% - ${HORSE_WIDTH_PX}px)`
}

function freezeCurrentPosition() {
  if (!horseEl.value) {
    return
  }

  const { left } = window.getComputedStyle(horseEl.value)
  horseEl.value.style.transition = 'none'
  leftPosition.value = left
}

function resetHorsePosition() {
  if (horseEl.value) {
    horseEl.value.style.transition = 'none'
  }
  leftPosition.value = getFinishLeft(null)
}

function animateHorse() {
  if (!horseEl.value) {
    return
  }

  horseEl.value.style.transition = `left ${props.duration}ms linear`
  leftPosition.value = getFinishLeft(props.finishPosition)
}

watch(
  () => props.finishPosition,
  (position) => {
    if (!props.running && position === null) {
      resetHorsePosition()
    }
  },
  { immediate: true },
)

watch(
  () => props.running,
  (running) => {
    if (running) {
      animateHorse()
      return
    }

    if (props.finishPosition === null) {
      resetHorsePosition()
      return
    }

    freezeCurrentPosition()
  },
  { immediate: true },
)
</script>

<style scoped>
.lane {
  display: flex;
  flex: 1;
  align-items: stretch;
  border-bottom: 1px dashed #bbb;
  min-height: 0;
}

.lane-num {
  width: 32px;
  min-width: 32px;
  background: #3a3a3a;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 13px;
  flex-shrink: 0;
}

.lane-body {
  flex: 1;
  position: relative;
  background: #fff;
  overflow: hidden;
}

.horse-icon {
  position: absolute;
  top: 50%;
  width: 108px;
  height: 32px;
  transform: translateY(-50%);
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
  transition: none;
}
</style>
