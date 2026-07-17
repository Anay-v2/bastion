import { rng, lerp, clamp, weightedRandom } from '@/utils/rng'
import type {
  Direction8,
  EnvironmentState,
  Facility,
  InfrastructureState,
  RandomEvent,
  Resource,
  ResourceState,
  Season,
  TimeState,
  Weather,
  EventType,
  Person,
  ColonyState,
  Job,
} from './types'
import { getRandomPeople, randomBanda } from './random_people'

const rand = (min: number, max: number) => min + (max - min) * Math.random()
function updateEnvironment(prev: EnvironmentState, season: Season): EnvironmentState {
  //? Drift
  const seasonTarget = {
    Spring: 20,
    Summer: 34,
    Autumn: 16,
    Winter: 8,
  }
  let temp = prev.temp + (seasonTarget[season] - prev.temp) * 0.2
  temp = clamp(temp + rand(-2, 2), -20, 50)
  let humidity = clamp(prev.humidity + rand(-8, 8), 0, 100)
  let wind = clamp(prev.wind + rand(-6, 6), 0, 120)
  let windDir = (['N', 'S', 'E', 'W', ''][Math.floor(rand(0, 4))] ||
    '' + ['N', 'S', 'E', 'W'][Math.floor(rand(0, 3))] ||
    'N') as Direction8
  let rad = clamp(prev.rad + rand(-0.02, 0.02), 0, 1)
  let aqi = clamp(prev.aqi + rand(-8, 8), 0, 500)
  //? Relationships
  if (humidity > 80) temp -= rand(0, 2)
  if (temp > 35) humidity -= rand(2, 5)
  if (wind > 35) aqi -= rand(5, 20)
  if (humidity > 85) aqi -= rand(0, 8)
  humidity = clamp(humidity, 0, 100)
  aqi = clamp(aqi, 0, 500)
  //? Weather Conditions
  let weather: Weather
  if (rad > 0.8) weather = 'Ashfall'
  else if (humidity > 90 && wind > 45) weather = 'Thunderstorm'
  else if (humidity > 90) weather = 'Heavy Rain'
  else if (humidity > 75) weather = 'Light Rain'
  else if (humidity > 60) weather = 'Overcast'
  else if (wind > 55) weather = 'Windy'
  else weather = 'Clear'
  //? Visibility Conditions
  let vis = 100
  switch (weather) {
    case 'Overcast':
      vis -= 10
      break
    case 'Light Rain':
      vis -= 25
      break
    case 'Heavy Rain':
      vis -= 50
      break
    case 'Thunderstorm':
      vis -= 65
      break
    case 'Ashfall':
      vis -= 40
      break
  }
  vis -= Math.max(0, (aqi - 100) / 8)
  vis = clamp(vis, 5, 100)
  //? Threat Modifier
  let threatModifier = 1
  if (weather === 'Heavy Rain') threatModifier += 0.2
  if (weather === 'Thunderstorm') threatModifier += 0.25
  if (weather === 'Ashfall') threatModifier += 0.4
  if (vis < 40) threatModifier += 0.2
  if (wind > 60) threatModifier += 0.1
  return {
    weather,
    temp,
    vis,
    wind,
    windDir,
    humidity,
    aqi,
    rad,
    threatModifier,
  }
}

function generateRandomEvent(
  env: EnvironmentState,
  infra: InfrastructureState,
  time: TimeState,
): RandomEvent | null {
  if (env.weather == 'Ashfall') {
    return {
      type: 'Radioactive',
      IEffects: {
        water: { quality: -0.4 },
      },
    }
  }
  if (Math.random() > 0.02) return null
  const weights = {
    Power:
      8 +
      (env.weather == 'Heavy Rain' ? 4 : env.weather == 'Thunderstorm' ? 8 : 0) +
      (infra.power.health < 50 ? (100 - infra.power.health) * 0.1 : 0),
    Water: 8 + (infra.water.health < 50 ? (100 - infra.water.health) * 0.1 : 0),
    Disease: 6,
    SHorde:
      3 +
      (env.vis < 40 ? 4 : 0) +
      (time.time == 'Night' ? 4 : 0) +
      (infra.defence.efficiency < 50 ? 4 : 0),
    LHorde:
      1 +
      (env.vis < 40 ? 4 : 0) +
      (time.time == 'Night' ? 4 : 0) +
      (infra.defence.efficiency < 50 ? 4 : 0),
  }
  const event = weightedRandom(weights)
  if (!event) return null
  // @ts-ignore
  return {
    Power: {
      type: 'Power',
      IEffects: {
        power: { output: -100 },
      },
    },
    Water: {
      type: 'Water',
      IEffects: {
        power: { output: -100 },
      },
      REffects: {
        water: { current: -2000 },
      },
    },
    Food: {
      type: 'Food',
      REffects: {
        food: { current: -2000 },
      },
    },
    Disease: {
      type: 'Disease',
      REffects: {
        medicine: {
          consumption: 10,
        },
      },
    },
    LHorde: {
      type: 'LHorde',
      REffects: {
        ammo: {
          consumption: 5000,
        },
      },
    },
    SHorde: {
      type: 'SHorde',
      REffects: {
        ammo: {
          consumption: 2500,
        },
      },
    },
  }[event]
}

