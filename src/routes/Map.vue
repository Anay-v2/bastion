<script setup lang="ts">
import Loader from '@/components/Loader.vue'
import { useWorldStore } from '@/stores/world'
import { inject, ref, useTemplateRef, type Ref } from 'vue'
const world = useWorldStore()
const window = inject('window') as Window

const loc = ref('')
const risk = ref('')
const adv = ref('')
const modal = useTemplateRef('modal') as Ref<HTMLDialogElement>
const mopen = ref(false)

function openRisk(l: string) {
  loc.value = l
  let r = 0
  switch (l) {
    case 'Camp α':
      r = 25 + Math.random() * 20
      break
    case 'Camp β':
      r = 50 + Math.random() * 40
      break
    case 'Camp γ':
      r = 25 + Math.random() * 20
      break
    case 'Camp δ':
      r = 15 + Math.random() * 20
      break
    case 'Field':
      r = 25 + Math.random() * 20
      break
    case 'Forest':
      r = 90 + Math.random() * 10
      break
    case 'Industrial Area':
      r = 10 + Math.random() * 15
      break
    case 'Wasteland':
      r = 35 + Math.random() * 20
      break
  }
  risk.value = Math.round(r).toString() + '%'
  adv.value =
    r < 30
      ? 'Safe to go'
      : r < 50
        ? 'Avoid if possible'
        : r < 70
          ? 'Only go if necessary'
          : 'Avoid at all costs'
  modal.value.show()
  mopen.value = true
}
</script>

<template>
  <Loader v-if="world.loading" />
  <div class="pl-5 grid place-items-center">
    <h1 class="text-4xl text-primary font-extrabold mb-2.5">Threat Map</h1>
    <div class="relative w-[80vw] h-[80vh] border border-primary">
      <div
        class="top-[36vh] bg-bg z-1 left-[37.5vw] w-[5vw] h-[8vh] border border-primary absolute text-primary text-2xl grid place-items-center"
      >
        HQ
      </div>
      <div
        class="top-[8vh] cursor-pointer bg-bg z-2 left-[5vw] w-[7vw] h-[8vh] border border-primary absolute text-primary text-xl grid place-items-center"
        @click="openRisk('Camp α')"
      >
        Camp α
      </div>
      <div
        class="top-[8vh] cursor-pointer bg-bg z-2 right-[5vw] w-[7vw] h-[8vh] border border-primary absolute text-primary text-xl grid place-items-center"
        @click="openRisk('Camp β')"
      >
        Camp β
      </div>

      <div
        class="bottom-[8vh] cursor-pointer bg-bg z-2 right-[5vw] w-[7vw] h-[8vh] border border-primary absolute text-primary text-xl grid place-items-center"
        @click="openRisk('Camp γ')"
      >
        Camp γ
      </div>
      <div
        class="bottom-[8vh] cursor-pointer bg-bg z-2 left-[5vw] w-[7vw] h-[8vh] border border-primary absolute text-primary text-xl grid place-items-center"
        @click="openRisk('Camp δ')"
      >
        Camp δ
      </div>
      <div
        class="top-[10vh] bg-bg z-1 left-[12vw] w-[56vw] h-[4vh] border-t border-b border-primary absolute text-primary text-md grid place-items-center"
      >
        Highway 1
      </div>
      <div
        class="bottom-[10vh] bg-bg z-1 left-[12vw] w-[56vw] h-[4vh] border-t border-b border-primary absolute text-primary text-md grid place-items-center"
      >
        Highway 3
      </div>
      <div
        class="top-[16vh] bg-bg z-1 left-[7vw] w-[3vw] h-[48vh] border-l border-r border-primary absolute text-primary text-md grid place-items-center"
        style="writing-mode: vertical-rl; text-orientation: upright"
      >
        Highway 2
      </div>
      <div
        class="top-[16vh] bg-bg z-1 right-[7vw] w-[3vw] h-[48vh] border-l border-r border-primary absolute text-primary text-md grid place-items-center"
        style="writing-mode: vertical-rl; text-orientation: upright"
      >
        Highway 4
      </div>
      <div
        class="top-[13.8vh] bg-bg z-3 left-[38.5vw] w-[3vw] h-[22.4vh] border-l border-r border-primary absolute text-primary text-sm grid place-items-center"
        style="writing-mode: vertical-rl; text-orientation: upright"
      >
        HW 5
      </div>
      <div
        class="top-[43.8vh] bg-bg z-3 left-[38.5vw] w-[3vw] h-[22.1vh] border-l border-r border-primary absolute text-primary text-sm grid place-items-center"
        style="writing-mode: vertical-rl; text-orientation: upright"
      >
        HW 7
      </div>
      <div
        class="top-[38vh] bg-bg z-3 left-[9.9vw] w-[27.7vw] h-[4vh] border-t border-b border-primary absolute text-primary text-md grid place-items-center"
      >
        Highway 6
      </div>
      <div
        class="top-[38vh] bg-bg z-3 left-0 w-[7.1vw] h-[4vh] border-t border-b border-primary absolute text-primary text-sm grid place-items-center"
      >
        ← Sector 43
      </div>
      <div
        class="top-[38vh] bg-bg z-3 right-0 w-[7.1vw] h-[4vh] border-t border-b border-primary absolute text-primary text-sm grid place-items-center"
      >
        Sector 41 →
      </div>
      <div
        class="top-[38vh] bg-bg z-3 left-[42.4vw] w-[27.6vw] h-[4vh] border-t border-b border-primary absolute text-primary text-md grid place-items-center"
      >
        Highway 8
      </div>
      <div
        class="cursor-pointer z-0 top-[12vh] left-[8.5vw] h-[28vh] w-[31.5vw] absolute grid place-items-center text-primary"
        @click="openRisk('Field')"
      >
        Field
      </div>
      <div
        class="cursor-pointer z-0 top-[12vh] right-[8.5vw] h-[28vh] w-[31.5vw] absolute grid place-items-center text-primary"
        @click="openRisk('Forest')"
      >
        Forest
      </div>
      <div
        class="cursor-pointer z-0 bottom-[12vh] left-[8.5vw] h-[28vh] w-[31.5vw] absolute grid place-items-center text-primary"
        @click="openRisk('Industrial Area')"
      >
        Industrial Area
      </div>
      <div
        class="cursor-pointer z-0 bottom-[12vh] right-[8.5vw] h-[28vh] w-[31.5vw] absolute grid place-items-center text-primary"
        @click="openRisk('Wasteland')"
      >
        Wasteland
      </div>
    </div>
  </div>
  <dialog
    class="z-50 absolute w-[30vw] h-[40vh] left-[35vw] top-[30vh] bg-bg border border-primary flex flex-col items-center"
    :class="{ hidden: !mopen }"
    ref="modal"
  >
    <h1 class="text-2xl text-primary mt-2">Threat Analysis</h1>
    <h2 class="text-xl text-primary">{{ loc }}:</h2>
    <h3 class="text-lg text-primary">Risk: {{ risk }}</h3>
    <h3 class="text-lg text-primary">Advisory: {{ adv }}</h3>
    <button
      class="w-[15vw] cursor-pointer bg-primary text-white mt-auto mb-2 rounded-none border-none h-[6vh]"
      @click="
        () => {
          modal.close()
          mopen = false
        }
      "
    >
      Ok
    </button>
  </dialog>
</template>
