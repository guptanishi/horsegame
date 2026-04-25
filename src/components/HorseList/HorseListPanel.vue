<template>
  <div class="horse-list-panel" data-testid="horse-list-panel">
    <div class="horse-list-header">Horse List (1-20)</div>
    <div class="horse-list-scroll">
      <table class="horse-table" data-testid="horse-list-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Condition</th>
            <th>Color</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="horse in horses" :key="horse.id" data-testid="horse-list-row">
            <td>{{ horse.name }}</td>
            <td>{{ horse.condition }}</td>
            <td>{{ horse.colorName }}</td>
          </tr>
          <tr v-if="!horses.length">
            <td colspan="3" class="empty-cell" data-testid="horse-list-empty-state">
              Click Generate Program
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Horse } from '@/types'

defineProps<{
  horses: Horse[]
}>()
</script>

<style scoped>
.horse-list-panel {
  background: #fff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #999;
  min-height: 0;
}

.horse-list-header {
  background: #f5d020;
  font-weight: bold;
  padding: 6px 10px;
  text-align: center;
  font-size: 12px;
  border-bottom: 1px solid #d4b000;
  flex-shrink: 0;
}

.horse-list-scroll {
  overflow-y: auto;
  flex: 1;
  min-height: 0;
}

.horse-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 11px;
}

.horse-table th {
  background: #f5f5f5;
  border-bottom: 1px solid #ddd;
  padding: 5px 7px;
  text-align: left;
  font-size: 11px;
  position: sticky;
  top: 0;
  z-index: 1;
}

.horse-table td {
  border-bottom: 1px solid #eee;
  padding: 4px 7px;
}

.horse-table tbody tr:hover {
  background: #f9f9f9;
}

.empty-cell {
  text-align: center;
  color: #999;
  padding: 12px !important;
}
</style>
