<script setup lang="ts">
import { useHealth } from "./composables/useHealth";

const { refetch, isFetching, isError, isSuccess } = useHealth(false);
</script>

<template>
  <main>
    <h1>Vue + Django</h1>
    <button :disabled="isFetching" @click="refetch()">Check connection</button>
    <p role="status">
      <span v-if="isFetching">Checking…</span>
      <span v-else-if="isError">Unavailable</span>
      <span v-else-if="isSuccess">Connected</span>
    </p>
    <a href="/privacy">Privacy</a> · <a href="/impressum">Legal notice</a>
  </main>
</template>

<style>
main { max-width: 32rem; margin: 15vh auto; font: 1.15rem system-ui; color: #173150; }
button { font: inherit; background: #146754; color: white; border: 0; border-radius: .5rem; padding: .8rem 1rem; }
</style>
