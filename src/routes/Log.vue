<script setup lang="ts">
import { useWorldStore } from '@/stores/world'
import { Beef, CirclePile, Cog, Droplet, Pill, Swords } from '@lucide/vue'
import { computed } from 'vue'

const world = useWorldStore()

const prevs = computed(() => world.prevents.sort((x, y) => (x.d > y.d ? -1 : x.d < y.d ? 1 : 0)))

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
    <h1 class="text-4xl text-primary font-extrabold mb-2.5">Event Log</h1>
    <p v-for="prev in prevs" class="text-primary">
      [<span class="text-primary"
        >{{ 360 * (world.world?.time.year || 0) + (world.world?.time.day || 0) - prev.d || ''
        }}{{
          360 * (world.world?.time.year || 0) + (world.world?.time.day || 0) - prev.d == 0
            ? 'Today'
            : 360 * (world.world?.time.year || 0) + (world.world?.time.day || 0) - prev.d == 1
              ? ' Day Ago'
              : ' Days Ago'
        }}</span
      >]
      <span class="text-primary">{{
        {
          Radioactive: 'Radioactive Damage',
          Power: 'Power Outage',
          Water: 'Water Leak',
          SHorde: 'Small Horde',
          LHorde: 'Large Horde',
          Disease: 'Disease Outbreak',
          Food: 'Food Shortage',
        }[prev.ev.type as 'Power']
      }}</span>
    </p>
  </div>
</template>