function applyEffects(state: any, effects: any): void {
  for (const key in effects) {
    const value = effects[key]
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      applyEffects(state[key], value)
    } else if (typeof value === 'number') {
      state[key] += value
    } else {
      state[key] = value
    }
  }
}

function updatePeople(
  prev: Person[],
  event: RandomEvent | null,
  infra: InfrastructureState,
): Person[] {
  const n = structuredClone(prev)
  for (let p of n) {
    if (!p.alive || !p.prog) continue
    if (p.injured && p.infected) p.alive = false
    else if (p.injured || p.infected) {
      if (p.for > 5) {
        p.injured = false
        p.infected = false
      } else {
        if (Math.random() > 0.85 + infra.medical.health * 0.001)
          p.alive = false // Mar gaya
        else p.for++
      }
    } else {
      if (event) {
        if (event.type == 'Disease' && Math.random() > 0.95) p.infected = true
        if (
          (event.type == 'SHorde' && Math.random() > 0.95) ||
          (event.type == 'LHorde' && Math.random() > 0.9)
        )
          p.injured = true
      }
    }
  }
  if (n.filter((a) => a.alive && a.prog).length < 480) {
    for (let i = 0; i < 10; i++) {
      n.push(randomBanda('Unemployed'))
    }
  }
  ;['Power', 'Comms', 'Defence', 'Medical', 'Water'].forEach((v) => {
    const no = n.filter((x) => x.alive && x.prog && x.work == v).length
    const k = v == 'Defence' || v == 'Medical' ? 50 : 20
    if (no < k) {
      {
        for (let i = 0; i < (k - no) / 2; i++) {
          // @ts-ignore
          n.push(randomBanda(v))
        }
      }
    }
  })
  n.push()
  return n
}

function updateInfra(
  prev: InfrastructureState,
  event: RandomEvent | null,
  pevent: RandomEvent | null,
  people: Person[],
): InfrastructureState {
  // Drift
  const n = structuredClone(prev)
  if (pevent?.type == 'Power') {
    n.power.output = 1000
  } else if (pevent?.type == 'Water') {
    n.water.output = 100
  }
  for (let f of Object.keys(n)) {
    // @ts-ignore
    const t = n[f] as Facility
    t.health = clamp(t.health + rand(-2, 2), 0, 100)
    t.efficiency = clamp(t.efficiency + rand(-0.02, 0.02), 0, 1)
    t.workersAssigned = 0
    if (t.efficiency < 0.15) t.efficiency = 0.6
    if (t.health < 15) t.health = 60
    if (t.health < 20 || t.efficiency < 0.2) t.status = 'Offline'
    else if (t.health < 50 || t.efficiency < 0.5) t.status = 'Damaged'
    else t.status = 'Operational'
  }
  n.water.output = clamp(n.water.output + rand(-2, 2), 0, 100)
  n.power.output = clamp(n.power.output + rand(-20, 20), 0, 1000)
  n.water.quality = clamp(n.water.quality + rand(-0.02, 0.02), 0, 1)
  if (event) {
    if (event.type == 'Power') n.power.output = 0
    if (event.type == 'Water') n.water.output = 0
  }
  if (n.power.output < Object.values(n).reduce((x, y) => y + x.powerRequired, 0)) {
    // Gadbad ho gayi
    n.comms.status = 'Offline'
    n.defence.status = 'Offline'
    n.medical.status = 'Offline'
    n.power.status = 'Offline'
    n.water.status = 'Offline'
  }
  if (n.water.output < 20 || n.water.quality < 0.2) {
    n.water.status = 'Offline'
  } else if (n.water.output < 50 || n.water.quality < 0.5) {
    n.water.status = 'Damaged'
  }
  for (let p of people) {
    // @ts-ignore
    if (p.work !== 'Unemployed' && p.alive && p.prog) n[p.work.toLowerCase()].workersAssigned += 1
  }
  return n
}

