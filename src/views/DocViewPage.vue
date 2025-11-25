<template>
  <div class="min-h-screen flex flex-col">
    <header class="sticky top-0 z-20 bg-base-100/90 backdrop-blur border-b border-base-300">
      <div class="container mx-auto px-4 py-3 flex items-center gap-3">
        <button class="btn btn-ghost btn-sm" @click="$router.back()" title="بازگشت">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M15 18l-6-6 6-6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="hidden sm:inline">بازگشت</span>
        </button>
        <RouterLink to="/" class="inline-flex items-center gap-2">
          <img src="/img/company-logo-black.png" alt="لوگو" class="h-8 w-auto"/>
        </RouterLink>
        <div class="ml-auto text-sm opacity-70">پیش‌نمایش سند</div>
      </div>
    </header>

    <main class="container mx-auto px-4 py-6 flex-1 w-full">
      <div v-if="loading" class="alert">در حال بارگذاری…</div>
      <div v-else-if="error" class="alert alert-error">خطا در دریافت سند: {{ error }}</div>

      <article v-else-if="doc">
        <header class="mb-4 space-y-2">
          <h1 class="text-2xl md:text-3xl font-extrabold leading-tight">
            {{ doc.title || '—' }}
          </h1>

          <div class="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-base-content/70">
            <span v-if="doc.category" class="badge badge-ghost">{{ doc.category }}</span>
            <span v-if="doc.lang" class="badge badge-ghost">{{ doc.lang.toUpperCase() }}</span>
            <span>·</span>
            <span title="تاریخ">{{ formatDate(doc.date) }}</span>
            <span>·</span>
            <button class="btn btn-xs" @click="copyId" :title="doc.id">
              ID: <code class="ml-1 font-mono">{{ shortId }}</code>
            </button>
            <button class="btn btn-xs btn-ghost" @click="copyPermalink">کپی لینک</button>
          </div>

          <div v-if="doc.tags?.length" class="flex flex-wrap gap-2 pt-1">
            <span v-for="t in doc.tags" :key="t" class="badge badge-outline">{{ t }}</span>
          </div>
        </header>

        <section
            class="prose max-w-none prose-sm sm:prose-base rtl prose-headings:font-bold font-sans"
        >
          <div
              class="leading-7 text-base-content/90 bg-base-100 p-4 rounded-box border border-base-300/60 whitespace-pre-line"
          >
            {{ doc.body || '—' }}
          </div>
        </section>
      </article>

      <div v-else class="alert">موردی یافت نشد.</div>
    </main>

    <footer class="border-t border-base-300">
      <div class="container mx-auto px-4 py-4 flex items-center justify-center gap-3 text-sm">
        <img src="/img/company-logo.png" alt="Engine" class="h-6 w-auto" />
        <span class="opacity-70">موتور جستجو سپهر</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'

type ApiDoc = {
  id?: string
  title?: string
  body?: string
  tags?: string[] | null
  source?: string
  lang?: string
  created_at?: string
}
type UiDoc = {
  id: string
  title: string
  body: string
  tags: string[]
  category: string
  lang: string
  date: string
}

const API_DETAIL_BASE = 'http://localhost:8080/api/documents'   // ✅ correct path
const API_SEARCH_BASE = 'http://localhost:8080/api/search'

const route = useRoute()
const loading = ref(false)
const error = ref<string | null>(null)
const doc = ref<UiDoc | null>(null)

function normalize(api: any): UiDoc {
  const d: ApiDoc = api?.document || api?.data || api || {}
  return {
    id: String(d?.id ?? ''),
    title: d?.title ?? '',
    body: d?.body ?? '',
    tags: Array.isArray(d?.tags) ? d!.tags! : [],
    category: d?.source ?? '',
    lang: d?.lang ?? '',
    date: d?.created_at ?? '',
  }
}

let aborter: AbortController | null = null
async function fetchDoc(id: string) {
  loading.value = true
  error.value = null
  doc.value = null

  if (aborter) aborter.abort()
  aborter = new AbortController()

  try {
    // 1) Try GET /api/documents/:id
    const detailUrl = `${API_DETAIL_BASE}/${encodeURIComponent(id)}`
    const r1 = await fetch(detailUrl, { signal: aborter.signal })
    if (r1.ok) {
      const j1 = await r1.json()
      doc.value = normalize(j1)
      return
    }
    if (r1.status !== 404) {
      throw new Error(`HTTP ${r1.status}`)
    }

    // 2) Fallback: /api/search?q=id&size=1
    const searchUrl = `${API_SEARCH_BASE}?q=${encodeURIComponent(id)}&size=1`
    const r2 = await fetch(searchUrl, { signal: aborter.signal })
    if (!r2.ok) throw new Error(`HTTP ${r2.status}`)
    const j2 = await r2.json()
    const hit = Array.isArray(j2?.Hits) ? j2.Hits.find((h: any) => String(h?.id) === id) || j2.Hits[0] : null
    if (!hit) throw new Error('سندی با این شناسه یافت نشد')
    doc.value = normalize(hit)
  } catch (e: any) {
    if (e?.name === 'AbortError') return
    error.value = e?.message || 'خطای نامشخص'
  } finally {
    loading.value = false
  }
}

const shortId = computed(() =>
    doc.value?.id ? String(doc.value.id).slice(0, 12) + (String(doc.value.id).length > 12 ? '…' : '') : '—'
)

function formatDate(v: any) {
  if (!v) return '—'
  const d = new Date(v)
  if (isNaN(+d)) return '—'
  return d.toLocaleString('fa-IR')
}
async function copy(text: string) { try { await navigator.clipboard.writeText(text) } catch {} }
function copyId() { if (doc.value?.id) copy(doc.value.id) }
function copyPermalink() { copy(window.location.href) }

onMounted(() => {
  const id = String(route.params.id || '')
  if (id) fetchDoc(id)
})
watch(() => route.params.id, (nid) => { if (nid) fetchDoc(String(nid)) })
</script>

<style scoped>
.rtl { direction: rtl; }
</style>
