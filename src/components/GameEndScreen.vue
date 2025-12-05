<script setup lang="ts">
import { ref, onMounted } from 'vue'

const props = defineProps<{
  winner: 'player' | 'opponent'
  playerScore: number
  opponentScore: number
  playerName: string
  opponentName: string
}>()

const emit = defineEmits<{
  close: []
}>()

const phase = ref<'intro' | 'reveal' | 'particles' | 'done'>('intro')
const particles = ref<{ id: number; x: number; y: number; color: string; delay: number }[]>([])

const confettiColors = ['#ff0', '#0ff', '#f0f', '#0f0', '#ff4500'] as const

const getRandomColor = (colors: readonly string[]): string => {
  const index = Math.floor(Math.random() * colors.length)
  return colors[index] ?? '#ffffff'
}

onMounted(() => {
  const winColors = ['#00ff00', '#44ff44', '#88ff88', '#ffdd00'] as const
  const loseColors = ['#ff4444', '#ff6666', '#ff8888', '#ff0000'] as const

  for (let i = 0; i < 50; i++) {
    particles.value.push({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: props.winner === 'player'
        ? getRandomColor(winColors)
        : getRandomColor(loseColors),
      delay: Math.random() * 2
    })
  }

  setTimeout(() => phase.value = 'reveal', 500)
  setTimeout(() => phase.value = 'particles', 1500)
  setTimeout(() => phase.value = 'done', 2500)
})
</script>

<template>
  <div class="game-end-overlay" :class="[winner, phase]">
    <!-- Hintergrund-Partikel -->
    <div class="particles">
      <div
        v-for="p in particles"
        :key="p.id"
        class="particle"
        :style="{
          left: p.x + '%',
          top: p.y + '%',
          backgroundColor: p.color,
          animationDelay: p.delay + 's'
        }"
      ></div>
    </div>

    <!-- Lichtblitz -->
    <div class="flash"></div>

    <!-- Hauptinhalt -->
    <div class="content">
      <!-- Trophy / Skull Icon -->
      <div class="icon-container">
        <div v-if="winner === 'player'" class="trophy">🏆</div>
        <div v-else class="skull">💀</div>
      </div>

      <!-- Titel -->
      <h1 class="title">
        <span v-if="winner === 'player'" class="win-text">SIEG!</span>
        <span v-else class="lose-text">NIEDERLAGE</span>
      </h1>

      <!-- Score -->
      <div class="final-score">
        <div class="score-side">
          <span class="score">{{ playerScore }}</span>
          <span class="name">{{ playerName }}</span>
        </div>
        <div class="score-divider">:</div>
        <div class="score-side">
          <span class="score">{{ opponentScore }}</span>
          <span class="name">{{ opponentName }}</span>
        </div>
      </div>

      <!-- Untertitel -->
      <p class="subtitle">
        <span v-if="winner === 'player'">Gut gespielt, Champion!</span>
        <span v-else>Nächstes Mal klappt's!</span>
      </p>

      <!-- Button -->
      <button v-if="phase === 'done'" class="continue-btn" @click="emit('close')">
        Weiter
      </button>
    </div>

    <!-- Konfetti (nur bei Sieg) -->
    <div v-if="winner === 'player'" class="confetti-container">
      <div
        v-for="n in 30"
        :key="n"
        class="confetti"
        :style="{
          left: Math.random() * 100 + '%',
          animationDelay: Math.random() * 3 + 's',
          backgroundColor: getRandomColor(confettiColors)
        }"
      ></div>
    </div>

    <!-- Regen (nur bei Niederlage) -->
    <div v-if="winner === 'opponent'" class="rain-container">
      <div
        v-for="n in 40"
        :key="n"
        class="raindrop"
        :style="{
          left: Math.random() * 100 + '%',
          animationDelay: Math.random() * 2 + 's',
          animationDuration: (0.5 + Math.random() * 0.5) + 's'
        }"
      ></div>
    </div>
  </div>
</template>

<style scoped>
.game-end-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  overflow: hidden;
  margin: 0;
  padding: 0;
}


/* Lichtblitz */
.flash {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: white;
  opacity: 0;
  animation: flash 0.5s ease-out forwards;
  pointer-events: none;
}

@keyframes flash {
  0% { opacity: 0.8; }
  100% { opacity: 0; }
}

/* Partikel */
.particles {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  opacity: 0;
  animation: particleFly 3s ease-out infinite;
}

@keyframes particleFly {
  0% { transform: scale(0) translateY(0); opacity: 1; }
  100% { transform: scale(1) translateY(-200px); opacity: 0; }
}

/* Hauptinhalt */
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  z-index: 10;
}

.icon-container {
  animation: bounceIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
  opacity: 0;
}

.intro .icon-container {
  opacity: 0;
  transform: scale(0);
}

.reveal .icon-container,
.particles .icon-container,
.done .icon-container {
  opacity: 1;
  transform: scale(1);
}

@keyframes bounceIn {
  0% { transform: scale(0); opacity: 0; }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); opacity: 1; }
}

.trophy, .skull {
  font-size: 8rem;
  filter: drop-shadow(0 0 30px currentColor);
  animation: pulse 1.5s infinite alternate;
}

.trophy {
  color: gold;
}

.skull {
  color: #ff4444;
}

@keyframes pulse {
  from { transform: scale(1); }
  to { transform: scale(1.1); }
}

.title {
  margin: 20px 0;
  font-size: 4rem;
  text-transform: uppercase;
  letter-spacing: 10px;
  animation: titleSlide 0.5s ease-out 0.3s both;
}

@keyframes titleSlide {
  from { transform: translateY(50px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.win-text {
  color: #00ff00;
  text-shadow: 0 0 20px #00ff00, 0 0 40px #00ff00, 0 0 60px #00ff00;
}

.lose-text {
  color: #ff4444;
  text-shadow: 0 0 20px #ff4444, 0 0 40px #ff4444;
}

.final-score {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 30px;
  margin: 30px 0;
  animation: fadeIn 0.5s ease-out 0.6s both;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.score-side {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.score-side .score {
  font-size: 4rem;
  font-weight: bold;
  color: gold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
}

.score-side .name {
  color: #aaa;
  font-size: 1.2rem;
}

.score-divider {
  font-size: 4rem;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
}

.subtitle {
  color: #aaa;
  font-size: 1.4rem;
  margin-bottom: 30px;
  animation: fadeIn 0.5s ease-out 0.9s both;
}

.continue-btn {
  padding: 15px 50px;
  font-size: 1.3rem;
  background: linear-gradient(145deg, #1a1a2e, #16213e);
  border: 2px solid gold;
  color: white;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s;
  animation: fadeIn 0.5s ease-out 1.2s both;
}

.continue-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
}

/* Konfetti */
.confetti-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
}

.confetti {
  position: absolute;
  top: -20px;
  width: 10px;
  height: 20px;
  animation: confettiFall 4s linear infinite;
}

@keyframes confettiFall {
  0% { transform: translateY(0) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100vh) rotate(720deg); opacity: 0.7; }
}

/* Regen */
.rain-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
}

.raindrop {
  position: absolute;
  top: -50px;
  width: 2px;
  height: 30px;
  background: linear-gradient(transparent, #4488ff);
  animation: rainFall 1s linear infinite;
}

@keyframes rainFall {
  0% { transform: translateY(0); }
  100% { transform: translateY(100vh); }
}
</style>
