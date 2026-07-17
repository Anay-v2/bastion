import { Database, set, ref as dbref, get } from 'firebase/database'
import { World } from './world'

export async function attemptTick(db: Database, cu: string) {
  try {
    const t = (await get(dbref(db, 'world/lastTick'))).val()
    console.log((Date.now() - t) / (1000 * 60 * 15))
    if (Date.now() - t < 1000 * 60 * 15) return
    const l = (await get(dbref(db, 'lock'))).val()
    if (l.val != 'n' && Date.now() - l.last < 30 * 1000) return // Agar 30 s me update nahi hua to usko hata do
    await set(dbref(db, 'lock'), { val: cu, last: Date.now() })
    const w = new World((await get(dbref(db, 'world'))).val())
    const evs = [...(w.tick() || []), ...((await get(dbref(db, 'prevents'))).val() || [])]
    console.log(evs)
    await set(dbref(db, 'prevents'), JSON.parse(JSON.stringify(evs)))
    console.log('TICK HO GAYA')
    await set(
      dbref(db, 'world'),
      JSON.parse(
        JSON.stringify({
          lastTick: w.lastTick,
          time: w.time,
          env: w.env,
          infra: w.infra,
          resources: w.resources,
          curEvent: w.curEvent,
          prevEvent: w.prevEvent,
          colony: w.colony,
          people: w.people,
        }),
      ),
    )
    await set(dbref(db, 'lock'), { val: 'n', last: 0 })
    return w
  } catch (e) {
    console.error(e)
    return
  }
}
