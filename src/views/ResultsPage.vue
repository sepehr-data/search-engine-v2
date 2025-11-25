<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <header class="sticky top-0 z-20 bg-base-100/90 backdrop-blur border-b border-base-300">
      <div class="container mx-auto px-4 py-3 space-y-3">
        <!-- row: logo + search -->
        <div class="flex items-center gap-3">
          <router-link to="/" class="hidden sm:inline-flex items-center gap-2" title="خانه">
            <img src="/img/company-logo-black.png" alt="لوگو" class="h-8 w-auto" />
          </router-link>

          <div class="join flex-1">
            <input
                v-model.trim="localQuery"
                type="text"
                class="join-item input input-bordered w-full"
                placeholder="در نتایج جست‌وجو کنید…"
                @keyup.enter="applyRefine"
            />
            <button class="join-item btn btn-primary" @click="applyRefine">جست‌وجو</button>
            <button class="join-item btn" @click="openFilters" title="فیلترها">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 6h16M7 12h10M10 18h4" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <span class="hidden sm:inline">فیلتر</span>
            </button>
          </div>
        </div>

        <!-- Tabs -->
        <nav class="overflow-x-auto">
          <div class="tabs tabs-bordered">
            <button class="tab whitespace-nowrap" :class="{ 'tab-active text-primary': tab==='all' }" @click="switchTab('all')">
              همه <span class="ml-1 text-xs opacity-60">({{ counts.all }})</span>
            </button>
            <button class="tab whitespace-nowrap" :class="{ 'tab-active text-primary': tab==='images' }" @click="switchTab('images')">
              تصاویر <span class="ml-1 text-xs opacity-60">({{ counts.images }})</span>
            </button>
            <button class="tab whitespace-nowrap" :class="{ 'tab-active text-primary': tab==='files' }" @click="switchTab('files')">
              فایل‌ها <span class="ml-1 text-xs opacity-60">({{ counts.files }})</span>
            </button>
          </div>
        </nav>
      </div>
    </header>

    <!-- Body -->
    <main class="container mx-auto px-4 py-4 flex-1 w-full">
      <p class="text-xs sm:text-sm text-base-content/60 mb-4">
        حدود {{ totalFiltered }} نتیجه
        <span v-if="elapsedMs">({{ elapsedMs }} میلی‌ثانیه)</span>
        <span v-if="totalFromServer !== null" class="opacity-70">— کل نتایج سرور: {{ totalFromServer }}</span>
      </p>

      <!-- Loading / Error -->
      <div v-if="loading" class="alert">
        در حال بارگذاری نتایج…
      </div>
      <div v-else-if="error" class="alert alert-error">
        خطا در دریافت نتایج. {{ error }}
      </div>

      <section v-else>
        <!-- ALL -->
        <div v-if="tab==='all'">
          <div v-if="pagedItems.length === 0" class="alert alert-info">هیچ نتیجه‌ای یافت نشد.</div>

          <ol v-else class="space-y-3">
            <li
                v-for="item in pagedItems"
                :key="item.id || item.title"
                class="p-3 rounded-box hover:bg-base-200/40 transition"
            >
              <h3 class="text-base sm:text-lg font-semibold leading-6">
                <RouterLink
                    class="link link-hover text-primary"
                    :to="{ name: 'doc', params: { id: item.id } }"
                >
                  {{ safeText(item.title) }}
                </RouterLink>
              </h3>
              <div class="text-xs text-base-content/60 mt-1 flex items-center gap-2">
                <span class="badge badge-ghost">{{ item.category || '—' }}</span>
                <span>·</span>
                <span>{{ formatDate(item.date) }}</span>
              </div>
              <p class="mt-1 text-sm text-base-content/80 line-clamp-2">
                {{ safeText(item.description) }}
              </p>
            </li>
          </ol>
        </div>

        <!-- IMAGES (will be empty unless your API marks images) -->
<!--        <div v-else-if="tab==='images'">-->
<!--          <div v-if="pagedItems.length === 0" class="alert alert-info">تصویری یافت نشد.</div>-->

