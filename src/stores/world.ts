import { auth, db } from '@/utils/db'
import { attemptTick } from '@/utils/lock_handler'
import type { RandomEvent } from '@/utils/types'
import type { World } from '@/utils/world'
import { onValue, ref as dbref } from 'firebase/database'
import { defineStore } from 'pinia'

export const useWorldStore = defineStore('world', {
  state: () => ({
    world: null as World | null,
    prevents: [] as { ev: RandomEvent; d: number }[],
    loading: true,
  }),

  actions: {
    listen() {
      onValue(dbref(db, 'world'), (snapshot) => {
        this.world = snapshot.val()
        this.loading = false
      })
      onValue(dbref(db, 'prevents'), (snapshot) => {
        this.prevents = snapshot.val()
      })
    },
    startTickLoop() {
      setInterval(async () => {
        if (auth.currentUser && Date.now() - (this.world?.lastTick || 0) > 15 * 60 * 1000) {
          this.loading = true
          await attemptTick(db, auth.currentUser.uid)
          this.loading = false
        }
      }, 5000)
    },
  },
})
