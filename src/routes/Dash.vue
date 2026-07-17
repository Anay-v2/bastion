<script setup lang="ts">
import router from '@/router'
import { useWorldStore } from '@/stores/world'
import { World } from '@/utils/world'
import {
  Sun,
  Cloud,
  Thermometer,
  CloudRain,
  CloudLightning,
  Wind,
  Radiation,
  Eye,
  Users,
  Drumstick,
  Zap,
  Droplet,
} from '@lucide/vue'
import { computed, onMounted, ref } from 'vue'
import Loader from '@/components/Loader.vue'

const world = useWorldStore()
const trunc_prevs = computed(() => {
  const h = world.prevents.filter((_, i) => i >= world.prevents.length - 5)
  h.reverse()
  return h
})
</script>

<template>
  <Loader v-if="world.loading" />
  <div class="pl-5">
    <h1 class="text-4xl text-primary font-extrabold">Dashboard</h1>
    <h2 class="text-2xl text-primary font-bold">Weather Conditions</h2>
    <div
      class="grid grid-cols-6 max-sm:grid-cols-1 max-sm:grid-rows-6 w-[90vw] md:h-[14vh] gap-[2vw] mt-[2vh]"
    >
      <div class="w-full h-[14vh] flex flex-col items-center">
        <span class="flex items-center w-full h-full justify-center gap-[1vw]">
          <Sun
            class="w-[20%] h-full max-lg:hidden stroke-primary"
            v-if="world.world?.env.weather == 'Clear'"
          />
          <Wind
            class="w-[20%] h-full max-lg:hidden stroke-primary"
            v-if="world.world?.env.weather == 'Windy'"
          />
          <Cloud
            class="w-[20%] h-full max-lg:hidden stroke-primary"
            v-if="world.world?.env.weather == 'Overcast'"
          />
          <CloudRain
            class="w-[20%] h-full max-lg:hidden stroke-primary"
            v-if="['Light Rain', 'Heavy Rain'].includes(world.world?.env.weather || '')"
          />
          <CloudLightning
            class="w-[20%] h-full max-lg:hidden stroke-primary"
            v-if="world.world?.env.weather == 'Thunderstorm'"
          />
          <Radiation
            class="w-[20%] h-full max-lg:hidden stroke-primary"
            v-if="world.world?.env.weather == 'Ashfall'"
          />
          <div class="h-full flex flex-col justify-center items-center">
            <h3 class="text-lg text-primary font-medium max-lg:text-base">Weather</h3>
            <p class="text-xl max-lg:text-lg text-primary">
              {{ world.world?.env.weather }}
            </p>
          </div>
        </span>
      </div>
      <div class="w-full h-[14vh] flex flex-col items-center">
        <span class="flex items-center w-full h-full justify-center gap-[1vw]"
          ><Thermometer class="stroke-primary w-[20%] h-full max-lg:hidden" />
          <div class="h-full flex flex-col justify-center items-center">
            <h3 class="text-lg text-primary font-medium max-lg:text-base">Temperature</h3>
            <p class="text-xl max-lg:text-lg text-primary">
              {{ Math.floor(world.world?.env.temp || 18) }}°C
            </p>
          </div>
        </span>
      </div>
      <div class="w-full h-[14vh] flex flex-col items-center">
        <span class="flex items-center w-full h-full justify-center gap-[1vw]"
          ><Wind class="stroke-primary w-[20%] h-full max-lg:hidden" />
          <div class="h-full flex flex-col justify-center items-center">
            <h3 class="text-lg text-primary font-medium max-lg:text-base">Wind</h3>
            <p class="text-xl max-lg:text-lg text-primary">
              {{ Math.floor(world.world?.env.wind || 0) }} km/h {{ world.world?.env.windDir }}
            </p>
          </div></span
        >
      </div>
      <div class="w-full h-[14vh] flex flex-col items-center">
        <span class="flex items-center w-full h-full justify-center gap-[1vw]"
          ><Eye class="stroke-primary w-[20%] h-full max-lg:hidden" />
          <div class="h-full flex flex-col justify-center items-center">
            <h3 class="text-lg text-primary font-medium max-lg:text-base">Visibility</h3>
            <p class="text-xl max-lg:text-lg text-primary">
              {{ Math.floor(world.world?.env.vis || 100) }}%
            </p>
          </div></span
        >
      </div>
      <div class="w-full h-[14vh] flex flex-col items-center">
        <span class="flex items-center w-full h-full justify-center gap-[1vw]">
          <div class="h-full flex flex-col justify-center items-center">
            <h3 class="text-lg text-primary font-medium max-lg:text-base">Air Quality</h3>
            <p class="text-xl max-lg:text-lg text-primary">
              {{
                (world.world?.env.aqi || 75) < 50
                  ? 'Good'
                  : (world.world?.env.aqi || 75) < 100
                    ? 'Moderate'
                    : (world.world?.env.aqi || 75) < 200
                      ? 'Unhealthy'
                      : (world.world?.env.aqi || 75) < 300
                        ? 'Very Unhealthy'
                        : 'Hazardous'
              }}
              ({{ Math.floor(world.world?.env.aqi || 75) }})
            </p>
          </div></span
        >
      </div>
      <div class="w-full h-[14vh] flex flex-col items-center">
        <span class="flex items-center w-full h-full justify-center gap-[1vw]">
          <Droplet class="stroke-primary w-[20%] h-full max-lg:hidden" />
          <div class="h-full flex flex-col justify-center items-center">
            <h3 class="text-lg text-primary font-medium max-lg:text-base">Humidity</h3>
            <p class="text-xl max-lg:text-lg text-primary">
              {{ Math.floor(world.world?.env.humidity || 60) }}%
            </p>
          </div></span
        >
      </div>
    </div>
    <h2 class="text-2xl text-primary font-bold mt-[3vh]">Resources</h2>
    <div
      class="grid grid-cols-6 max-sm:grid-cols-1 max-sm:grid-rows-6 w-[90vw] md:h-[14vh] gap-[2vw] mt-[2vh]"
    >
      <div class="w-full h-[14vh] flex flex-col items-center">
        <span class="flex items-center w-full h-full justify-center gap-[1vw]">
          <Users class="w-[20%] h-full max-lg:hidden stroke-primary" />
          <div class="h-full flex flex-col justify-center items-center">
            <h3 class="text-lg text-primary font-medium max-lg:text-base">Population</h3>
            <p class="text-xl max-lg:text-lg text-primary">
              {{ world.world?.colony.population }}
            </p>
          </div>
        </span>
      </div>
      <div class="w-full h-[14vh] flex flex-col items-center">
        <span class="flex items-center w-full h-full justify-center gap-[1vw]"
          ><Drumstick class="stroke-primary w-[20%] h-full max-lg:hidden" />
          <div class="h-full flex flex-col justify-center items-center">
            <h3 class="text-lg text-primary font-medium max-lg:text-base">Food</h3>
            <p class="text-xl max-lg:text-lg text-primary">
              {{
                Math.floor(
                  (world.world?.resources.food.current || 1) /
                    (world.world?.resources.food.consumption || 1),
                )
              }}
              days
            </p>
          </div>
        </span>
      </div>
      <div class="w-full h-[14vh] flex flex-col items-center">
        <span class="flex items-center w-full h-full justify-center gap-[1vw]"
          ><Zap class="stroke-primary w-[20%] h-full max-lg:hidden" />
          <div class="h-full flex flex-col justify-center items-center">
            <h3 class="text-lg text-primary font-medium max-lg:text-base">Power</h3>
            <p class="text-xl max-lg:text-lg text-primary">
              {{ Math.floor(world.world?.infra.power.health || 60) }}%
            </p>
          </div></span
        >
      </div>
      <div class="w-full h-[14vh] flex flex-col items-center">
        <span class="flex items-center w-full h-full justify-center gap-[1vw]"
          ><Droplet class="stroke-primary w-[20%] h-full max-lg:hidden" />
          <div class="h-full flex flex-col justify-center items-center">
            <h3 class="text-lg text-primary font-medium max-lg:text-base">Water</h3>
            <p class="text-xl max-lg:text-lg text-primary">
              {{ Math.floor(world.world?.infra.water.health || 60) }}%
            </p>
          </div></span
        >
      </div>
      <div class="w-full h-[14vh] flex flex-col items-center">
        <span class="flex items-center w-full h-full justify-center gap-[1vw]">
          <div class="h-full flex flex-col justify-center items-center">
            <h3 class="text-lg text-primary font-medium max-lg:text-base">Threat Level</h3>
            <p class="text-xl max-lg:text-lg text-primary">
              {{ Math.floor((world.world?.env.threatModifier || 0) * 100 - 100) }}%
            </p>
          </div></span
        >
      </div>
      <div class="w-full h-[14vh] flex flex-col items-center">
        <span class="flex items-center w-full h-full justify-center gap-[1vw]">
          <div class="h-full flex flex-col justify-center items-center">
            <h3 class="text-lg text-primary font-medium max-lg:text-base">Condition</h3>
            <p class="text-xl max-lg:text-lg text-primary">
              {{ world.world?.colony.status }}
            </p>
          </div></span
        >
      </div>
    </div>
    <h2 class="text-2xl text-primary font-bold mb-5">Recent Threats</h2>
    <p v-for="prev in trunc_prevs">
      <span class="text-primary font-bold"
        >{{
          {
            Radioactive: 'Radioactive Damage',
            Power: 'Power Outage',
            Water: 'Water Leak',
            SHorde: 'Small Horde',
            LHorde: 'Large Horde',
            Disease: 'Disease Outbreak',
            Food: 'Food Shortage',
          }[prev.ev.type as 'Power']
        }}:</span
      >
      <span class="text-primary ml-5"
        >{{ 360 * (world.world?.time.year || 0) + (world.world?.time.day || 0) - prev.d || '' }}
        {{
          360 * (world.world?.time.year || 0) + (world.world?.time.day || 0) - prev.d == 0
            ? 'Today'
            : 360 * (world.world?.time.year || 0) + (world.world?.time.day || 0) - prev.d == 1
              ? 'Day Ago'
              : 'Days Ago'
        }}</span
      >
    </p>
  </div>
  <Notif />
</template>
