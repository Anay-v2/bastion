<script setup lang="ts">
import { ref, onMounted } from 'vue'
import router from './router'
import { Boxes, Building, ClipboardList, House, Map } from '@lucide/vue'
import { useWorldStore } from './stores/world'

const world = useWorldStore()
world.listen()
world.startTickLoop()
</script>

<template>
  <div
    class="bg-bg outline-primary outline-1 w-screen h-[5vh] grid place-items-center grid-rows-1 grid-cols-3 text-primary"
    v-if="router.currentRoute.value.fullPath !== '/auth'"
  >
    <div class="w-full h-[5vh] ml-5 flex items-center gap-[0.5vw]">
      <div
        class="w-[2vw] max-md:w-[5vw] max-sm:w-[8vw] h-full bg-bg cursor-pointer px-0.5"
        @click="router.push('/')"
        :class="{ 'bg-primary!': router.currentRoute.value.fullPath == '/' }"
      >
        <House
          class="w-full h-full stroke-primary"
          :class="{
            'stroke-bg!': router.currentRoute.value.fullPath == '/',
          }"
        />
      </div>
      <div
        class="w-[2vw] max-md:w-[5vw] max-sm:w-[8vw] h-full bg-bg cursor-pointer px-0.5"
        @click="router.push('/reg')"
        :class="{ 'bg-primary!': router.currentRoute.value.fullPath == '/reg' }"
      >
        <ClipboardList
          class="w-full h-full stroke-primary"
          :class="{
            'stroke-bg!': router.currentRoute.value.fullPath == '/reg',
          }"
        />
      </div>
      <div
        class="w-[2vw] max-md:w-[5vw] max-sm:w-[8vw] h-full bg-bg cursor-pointer px-0.5"
        @click="router.push('/res')"
        :class="{ 'bg-primary!': router.currentRoute.value.fullPath == '/res' }"
      >
        <Boxes
          class="w-full h-full stroke-primary"
          :class="{
            'stroke-bg!': router.currentRoute.value.fullPath == '/res',
          }"
        />
      </div>
      <div
        class="w-[2vw] max-md:w-[5vw] max-sm:w-[8vw] h-full bg-bg cursor-pointer px-0.5"
        @click="router.push('/infra')"
        :class="{ 'bg-primary!': router.currentRoute.value.fullPath == '/infra' }"
      >
        <Building
          class="w-full h-full stroke-primary"
          :class="{
            'stroke-bg!': router.currentRoute.value.fullPath == '/infra',
          }"
        />
      </div>
      <div
        class="w-[2vw] max-md:w-[5vw] max-sm:w-[8vw] h-full bg-bg cursor-pointer px-0.5"
        @click="router.push('/log')"
        :class="{ 'bg-primary!': router.currentRoute.value.fullPath == '/log' }"
      >
        <ClipboardList
          class="w-full h-full stroke-primary"
          :class="{
            'stroke-bg!': router.currentRoute.value.fullPath == '/log',
          }"
        />
      </div>
      <div
        class="w-[2vw] max-md:w-[5vw] max-sm:w-[8vw] h-full bg-bg cursor-pointer px-0.5"
        @click="router.push('/map')"
        :class="{ 'bg-primary!': router.currentRoute.value.fullPath == '/map' }"
      >
        <Map
          class="w-full h-full stroke-primary"
          :class="{
            'stroke-bg!': router.currentRoute.value.fullPath == '/map',
          }"
        />
      </div>
    </div>
    <p class="text-md w-full text-center">Bastion</p>
    <p class="text-right w-full mr-5">
      Year {{ world.world?.time.year }}, Day {{ world.world?.time.day }},
      {{ world.world?.time.hour }}:{{ world.world?.time.minute }}
    </p>
  </div>
  <RouterView></RouterView>
</template>

<style scoped></style>
