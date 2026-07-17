<script setup lang="ts">
import { useWorldStore } from '@/stores/world'
import { Beef, CirclePile, Cog, Droplet, Pill, Swords } from '@lucide/vue'
import Loader from '@/components/Loader.vue'

const world = useWorldStore()

const icons = {
  ammo: Swords,
  food: Beef,
  water: Droplet,
  medicine: Pill,
  buildingMaterials: CirclePile,
  spareParts: Cog,
}
</script>

<template>
  <Loader v-if="world.loading" />
  <div class="pl-5">
    <h1 class="text-4xl text-primary font-extrabold mb-2.5">Resources</h1>
    <div class="grid grid-rows-2 grid-cols-3 gap-[2vh]">
      <div
        class="w-[25vw] flex flex-col items-center justify-center h-[40vh]"
        v-for="(v, k) in world.world?.resources"
      >
        <!-- DPS VK REFERENCE -->
        <component :is="icons[k]" class="w-[20%] h-full max-lg:hidden stroke-primary" />
        <h3 class="text-2xl text-primary underline font-medium max-lg:text-base">
          {{
            {
              ammo: 'Ammunition',
              food: 'Food',
              water: 'Water',
              medicine: 'Medicines',
              buildingMaterials: 'Building Materials',
              spareParts: 'Spare Parts',
            }[k]
          }}
        </h3>
        <h5 class="text-lg text-primary">
          <span class="font-medium mr-2">Current:</span>{{ v.current }} units
        </h5>
        <h5 class="text-lg text-primary">
          <span class="font-medium mr-2">Consumption:</span>{{ v.consumption }} units
        </h5>
        <h5 class="text-lg text-primary">
          <span class="font-medium mr-2">Production:</span>{{ v.production }} units
        </h5>
        <h5 class="text-lg text-primary">
          <span class="font-medium mr-2">Days Left:</span
          >{{ v.consumption == 0 ? '-' : Math.floor(v.current / v.consumption) }}
        </h5>
      </div>
    </div>
  </div>
</template>
