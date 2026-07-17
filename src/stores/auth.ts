import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { auth } from '@/utils/db'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    ready: false,
  }),

  actions: {
    initialize() {
      return new Promise((resolve) => {
        onAuthStateChanged(auth, (user) => {
          this.user = user
          this.ready = true
          resolve(null)
        })
      })
    },
  },
})
