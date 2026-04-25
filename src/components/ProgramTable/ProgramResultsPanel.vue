<template>
  <div class="right-section">
    <div class="info-col" data-testid="program-column">
      <div class="info-col-header">Program</div>
      <div class="info-col-body">
        <div v-if="!hasProgram" class="no-data" data-testid="program-empty-state">
          Generate program to see schedule.
        </div>
        <template v-else>
          <div
            v-for="round in schedule"
            :key="`program-${round.roundNumber}`"
            class="round-block"
            data-testid="program-round"
          >
            <div class="round-block-header">
              {{ roundLabel(round.roundNumber) }} Lap &bull; {{ round.distance }}m
            </div>
            <table class="round-table">
              <thead>
                <tr>
                  <th>Position</th>
                  <th>Name</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(horse, i) in round.horses" :key="horse.id">
                  <td>{{ i + 1 }}</td>
                  <td>{{ horse.name }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </div>
    </div>

    <div class="info-col" data-testid="results-column">
      <div class="info-col-header">Results</div>
      <div class="info-col-body">
        <div v-if="!hasProgram" class="no-data" data-testid="results-empty-state">No results yet.</div>
        <template v-else>
          <div
            v-for="round in schedule"
            :key="`result-${round.roundNumber}`"
            class="round-block"
            data-testid="results-round"
          >
            <div class="round-block-header">
              {{ roundLabel(round.roundNumber) }} Lap &bull; {{ round.distance }}m
            </div>
            <table class="round-table">
              <thead>
                <tr>
                  <th>Position</th>
                  <th>Name</th>
                </tr>
              </thead>
              <tbody>
                <template v-if="resultsMap.get(round.roundNumber)">
                  <tr
                    v-for="(horse, i) in resultsMap.get(round.roundNumber)!.results"
                    :key="horse.id"
                  >
                    <td>{{ i + 1 }}</td>
                    <td>{{ horse.name }}</td>
                  </tr>
                </template>
                <template v-else>
                  <tr v-for="(_, i) in round.horses" :key="i">
                    <td>{{ i + 1 }}</td>
                    <td class="pending-cell" data-testid="result-pending-cell">&mdash;</td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { RaceRound } from '@/types'

const props = defineProps<{
  hasProgram: boolean
  results: RaceRound[]
  schedule: RaceRound[]
}>()

const resultsMap = computed(() => new Map(props.results.map((r) => [r.roundNumber, r])))

function roundLabel(n: number): string {
  const labels = ['1ST', '2ND', '3RD', '4TH', '5TH', '6TH']
  return labels[n - 1] ?? `${n}TH`
}
</script>

<style scoped>
.right-section {
  display: flex;
  gap: 5px;
  overflow: hidden;
  min-height: 0;
}

.info-col {
  flex: 1;
  background: #fff;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #999;
  min-width: 0;
  min-height: 0;
}

.info-col-header {
  background: #4a86c8;
  color: #fff;
  font-weight: bold;
  padding: 6px 10px;
  text-align: center;
  font-size: 13px;
  flex-shrink: 0;
}

.info-col-body {
  overflow-y: auto;
  flex: 1;
  min-height: 0;
}

.round-block {
  border-bottom: 2px solid #d0d0d0;
}

.round-block-header {
  background: #3d7abf;
  color: #fff;
  font-weight: bold;
  font-size: 11px;
  padding: 4px 8px;
}

.round-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 11px;
}

.round-table th {
  background: #eef2f7;
  border-bottom: 1px solid #ddd;
  padding: 3px 7px;
  text-align: left;
  font-size: 10px;
  color: #555;
  position: sticky;
  top: 0;
}

.round-table td {
  border-bottom: 1px solid #f0f0f0;
  padding: 3px 7px;
}

.pending-cell {
  color: #bbb;
}

.no-data {
  padding: 12px;
  color: #999;
  text-align: center;
  font-size: 11px;
}
</style>
