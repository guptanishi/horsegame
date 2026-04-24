<template>
  <div class="lane">
    <div class="lane-num">{{ laneNumber }}</div>
    <div class="lane-body">
      <span ref="horseEl" class="horse-icon">🐎</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from "vue";
import type { Horse } from "@/types";

const props = defineProps<{
  horse: Horse;
  laneNumber: number;
  finishPosition: number | null;
  duration: number;
  running: boolean;
}>();

const horseEl = ref<HTMLElement>();

watch(
  () => props.running,
  (val) => {
    if (val && horseEl.value) {
      horseEl.value.style.transition = `left ${props.duration}ms linear`;
      horseEl.value.style.left = "calc(100% - 40px)";
    }
  }
);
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
}

.horse-icon {
  position: absolute;
  left: 6px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 28px;
  line-height: 1;
  filter: brightness(0);
  transition: none;
}
</style>
