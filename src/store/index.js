import { createPinia } from 'pinia'
import { defineStore } from 'pinia'

const pinia = createPinia()
export default pinia

export const usePomodoroStore = defineStore('pomodoro', {
  state: () => ({
    totalEstudadoHoje: 0,
  }),
  actions: {
    adicionar(minutos) {
      this.totalEstudadoHoje += minutos
    }
  }
})