function updateResources(
  prev: ResourceState,
  infra: InfrastructureState,
  time: TimeState,
  event: RandomEvent | null,
): ResourceState {
  const n = structuredClone(prev)
  n.water.production = Math.round(infra.water.output)
  if (event) {
    applyEffects(n, event.REffects)
  } else {
    // Reset
    n.medicine.consumption = 1
    n.ammo.consumption = 0
  }
  for (let f of Object.keys(n)) {
    // @ts-ignore
    const t = n[f] as Resource
    t.current += clamp(t.production - t.consumption, 0, t.capacity)
  }
  // Randicity
  n.food.current -= time.season == 'Summer' ? 8 : 3
  // Expire
  n.medicine.current -= Math.random() > 0.66 ? 1 : 0
  return n
}

function updateColony(
  people: Person[],
  infra: InfrastructureState,
  resources: ResourceState,
): ColonyState {
  const population = people.filter((x) => x.alive).length
  const infected = people.filter((x) => x.infected && x.alive).length
  const inj = people.filter((x) => x.injured && x.alive).length
  let morale = 100
  morale -= (100 - infra.power.health) * 0.1
  morale -= (100 - infra.water.health) * 0.08
  morale -= (100 - infra.defence.health) * 0.12
  morale -= (100 - infra.comms.health) * 0.05
  morale -= inj * 0.5
  morale -= infected * 1.0
  morale = clamp(Math.round(morale), 0, 100)
  let status = 'Stable'
  if (morale < 20 || infra.defence.health < 25 || infra.power.health < 20) status = 'Critical'
  if (morale < 40 || infra.defence.health < 50 || infra.power.health < 40) status = 'Alert'
  return {
    population,
    infected,
    morale,
    // @ts-ignore
    status,
  }
}

export class World {
  public lastTick: number
  public time: TimeState
  public env: EnvironmentState
  public infra: InfrastructureState
  public resources: ResourceState
  public curEvent: RandomEvent | null
  public prevEvent: RandomEvent | null
  public people: Person[]
  public colony: ColonyState
  constructor(world: World) {
    this.lastTick = world.lastTick
    this.time = world.time
    this.env = world.env
    this.infra = world.infra
    this.resources = world.resources
    this.curEvent = world.curEvent
    this.prevEvent = world.prevEvent
    this.people = world.people
    this.colony = world.colony
  }
  public tick() {
    const no = Math.floor((Date.now() - this.lastTick) / (1000 * 60 * 15)) // every 15 mins
    console.log(no + ' TICK KARNE HAI')
    const evs = []
    for (let i = 0; i < no; i++) {
      //? TICK
      let minutes =
        this.time.year * 518400 +
        this.time.day * 1440 +
        this.time.hour * 60 +
        this.time.minute +
        150
      this.time.year = Math.floor(minutes / 518400)
      this.time.day = Math.floor(minutes / 1440) % 360
      this.time.hour = Math.floor(minutes / 60) % 24
      this.time.minute = minutes % 60
      this.time.season =
        this.time.day <= 90
          ? 'Spring'
          : this.time.day <= 180
            ? 'Summer'
            : this.time.day <= 270
              ? 'Autumn'
              : 'Winter'
      this.time.time =
        this.time.hour < 5
          ? 'Night'
          : this.time.hour < 6
            ? 'Dawn'
            : this.time.hour < 12
              ? 'Morning'
              : this.time.hour < 19
                ? 'Afternoon'
                : this.time.hour < 20
                  ? 'Evening'
                  : 'Night'
      this.env = updateEnvironment(this.env, this.time.season)
      this.prevEvent = this.curEvent
      this.curEvent = generateRandomEvent(this.env, this.infra, this.time)
      if (this.curEvent) evs.push({ ev: this.curEvent, d: this.time.year * 360 + this.time.day })
      this.people = updatePeople(this.people, this.curEvent, this.infra)
      this.infra = updateInfra(this.infra, this.curEvent, this.prevEvent, this.people)
      this.resources = updateResources(this.resources, this.infra, this.time, this.curEvent)
      this.colony = updateColony(this.people, this.infra, this.resources)
    }
    this.lastTick = Date.now()
    return evs
  }
}
