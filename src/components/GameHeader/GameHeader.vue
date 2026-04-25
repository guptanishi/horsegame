<template>
  <header class="top-bar" data-testid="game-header">
    <h1 class="app-title" data-testid="game-title">Horse Racing</h1>
    <div class="top-actions">
      <button
        class="btn-action"
        data-testid="generate-program-button"
        :disabled="status === 'running'"
        @click="emit('generate')"
      >
        GENERATE PROGRAM
      </button>
      <button
        class="btn-action"
        data-testid="start-pause-button"
        :disabled="!hasProgram || status === 'finished'"
        @click="emit('start-pause')"
      >
        START / PAUSE
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
import type { RaceStatus } from '@/types'

defineProps<{
  hasProgram: boolean
  status: RaceStatus
}>()

const emit = defineEmits<{
  generate: []
  'start-pause': []
}>()
</script>

<style scoped>
.top-bar {
  background: #1e1e1e;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  flex-shrink: 0;
  gap: 12px;
}

.app-title {
  font-size: 17px;
  font-weight: bold;
  letter-spacing: 0.4px;
  margin: 0;
}

.top-actions {
  display: flex;
  gap: 8px;
}

.btn-action {
  background: #f0f0f0;
  border: none;
  border-radius: 3px;
  color: #1e1e1e;
  cursor: pointer;
  font-size: 11px;
  font-weight: bold;
  padding: 6px 14px;
  letter-spacing: 0.4px;
}

.btn-action:disabled {
  background: #555;
  color: #888;
  cursor: not-allowed;
}

.btn-action:hover:not(:disabled) {
  background: #ddd;
}
</style>
