<template>
  <div class="min-h-screen bg-base-200">
    <!-- Navbar -->
    <div class="navbar bg-primary text-primary-content shadow-lg">
      <div class="container mx-auto">
        <div class="flex-1">
          <NuxtLink to="/" class="btn btn-ghost text-xl">Nuxt + Spring Boot + daisyUI</NuxtLink>
        </div>
        <div class="flex-none">
          <ul class="menu menu-horizontal px-1">
            <li v-if="!isAuthenticated"><NuxtLink to="/login">Login</NuxtLink></li>
            <li v-if="isAuthenticated">
              <details>
                <summary>User</summary>
                <ul class="bg-primary p-2 rounded-t-none">
                  <li><button @click="handleLogout">Logout</button></li>
                </ul>
              </details>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
const { isAuthenticated, logout } = useAuth()

const handleLogout = () => {
  logout()
}
</script>
