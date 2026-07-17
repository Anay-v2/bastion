<script setup lang="ts">
import { firebaseConfig } from '@/utils/db'
import { initializeApp } from 'firebase/app'
import { getDatabase, ref as dbref, get, set } from 'firebase/database'
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { Eye, EyeOff } from '@lucide/vue'
import { computed, ref } from 'vue'
import Loader from '@/components/Loader.vue'
import router from '@/router'

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const db = getDatabase(app)
const pg = ref(true)
const loading = ref(false)

const name = ref('')
const namevalid = computed(() => name.value.length > 3 && name.value.length < 25)
const namet = ref(false)
const pass = ref('')
const passvalid = computed(() =>
  pass.value.length < 8
    ? [false, 0]
    : !pass.value.match(/[A-Z]/g)
      ? [false, 1]
      : !pass.value.match(/[a-z]/g)
        ? [false, 1]
        : !pass.value.match(/[0-9]/g)
          ? [false, 2]
          : !pass.value.match(/[#?!@$%^&*-]/)
            ? [false, 3]
            : [true, 0],
)
const passt = ref(false)
const email = ref('')
const emailvalid = computed(() =>
  email.value.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/) ? true : false,
)
const emailt = ref(false)
const shown = ref(false)

async function register() {
  loading.value = true
  try {
    get(dbref(db, '/users')).then((s) => {
      if (s.exists() && s.val().find((x: any) => x.name == name.value)) {
        throw new Error('Name already exists')
      }
      createUserWithEmailAndPassword(auth, email.value, pass.value).then(async (uc) => {
        const user = uc.user
        await set(dbref(db, `/users/${user.uid}`), {
          name: name.value,
          email: email.value,
        })
        loading.value = false
        router.push('/')
      })
    })
  } catch (e) {
    alert('Error: ' + e)
    loading.value = false
  }
}

async function login() {
  loading.value = true
  try {
    signInWithEmailAndPassword(auth, email.value, pass.value).then((uc) => {
      loading.value = false
      router.push('/')
    })
  } catch (e) {
    alert('Error: ' + e)
    loading.value = false
  }
}
</script>

<template>
  <div class="grid place-items-center py-[10vh] w-screen">
    <Loader v-if="loading" />
    <h1 class="text-4xl max-md:text-2xl max-sm:text-lg text-primary font-bold">
      Welcome to Bastion
    </h1>
    <h2 class="text-lg max-md:text-sm text-primary font-medium">
      The official software of Sector 42
    </h2>
    <div class="mt-[10vh] w-[25vw] max-md:w-[40vw] max-sm:w-[60vw]" v-if="pg">
      <input
        class="border-primary border-2 text-white w-full h-[5vh] outline-none!"
        type="text"
        placeholder="Enter Name"
        v-model="name"
        @input="namet = true"
      />
      <p class="text-error text-sm mt-1 max-sm:text-xs" v-if="!namevalid && namet">
        Name must be between 3 and 25 characters.
      </p>
    </div>
    <div
      :class="{ 'mt-[5vh]': pg, 'mt-[10vh]': !pg }"
      class="w-[25vw] max-md:w-[40vw] max-sm:w-[60vw]"
    >
      <input
        class="border-primary border-2 text-white w-full h-[5vh] outline-none!"
        type="email"
        placeholder="Enter Email"
        v-model="email"
        @input="emailt = true"
      />
      <p class="text-error text-sm mt-1" v-if="!emailvalid && emailt">Invalid Email.</p>
    </div>
    <div class="mt-[5vh] w-[25vw] max-md:w-[40vw] max-sm:w-[60vw]">
      <span class="flex gap-0 h-[5vh] w-full">
        <input
          class="border-primary border-l-2 border-y-2 border-r text-white w-[20vw] max-md:w-[35vw] max-sm:w-[45vw] h-[5vh] outline-none!"
          :type="shown ? 'text' : 'password'"
          placeholder="Enter Password"
          v-model="pass"
          @input="passt = true"
        />
        <div
          class="border-primary border-r-2 border-y-2 border-l cursor-pointer w-[5vw] max-md:w-[5vw] max-sm:w-[15vw] h-[5vh] grid place-items-center text-primary"
          @click="shown = !shown"
        >
          <EyeOff v-if="shown" /><Eye v-else />
        </div>
      </span>
      <p class="text-error text-sm mt-1" v-if="!passvalid[0] && passt">
        <span v-if="passvalid[1] == 0">Password must contain at least 8 characters</span>
        <span v-if="passvalid[1] == 1"
          >Password must have at least one uppercase and lowercase letter</span
        >
        <span v-if="passvalid[1] == 2">Password must have at least one digit</span>
        <span v-if="passvalid[1] == 3">Password must have at least one special character</span>
      </p>
    </div>
    <button
      class="w-[25vw] max-md:w-[40vw] max-sm:w-[60vw] cursor-pointer disabled:cursor-default bg-primary disabled:bg-primary-light mt-[10vh] text-white rounded-none border-none h-[6vh]"
      @click="register()"
      :disabled="!emailvalid || !passvalid[0] || !namevalid"
      v-if="pg"
    >
      Register
    </button>
    <button
      class="w-[25vw] max-md:w-[40vw] max-sm:w-[60vw] cursor-pointer disabled:cursor-default bg-primary disabled:bg-primary-light mt-[10vh] text-white rounded-none border-none h-[6vh]"
      @click="login()"
      :disabled="!emailvalid || !passvalid[0]"
      v-if="!pg"
    >
      Login
    </button>
    <p class="mt-5 text-white" v-if="pg">
      Already have an account?
      <span class="text-primary underline cursor-pointer" @click="pg = !pg">Log in</span>.
    </p>
    <p class="mt-5 text-white" v-if="!pg">
      Don't have an account?
      <span class="text-primary underline cursor-pointer" @click="pg = !pg">Register</span>.
    </p>
  </div>
</template>
