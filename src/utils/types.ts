export interface DBUser {
  name: string
  email: string
}

export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter'
export type Time = 'Dawn' | 'Morning' | 'Afternoon' | 'Evening' | 'Night'

export interface TimeState {
  year: number
  day: number
  hour: number
  minute: number
  season: Season
  time: Time
}

export type Weather =
  | 'Clear'
  | 'Windy'
  | 'Overcast'
  | 'Light Rain'
  | 'Heavy Rain'
  | 'Thunderstorm'
  | 'Ashfall'
export type Direction8 = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW'
export interface EnvironmentState {
  weather: Weather
  temp: number
  vis: number
  wind: number
  windDir: Direction8
  humidity: number
  aqi: number
  rad: number
  threatModifier: number
}
export interface ColonyState {
  population: number
  morale: number
  infected: number
  status: 'Stable' | 'Alert' | 'Critical'
}
export type Job = 'Power' | 'Water' | 'Comms' | 'Defence' | 'Medical' | 'Unemployed' // Guess which one i am
export interface Person {
  name: string
  age: number //! Age is just a number
  gender: 'm' | 'f'
  work: Job
  infected: boolean
  injured: boolean
  for: number
  alive: boolean
  prog: boolean
}
export interface ResourceState {
  food: Resource
  water: Resource
  medicine: Resource
  ammo: Resource
  buildingMaterials: Resource
  spareParts: Resource
}
export interface Resource {
  current: number
  consumption: number
  production: number
  capacity: number
}
export interface InfrastructureState {
  power: PowerInfrastructure
  water: WaterInfrastructure
  comms: Facility
  defence: Facility
  medical: Facility
}
export interface Facility {
  status: 'Operational' | 'Damaged' | 'Offline'
  health: number // 0-100
  efficiency: number // 0-1
  powerRequired: number
  workersAssigned: number
}
export interface PowerInfrastructure extends Facility {
  output: number
}
export interface WaterInfrastructure extends Facility {
  output: number
  quality: number
}
type DeepPartial<T> = T extends Function
  ? T
  : T extends object
    ? {
        [K in keyof T]?: DeepPartial<T[K]>
      }
    : T
export type EventType = 'Radioactive' | 'Power' | 'Water' | 'SHorde' | 'LHorde' | 'Disease' | 'Food'
export interface RandomEvent {
  type: EventType
  REffects?: DeepPartial<ResourceState>
  IEffects?: DeepPartial<InfrastructureState>
  CEffects?: DeepPartial<ColonyState>
}