<!--          <div v-else class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">-->
<!--            <figure-->
<!--                v-for="item in pagedItems"-->
<!--                :key="item.id || item.title"-->
<!--                class="group rounded-box overflow-hidden border border-base-300 bg-base-100"-->
<!--                :title="safeText(item.title)"-->
<!--            >-->
<!--              <img-->
<!--                  :src="item.imageUrl || '/img/shape.png'"-->
<!--                  :alt="safeText(item.title)"-->
<!--                  class="w-full h-40 object-cover group-hover:scale-105 transition"-->
<!--                  loading="lazy"-->
<!--                  decoding="async"-->
<!--              />-->
<!--              <figcaption class="p-2 text-xs text-base-content/70 line-clamp-1">-->
<!--                {{ safeText(item.title) }}-->
<!--              </figcaption>-->
<!--            </figure>-->
<!--          </div>-->
<!--        </div>-->

        <!-- FILES (will be empty unless your API marks files with ext/type) -->
<!--        <div v-else-if="tab==='files'">-->
<!--          <div v-if="pagedItems.length === 0" class="alert alert-info">فایلی مطابق جست‌وجوی شما پیدا نشد.</div>-->

<!--          <ul v-else class="space-y-2">-->
<!--            <li-->
<!--                v-for="item in pagedItems"-->
<!--                :key="item.id || item.title"-->
<!--                class="p-3 rounded-box border border-base-300 bg-base-100 hover:bg-base-200/30 transition"-->
<!--            >-->
<!--              <div class="flex items-start gap-3">-->
<!--                <div class="avatar placeholder shrink-0">-->
<!--                  <div class="bg-secondary/15 text-secondary rounded w-10 h-10 flex items-center justify-center">-->
<!--                    <span class="text-xs">{{ (item.ext || 'DOC').toUpperCase().slice(0,3) }}</span>-->
<!--                  </div>-->
<!--                </div>-->
<!--                <div class="flex-1 min-w-0">-->
<!--                  <div class="flex flex-wrap items-center gap-2">-->
<!--                    <h3 class="font-medium truncate">{{ safeText(item.title) }}</h3>-->
<!--                    <span class="badge badge-outline">{{ (item.ext || 'doc').toUpperCase() }}</span>-->
<!--                    <span class="text-xs opacity-60">{{ displaySize(item.size) }}</span>-->
<!--                  </div>-->
<!--                  <p class="text-sm mt-1 text-base-content/80 line-clamp-2">{{ safeText(item.description) }}</p>-->
<!--                  <div class="text-xs text-base-content/60 mt-1 flex items-center gap-2">-->
<!--                    <span class="badge badge-ghost">{{ item.category || '—' }}</span>-->
<!--                    <span>{{ formatDate(item.date) }}</span>-->
<!--                  </div>-->
<!--                </div>-->
<!--              </div>-->
<!--            </li>-->
<!--          </ul>-->
<!--        </div>-->

        <!-- Pagination -->
        <div v-if="pages > 1" class="mt-6 flex justify-center">
          <div class="join">
            <button class="join-item btn btn-sm" :disabled="page===1" @click="goPage(page-1)">قبلی</button>
            <button
                v-for="p in pages"
                :key="`p-${p}`"
                class="join-item btn btn-sm"
                :class="p===page ? 'btn-primary' : ''"
                @click="goPage(p)"
            >
              {{ p }}
            </button>
            <button class="join-item btn btn-sm" :disabled="page===pages" @click="goPage(page+1)">بعدی</button>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="border-t border-base-300">
      <div class="container mx-auto px-4 py-4 flex items-center justify-center gap-3 text-sm">
        <img src="/img/company-logo.png" alt="Engine" class="h-6 w-auto" />
        <span class="opacity-70">موتور جستجو سپهر</span>
        <span class="opacity-50">•</span>
        <span class="opacity-70">v{{ version }}</span>
      </div>
    </footer>

    <!-- Filters Modal -->
    <dialog ref="filterDialog" class="modal">
      <div class="modal-box max-w-xl">
        <h3 class="font-bold text-lg mb-4">فیلترها</h3>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="form-control">
            <label class="label"><span class="label-text">عبارت</span></label>
            <input v-model="localQuery" type="text" class="input input-bordered" placeholder="…" />
          </div>

          <div class="form-control">
            <label class="label"><span class="label-text">دسته</span></label>
            <select v-model="localCategory" class="select select-bordered">
              <option value="">همهٔ دسته‌ها</option>
              <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
            </select>
          </div>

          <div class="form-control">
            <label class="label"><span class="label-text">از تاریخ</span></label>
            <input v-model="dateFrom" type="date" class="input input-bordered" />
          </div>

          <div class="form-control">
            <label class="label"><span class="label-text">تا تاریخ</span></label>
            <input v-model="dateTo" type="date" class="input input-bordered" />
          </div>

          <div class="form-control sm:col-span-2">
            <label class="label"><span class="label-text">مرتب‌سازی</span></label>
            <select v-model="sortBy" class="select select-bordered">
              <option value="relevance">مرتبط‌ترین</option>
              <option value="date_desc">جدیدترین</option>
              <option value="date_asc">قدیمی‌ترین</option>
              <option value="title_asc">عنوان (الف-ی)</option>
            </select>
          </div>
        </div>

        <div class="modal-action">
          <button class="btn btn-ghost" @click="resetFilters">بازنشانی</button>
          <button class="btn btn-primary" @click="applyAndClose">اعمال</button>
          <button class="btn" @click="closeFilters">بستن</button>
        </div>
      </div>
      <form method="dialog" class="modal-backdrop" @click="closeFilters"><button>close</button></form>
    </dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'

