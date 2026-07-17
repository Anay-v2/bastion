<script setup lang="ts">
import { useWorldStore } from '@/stores/world'
import { computed, ref } from 'vue'
import Loader from '@/components/Loader.vue'

const world = useWorldStore()
const search = ref('')
const sort = ref('name')
const order = ref('a')
const ppl = computed(() =>
  world.world?.people
    .filter((x) => x.name.toLowerCase().includes(search.value.toLowerCase()))
    .sort((x, y) => {
      if (x[sort.value] > y[sort.value]) return order.value == 'a' ? 1 : -1
      if (x[sort.value] < y[sort.value]) return order.value == 'a' ? -1 : 1
      return 0
    }),
)
</script>
<template>
  <Loader v-if="world.loading" />
  <div class="pl-5">
    <h1 class="text-4xl text-primary font-extrabold mb-2.5">Registry</h1>
    <div class="flex gap-[5vw] mb-2.5">
      <input
        class="border-primary border-2 text-primary w-[20vw] h-[5vh] outline-none!"
        type="text"
        placeholder="Search"
        v-model="search"
      />
      <select
        class="border-primary border-2 text-primary w-[20vw] h-[5vh] outline-none!"
        placeholder="Sort By"
        v-model="sort"
      >
        <option value="name">Name</option>
        <option value="age">Age</option>
        <option value="work">Job</option>
        <option value="infected">Infected</option>
        <option value="injured">Injured</option>
        <option value="alive">Alive</option>
      </select>
      <select
        class="border-primary border-2 text-primary w-[20vw] h-[5vh] outline-none!"
        placeholder="Sort Order"
        v-model="order"
      >
        <option value="a">Ascending</option>
        <option value="d">Descending</option>
      </select>
    </div>
    <table class="border border-primary text-primary">
      <tr class="border border-primary">
        <td class="border border-primary font-bold w-[13vw] text-center">Name</td>
        <td class="border border-primary font-bold w-[13vw] text-center">Age</td>
        <td class="border border-primary font-bold w-[13vw] text-center">Gender</td>
        <td class="border border-primary font-bold w-[13vw] text-center">Job</td>
        <td class="border border-primary font-bold w-[13vw] text-center">Infected?</td>
        <td class="border border-primary font-bold w-[13vw] text-center">Injured?</td>
        <td class="border border-primary font-bold w-[13vw] text-center">Alive?</td>
      </tr>
      <tr class="border border-primary" :class="{ 'text-primary-dark': !p.alive }" v-for="p in ppl">
        <td class="border border-primary w-[13vw] text-center">{{ p.name }}</td>
        <td class="border border-primary w-[13vw] text-center">{{ p.age }}</td>
        <td class="border border-primary w-[13vw] text-center">
          {{ p.gender == 'm' ? 'Male' : 'Female' }}
        </td>
        <td class="border border-primary w-[13vw] text-center">{{ p.work }}</td>
        <td class="border border-primary w-[13vw] text-center">{{ p.infected ? 'Yes' : 'No' }}</td>
        <td class="border border-primary w-[13vw] text-center">{{ p.injured ? 'Yes' : 'No' }}</td>
        <td class="border border-primary w-[13vw] text-center">{{ p.alive ? 'Yes' : 'No' }}</td>
      </tr>
    </table>
  </div>
</template>
