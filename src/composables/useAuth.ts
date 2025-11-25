// src/composables/useAuth.ts
import { ref, computed } from 'vue'

const TOKEN_KEY = 'auth_token'
const _token = ref<string | null>(localStorage.getItem(TOKEN_KEY))

export function useAuth() {
    const isAuthenticated = computed(() => !!_token.value)

    function setToken(t: string | null) {
        _token.value = t
        if (t) localStorage.setItem(TOKEN_KEY, t)
        else localStorage.removeItem(TOKEN_KEY)
    }

    function authHeader(): HeadersInit {
        return _token.value ? { Authorization: `Bearer ${_token.value}` } : {}
    }

    function logout() {
        setToken(null)
    }

    return { token: _token, isAuthenticated, setToken, authHeader, logout, TOKEN_KEY }
}