type Tab = 'all' | 'images' | 'files'
type SortKey = 'relevance' | 'date_desc' | 'date_asc' | 'title_asc'

const API_BASE = 'http://localhost:8080/api/search'
const API_FETCH_SIZE = 200 // fetch enough to paginate client-side

const router = useRouter()
const route = useRoute()

const version = '1.0.0'

// UI state from URL
const tab = ref<Tab>((route.query.tab as Tab) || 'all')
const localQuery = ref<string>((route.query.query as string) || '')
const localCategory = ref<string>((route.query.category as string) || '')
const dateFrom = ref<string>((route.query.dateFrom as string) || '')
const dateTo = ref<string>((route.query.dateTo as string) || '')
const sortBy = ref<SortKey>(((route.query.sortBy as string) as SortKey) || 'relevance')

// server meta
const loading = ref<boolean>(false)
const error = ref<string | null>(null)
const elapsedMs = ref<number>(0)
const totalFromServer = ref<number | null>(null)

// raw items from API (normalized to your UI shape)
const rawArray = ref<any[]>([])

// categories derived from current result set (based on `source`)
const categories = computed(() => {
  const s = new Set<string>()
  rawArray.value.forEach((d: any) => { if (d?.category) s.add(d.category) })
  return Array.from(s)
})

