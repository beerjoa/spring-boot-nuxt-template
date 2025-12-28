<script setup lang="ts">
const { data, status, error } = await useFetch('/api/hello')
</script>

<template>
  <div>
    <h1>Nuxt + Spring Boot</h1>
    <div v-if="status === 'pending'">Loading...</div>
    <div v-else-if="error">
        <p style="color: red">Error: {{ error.message }}</p>
    </div>
    <div v-else>
      <pre>{{ data }}</pre>
    </div>
  </div>
</template>
