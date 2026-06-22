<template>
  <div class="app-shell">
    <AppHeader
      :show-nav="currentView !== 'home'"
      :module-title="currentModuleTitle"
      @back="goHome"
    />

    <main class="app-main">
      <HomeScreen
        v-if="currentView === 'home'"
        :completed="completedModules"
        @select="openModule"
      />

      <component
        v-else
        :is="activeGame"
        @back="goHome"
        @complete="completeModule"
      />
    </main>

    <AppFooter />
  </div>
</template>

<script>
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import HomeScreen from './components/HomeScreen.vue'
import CellExplorer from './components/games/CellExplorer.vue'
import OriginTimeline from './components/games/OriginTimeline.vue'
import CellTheoryQuiz from './components/games/CellTheoryQuiz.vue'
import CellTypesGame from './components/games/CellTypesGame.vue'
import MembraneTransport from './components/games/MembraneTransport.vue'
import DnaChromosomes from './components/games/DnaChromosomes.vue'
import MicroscopeLab from './components/games/MicroscopeLab.vue'
import DnaRnaQuiz from './components/games/DnaRnaQuiz.vue'
import { modules } from './data/modules'

const STORAGE_KEY = 'celula-progress'

const gameMap = {
  celula: CellExplorer,
  origen: OriginTimeline,
  teoria: CellTheoryQuiz,
  tipos: CellTypesGame,
  membrana: MembraneTransport,
  adn: DnaChromosomes,
  laboratorio: MicroscopeLab,
  arn: DnaRnaQuiz
}

export default {
  name: 'App',
  components: {
    AppHeader,
    AppFooter,
    HomeScreen,
    CellExplorer,
    OriginTimeline,
    CellTheoryQuiz,
    CellTypesGame,
    MembraneTransport,
    DnaChromosomes,
    MicroscopeLab,
    DnaRnaQuiz
  },
  data() {
    return {
      currentView: 'home',
      completedModules: this.loadProgress()
    }
  },
  computed: {
    activeGame() {
      return gameMap[this.currentView] || null
    },
    currentModuleTitle() {
      const mod = modules.find(m => m.id === this.currentView)
      return mod ? mod.title : ''
    }
  },
  methods: {
    loadProgress() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY)
        return saved ? JSON.parse(saved) : []
      } catch {
        return []
      }
    },
    saveProgress() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.completedModules))
    },
    openModule(id) {
      this.currentView = id
      window.scrollTo(0, 0)
    },
    goHome() {
      this.currentView = 'home'
      window.scrollTo(0, 0)
    },
    completeModule() {
      if (!this.completedModules.includes(this.currentView)) {
        this.completedModules.push(this.currentView)
        this.saveProgress()
      }
      this.goHome()
    }
  }
}
</script>
