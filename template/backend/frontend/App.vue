<script setup lang="ts">
import { ref } from "vue";
const status = ref("");
async function check() {
  status.value = "Checking…";
  try {
    const response = await fetch("/api/health");
    status.value = response.ok ? "Connected" : "Unavailable";
  } catch {
    status.value = "Unavailable";
  }
}
</script>

<template>
  <main>
    <h1>Vue + Django</h1>
    <button @click="check">Check connection</button>
    <p role="status">{{ status }}</p>
    <a href="/privacy">Privacy</a> · <a href="/impressum">Legal notice</a>
  </main>
</template>

<style>
main { max-width: 32rem; margin: 15vh auto; font: 1.15rem system-ui; color: #173150; }
button { font: inherit; background: #146754; color: white; border: 0; border-radius: .5rem; padding: .8rem 1rem; }
</style>
