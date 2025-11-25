<template>
  <div class="min-h-screen flex flex-col bg-base-200">
    <!-- Main content -->
    <main class="flex-1 grid place-items-center">
      <div class="card w-full max-w-md bg-base-100 shadow-xl border border-base-300/60">
        <div class="card-body">
          <div class="flex items-center justify-center mb-2">
            <img src="/img/company-logo-black.png" alt="لوگو" class="h-10 w-auto" />
          </div>
          <h1 class="text-xl font-bold text-center mb-4">ورود به موتور جستجو جست‌وجو</h1>

          <form @submit.prevent="submit" class="space-y-3">
            <div class="form-control">
              <label class="label"><span class="label-text">نام کاربری یا ایمیل</span></label>
              <input v-model.trim="username" type="text" class="input input-bordered" required autocomplete="username" />
            </div>

            <div class="form-control">
              <label class="label"><span class="label-text">رمز عبور</span></label>
              <input v-model="password" type="password" class="input input-bordered" required autocomplete="current-password" />
            </div>

            <div class="flex items-center justify-between">
              <label class="label cursor-pointer gap-2">
                <span class="label-text text-sm">مرا به خاطر بسپار</span>
                <input type="checkbox" class="toggle toggle-sm" v-model="remember" />
              </label>

              <RouterLink to="/" class="link text-sm">بازگشت</RouterLink>
            </div>

            <button class="btn btn-primary w-full" type="submit" :disabled="loading">
              <span v-if="!loading">ورود</span>
              <span v-else class="loading loading-spinner loading-sm"></span>
            </button>

            <div v-if="error" class="alert alert-error text-sm mt-2">{{ error }}</div>
          </form>

          <p class="text-xs opacity-60 text-center mt-3">
            با ورود، شرایط استفاده را می‌پذیرید.
          </p>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="border-t border-base-300">
      <div class="container mx-auto px-4 py-4 flex items-center justify-center gap-3 text-sm">
        <img src="/img/company-logo.png" alt="Engine" class="h-6 w-auto" />
        <span class="opacity-70">موتور جستجو سپهر</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { toast } from 'vue3-toastify'

const LOGIN_URL = 'http://localhost:8080/api/login'
const router = useRouter()
const route = useRoute()
const { setToken } = useAuth()

const username = ref('')
const password = ref('')
const remember = ref(true)

const loading = ref(false)
const error = ref<string | null>(null)

async function submit() {
  error.value = null
  loading.value = true
  // try {
  //   const resp = await fetch(LOGIN_URL, {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ username: username.value, password: password.value }),
  //     credentials: 'include',
  //   })
  //   if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
  //   const json = await resp.json()
  //   const token: string = json?.token
  //   if (!token) throw new Error('توکن دریافت نشد')
  //   setToken(token)
  //   if (!remember.value) {
  //     sessionStorage.setItem('auth_token', token)
  //     localStorage.removeItem('auth_token')
  //   }
  //   const redirect = (route.query.redirect as string) || '/results'
  //   router.replace(redirect)
  // } catch (e: any) {
  //   toast.error(e?.message || 'ورود ناموفق بود ❌')
  // } finally {
  //   loading.value = false
  // }

  toast.info("ورود با موفقیت انجام شد.")
  router.replace("/")
}
</script>

<style scoped>
:deep(input), :deep(textarea) { direction: rtl; }
</style>
