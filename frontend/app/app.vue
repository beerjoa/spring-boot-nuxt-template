<template>
  <div class="min-h-screen bg-base-200">
    <!-- Navbar -->
    <div class="navbar bg-primary text-primary-content shadow-lg">
      <div class="container mx-auto">
        <a class="btn btn-ghost text-xl">Nuxt + Spring Boot + daisyUI</a>
      </div>
    </div>

    <div class="container mx-auto p-4">
      <div class="card bg-base-100 shadow-xl mt-8">
        <div class="card-body">
          <h2 class="card-title text-2xl font-bold mb-4">API Response Status</h2>
          
          <div v-if="status === 'pending'" class="flex items-center gap-2">
            <span class="loading loading-spinner text-primary"></span>
            <span>Loading from API...</span>
          </div>

          <div v-else-if="error" class="alert alert-error">
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span>Error: {{ error.message }}</span>
          </div>

          <div v-else class="space-y-4">
            <div class="mockup-code">
              <pre><code>{{ data }}</code></pre>
            </div>
            
            <div class="card-actions justify-end mt-4">
              <button class="btn btn-primary" @click="refresh()">Refresh Data</button>
              <button class="btn btn-outline">Secondary Action</button>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <div class="card bg-accent text-accent-content shadow-sm p-4">
          Tailwind CSS
        </div>
        <div class="card bg-info text-info-content shadow-sm p-4">
          daisyUI
        </div>
        <div class="card bg-success text-success-content shadow-sm p-4">
          pnpm
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { data, status, error, refresh } = await useFetch('/api/hello')
</script>
