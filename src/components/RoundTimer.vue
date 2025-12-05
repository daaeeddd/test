<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'

const props = defineProps<{
  seconds: number
  running: boolean
}>()

const emit = defineEmits<{
  timeout: []
}>()

const timeLeft = ref(props.seconds)
let interval: number | null = null

function startTimer() {
  stopTimer()
  timeLeft.value = props.seconds
  interval = window.setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) {
      stopTimer()
      emit('timeout')
    }
  }, 1000)
}

function stopTimer() {
  if (interval) {
    clearInterval(interval)
    interval = null
  }
}

watch(() => props.running, (running) => {
  if (running) {
    startTimer()
  } else {
    stopTimer()
  }
}, { immediate: true })

watch(() => props.seconds, () => {
  if (props.running) {
    startTimer()
  }
})

onUnmounted(() => stopTimer())
</script>

<template>
  <div class="timer" :class="{ warning: timeLeft <= 5, critical: timeLeft <= 3 }">
    <svg viewBox="0 0 100 100">
      <circle
        class="bg"
        cx="50" cy="50" r="45"
      />
      <circle
        class="progress"
        cx="50" cy="50" r="45"
        :style="{
                    strokeDashoffset: 283 - (283 * timeLeft / seconds)
                }"
      />
    </svg>
    <span class="time">{{ timeLeft }}</span>
  </div>
</template>

<style scoped>
.timer {
  position: relative;
  width: 80px;
  height: 80px;
}

svg {
  transform: rotate(-90deg);
  width: 100%;
  height: 100%;
}

circle {
  fill: none;
  stroke-width: 8;
}

.bg {
  stroke: #333;
}

.progress {
  stroke: gold;
  stroke-dasharray: 283;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.3s, stroke 0.3s;
}

.warning .progress {
  stroke: orange;
}

.critical .progress {
  stroke: red;
}

.time {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 1.5rem;
  font-weight: bold;
  color: gold;
}

.warning .time {
  color: orange;
}

.critical .time {
  color: red;
  animation: pulse 0.5s infinite;
}

@keyframes pulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); }
  50% { transform: translate(-50%, -50%) scale(1.1); }
}
</style>
