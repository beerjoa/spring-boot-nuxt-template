<template>
  <div class="flex items-center justify-center min-vh-100 mt-20">
    <div class="card w-96 bg-base-100 shadow-xl">
      <div class="card-body">
        <h2 class="card-title justify-center text-2xl font-bold">Login</h2>
        <form @submit.prevent="handleLogin">
          <div class="form-control">
            <label class="label">
              <span class="label-text">Username</span>
            </label>
            <input 
              v-model="credentials.username" 
              type="text" 
              placeholder="username" 
              class="input input-bordered" 
              required 
            />
          </div>
          <div class="form-control mt-4">
            <label class="label">
              <span class="label-text">Password</span>
            </label>
            <input 
              v-model="credentials.password" 
              type="password" 
              placeholder="password" 
              class="input input-bordered" 
              required 
            />
          </div>
          <div v-if="loginError" class="text-error mt-2 text-sm">
            {{ loginError }}
          </div>
          <div class="form-control mt-6">
            <button class="btn btn-primary" :disabled="loading">
              <span v-if="loading" class="loading loading-spinner"></span>
              Login
            </button>
          </div>
        </form>
        <div class="divider">OR</div>
        <div class="text-center">
          <p>Don't have an account?</p>
          <button class="btn btn-ghost btn-sm mt-2" @click="handleRegister" :disabled="loading">Register</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { login } = useAuth()
const router = useRouter()

const credentials = reactive({
  username: '',
  password: ''
})

const loading = ref(false)
const loginError = ref('')

const handleLogin = async () => {
  loading.value = true
  loginError.value = ''
  
  const success = await login(credentials)
  if (success) {
    router.push('/')
  } else {
    loginError.value = 'Login failed. Please check your credentials.'
  }
  loading.value = false
}

const handleRegister = async () => {
  loading.value = true
  loginError.value = ''
  
  try {
    const { data, error } = await useBackendFetch<{ token: string; username: string }>('/auth/register', {
      method: 'POST',
      body: credentials
    })
    
    if (error.value) throw error.value
    if (data.value && data.value.success) {
      // After register, we could auto login or just inform.
      // For simplicity, let's treat it as login.
      const { token } = useAuth()
      token.value = data.value.data.token
      router.push('/')
    }
  } catch (err) {
    loginError.value = 'Registration failed.'
  } finally {
    loading.value = false
  }
}
</script>