// Fetch logic
let aborter: AbortController | null = null
async function fetchResults() {
  loading.value = true
  error.value = null

  // cancel previous in-flight request
  if (aborter) aborter.abort()
  aborter = new AbortController()

  const q = localQuery.value || ''
  const url = `${API_BASE}?q=${encodeURIComponent(q)}&size=${API_FETCH_SIZE}`

  try {
    const resp = await fetch(url, { signal: aborter.signal })
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`)
    const json = await resp.json()

    // map API -> UI fields
    const hits = Array.isArray(json?.Hits) ? json.Hits : []
    rawArray.value = hits.map((h: any) => ({
      id: h?.id,
      title: h?.title ?? '',
      description: h?.body ?? '',
      category: h?.source ?? '',          // map source -> category
      date: h?.created_at ?? '',          // ISO string
      // ext / imageUrl / size (optional; keep undefined)
    }))

    totalFromServer.value = Number(json?.Total ?? rawArray.value.length)
    elapsedMs.value = Number(json?.TookMs ?? 0)
  } catch (e: any) {
    if (e?.name === 'AbortError') return
    error.value = e?.message || 'نامشخص'
    rawArray.value = []
    totalFromServer.value = 0
    elapsedMs.value = 0
  } finally {
    loading.value = false
  }
}

// type helper (your API currently doesn’t mark images/files; will be empty)
function itemType(it: any): 'image'|'file'|'doc' {
  if (it?.imageUrl) return 'image'
  if (it?.ext) return 'file'
  return 'doc'
}

// base filtering (client-side filters)
const filteredByBase = computed(() => {
  const from = dateFrom.value ? new Date(dateFrom.value) : null
  const to = dateTo.value ? new Date(dateTo.value) : null

  return rawArray.value.filter((it: any) => {
    const matchC = localCategory.value ? it?.category === localCategory.value : true
    const d = it?.date ? new Date(it.date) : null
    const matchFrom = from ? (d ? d >= from : false) : true
    const matchTo = to ? (d ? d <= to : false) : true
    return matchC && matchFrom && matchTo
  })
})

const allItems = computed(() => filteredByBase.value)
const imageItems = computed(() => filteredByBase.value.filter(it => itemType(it) === 'image'))
const fileItems = computed(() => filteredByBase.value.filter(it => itemType(it) === 'file'))

const counts = computed(() => ({
  all: allItems.value.length,
  images: imageItems.value.length,
  files: fileItems.value.length,
}))

// sort
function sortItems(arr: any[]) {
  const s = sortBy.value
  if (s === 'date_desc') return [...arr].sort((a,b) => +new Date(b?.date||0) - +new Date(a?.date||0))
  if (s === 'date_asc')  return [...arr].sort((a,b) => +new Date(a?.date||0) - +new Date(b?.date||0))
  if (s === 'title_asc') return [...arr].sort((a,b) => String(a?.title||'').localeCompare(String(b?.title||''),'fa'))
  return arr // 'relevance' (keep server order)
}
const tabbedSorted = computed(() => {
  if (tab.value === 'images') return sortItems(imageItems.value)
  if (tab.value === 'files')  return sortItems(fileItems.value)
  return sortItems(allItems.value)
})

// pagination
const pageSize = 10
const page = ref<number>(Number(route.query.page || 1))
const pages = computed(() => Math.max(1, Math.ceil(tabbedSorted.value.length / pageSize)))
const pagedItems = computed(() => {
  const start = (page.value - 1) * pageSize
  return tabbedSorted.value.slice(start, start + pageSize)
})
const totalFiltered = computed(() => tabbedSorted.value.length)

// actions
function switchTab(t: Tab) { tab.value = t; page.value = 1; pushRoute(false) }
function applyRefine() { page.value = 1; pushRoute() }
function goPage(p: number) { page.value = p; pushRoute(false) }
function resetFilters() { localQuery.value = ''; localCategory.value = ''; dateFrom.value = ''; dateTo.value = ''; sortBy.value = 'relevance' }

// route sync
function pushRoute(fetch = true) {
  router.replace({
    path: route.path,
    query: {
      tab: tab.value,
      query: localQuery.value || '',
      category: localCategory.value || '',
      dateFrom: dateFrom.value || '',
      dateTo: dateTo.value || '',
      sortBy: sortBy.value,
      page: page.value,
    }
  }).catch(() => {})
  if (fetch) fetchResults()
}

watch(() => route.query, (q) => {
  tab.value = (q.tab as any) || 'all'
  localQuery.value = (q.query as string) || ''
  localCategory.value = (q.category as string) || ''
  dateFrom.value = (q.dateFrom as string) || ''
  dateTo.value = (q.dateTo as string) || ''
  sortBy.value = ((q.sortBy as string) as SortKey) || 'relevance'
  page.value = Number(q.page || 1)
  fetchResults()
})

// modal
const filterDialog = ref<HTMLDialogElement | null>(null)
function openFilters() { filterDialog.value?.showModal() }
function closeFilters() { filterDialog.value?.close() }
function applyAndClose() { closeFilters(); applyRefine() }

// utils
function safeText(v: any) { return (v ?? '').toString() }
function formatDate(v: any) {
  if (!v) return '—'
  const d = new Date(v)
  if (isNaN(+d)) return '—'
  return d.toLocaleDateString('fa-IR')
}
function displaySize(bytes: any) {
  const n = Number(bytes)
  if (!isFinite(n) || n <= 0) return '—'
  const units = ['B','KB','MB','GB','TB']
  const i = Math.floor(Math.log(n)/Math.log(1024))
  return `${(n/Math.pow(1024,i)).toFixed(1)} ${units[i]}`
}

onMounted(() => { fetchResults() })
</script>

<style scoped>
.line-clamp-1 { overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 1; }
.line-clamp-2 { overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
</style>
