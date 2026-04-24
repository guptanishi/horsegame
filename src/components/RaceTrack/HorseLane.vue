<template>
  <div class="lane">
    <div class="lane-number">{{ laneNumber }}</div>
    <div class="track">
      <div ref="horseRef" class="horse" :style="{ color: horse.color }">🐴</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Horse } from '@/types'

const props = defineProps<{
  horse: Horse
  laneNumber: number
  finishPosition: number | null // null = not started, 0-9 = position
  duration: number // ms to finish
  running: boolean
}>()

const horseRef = ref<HTMLElement>()

watch(
  () => props.running,
  (val) => {
    if (val && horseRef.value) {
      horseRef.value.style.transition = `left ${props.duration}ms linear`
      horseRef.value.style.left = 'calc(100% - 40px)'
    }
  },
)
</script>

<style scoped>
.lane {
  display: flex;
  align-items: center;
  height: 60px;
  border-bottom: 1px dashed #ccc;
}
.lane-number {
  width: 30px;
  text-align: center;
  font-weight: bold;
  background: #4a7c59;
  color: white;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.track {
  flex: 1;
  position: relative;
  height: 100%;
}
.horse {
  position: absolute;
  left: 0;
  font-size: 28px;
  transition: none;
}
</style>
