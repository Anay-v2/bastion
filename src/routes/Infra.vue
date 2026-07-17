<script setup lang="ts">
import { useWorldStore } from '@/stores/world'
import { Droplet, Hospital, Swords, Wifi, Zap } from '@lucide/vue'
import Loader from '@/components/Loader.vue'

const world = useWorldStore()

const icons = {
  power: Zap,
  water: Droplet,
  comms: Wifi,
  defence: Swords,
  medical: Hospital,
}
</script>

<template>
  <Loader v-if="world.loading" />
  <div class="pl-5">
    <h1 class="text-4xl text-primary font-extrabold mb-2.5">Infrastructure</h1>
    <div class="grid grid-rows-2 grid-cols-3 gap-[2vh]">
      <div
        class="w-[25vw] flex flex-col items-center justify-center h-[40vh]"
        v-for="(v, k) in world.world?.infra"
      >
        <!-- DPS VK REFERENCE -->
        <component :is="icons[k]" class="w-[20%] h-full max-lg:hidden stroke-primary" />
        <h3 class="text-2xl text-primary underline font-medium max-lg:text-base">
          {{
            {
              power: 'Power',
              water: 'Water',
              medical: 'Medical',
              comms: 'Comms',
              defence: 'Defence',
            }[k]
          }}
        </h3>
        <h5 class="text-lg text-primary">
          <span class="font-medium mr-2">Status:</span>{{ v.status }}
        </h5>
        <h5 class="text-lg text-primary">
          <span class="font-medium mr-2">Health:</span>{{ Math.floor(v.health) }}%
        </h5>
        <h5 class="text-lg text-primary">
          <span class="font-medium mr-2">Efficiency:</span>{{ Math.floor(v.efficiency * 100) }}%
        </h5>
        <h5 class="text-lg text-primary">
          <span class="font-medium mr-2">Workers:</span>{{ Math.floor(v.workersAssigned) }}
        </h5>
        <h5 class="text-lg text-primary" v-if="k == 'water' || k == 'power'">
          <span class="font-medium mr-2">Output:</span>{{ Math.floor(v.output) }} units
        </h5>
        <h5 class="text-lg text-primary" v-if="k == 'water'">
          <span class="font-medium mr-2">Quality:</span>{{ Math.floor(v.quality * 100) }}%
        </h5>
      </div>
    </div>
  </div>
</template>
