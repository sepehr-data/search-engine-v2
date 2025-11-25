<template>
  <div class="relative min-h-dvh w-full overflow-hidden pb-16">
    <!-- LOGO (top-left, above everything) -->
    <a href="/" class="absolute top-4 left-4 z-10 inline-flex items-center gap-2" title="سپهرداده دیجیتال">
      <img src="/img/company-logo-black.png" alt="لوگوی شرکت" class="h-10 w-auto" loading="eager" decoding="async"/>
    </a>

    <!-- BACKGROUND (full cover) -->
    <div class="absolute inset-0 -z-10">
      <img
          src="/img/search-engine-bg.jpg"
          alt=""
          class="w-full h-full object-cover object-top"
      />
      <div class="absolute inset-0 bg-base-200/50"></div>
    </div>

    <!-- content -->
    <div class="relative min-h-screen w-full">
      <!-- Hero -->
      <section class="container mx-auto px-4 pt-10">
        <div class="text-center space-y-3">
          <h1 class="text-3xl md:text-4xl font-extrabold tracking-tight">
            جست‌وجوی <span class="text-primary">سازمانی</span> هوشمند
          </h1>
          <p class="text-base-content/70">
            میان اسناد و داده‌های داخلی سازمان، سریع و دقیق جست‌وجو کنید
          </p>
        </div>
      </section>

      <!-- Search Card -->
      <section class="container mx-auto px-4 py-6">
        <div class="card bg-base-100/70 shadow-xl border border-base-300/60">
          <div class="card-body">
            <!-- Top Row -->
            <div class="flex flex-col lg:flex-row gap-3 items-stretch">
              <!-- Search Input -->
              <div class="join flex-1">
                <span class="join-item btn btn-ghost no-animation pointer-events-none">
                  <!-- magnifier -->
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="11" cy="11" r="7" stroke-width="2"></circle>
                    <path d="M20 20l-3.5-3.5" stroke-width="2" stroke-linecap="round"></path>
                  </svg>
                </span>
                <input
                    ref="searchEl"
                    v-model.trim="query"
                    type="text"
                    class="join-item input input-bordered input-primary w-full"
                    placeholder="عبارت مورد نظر را وارد کنید…"
                    @keyup.enter="doSearch"
                />
                <button
                    v-if="query"
                    class="join-item btn btn-ghost"
                    @click="clearQuery"
                    aria-label="پاک‌کردن"
                >
                  <!-- x -->
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M6 6l12 12M18 6l-12 12" stroke-width="2" stroke-linecap="round"/>
                  </svg>
                </button>
              </div>

              <!-- Category (optional; we treat it as "source") -->
              <div class="min-w-[220px]">
                <select v-model="category" class="select select-bordered w-full">
                  <option value="">همهٔ دسته‌ها</option>
                  <option v-for="cat in categories" :key="cat" :value="cat">
                    {{ cat }}
                  </option>
                </select>
              </div>

              <!-- Search button -->
              <div class="flex">
                <button class="btn btn-primary w-full lg:w-auto" @click="doSearch">
                  جست‌وجو
                </button>
              </div>
            </div>

            <!-- Quick helpers -->
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <div class="badge badge-ghost gap-2">
                میانبر
                <kbd class="kbd kbd-sm">/</kbd>
                <span class="text-xs opacity-70">برای فوکوس روی جست‌وجو</span>
              </div>
              <div class="hidden md:flex items-center gap-2 text-sm opacity-70">
                نمونه‌ها:
                <button class="btn btn-xs btn-ghost" @click="fillSample('هوش مصنوعی')">هوش مصنوعی</button>
                <button class="btn btn-xs btn-ghost" @click="fillSample('گزارش مالی')">گزارش مالی</button>
                <button class="btn btn-xs btn-ghost" @click="fillSample('قرارداد')">قرارداد</button>
              </div>
            </div>

            <!-- Category chips -->
            <div class="divider my-3">دسته‌های پرکاربرد</div>
            <div class="flex flex-wrap gap-2">
              <button
                  v-for="cat in categories"
                  :key="cat"
                  class="btn btn-sm"
                  :class="category === cat ? 'btn-primary' : 'btn-ghost'"
                  @click="toggleCategory(cat)"
              >
                {{ cat }}
              </button>
            </div>

            <!-- Advanced (kept client-side) -->
            <div class="collapse collapse-arrow bg-base-200/60 mt-4 border border-base-300/60">
              <input type="checkbox" v-model="advancedOpen" />
              <div class="collapse-title text-md font-semibold">فیلترهای پیشرفته</div>
              <div class="collapse-content grid grid-cols-1 md:grid-cols-3 gap-3">
                <div class="form-control">
                  <label class="label"><span class="label-text">از تاریخ</span></label>
                  <input type="date" class="input input-bordered" v-model="dateFrom" />
                </div>
                <div class="form-control">
                  <label class="label"><span class="label-text">تا تاریخ</span></label>
                  <input type="date" class="input input-bordered" v-model="dateTo" />
                </div>
                <div class="form-control">
                  <label class="label"><span class="label-text">مرتب‌سازی</span></label>
                  <select class="select select-bordered" v-model="sortBy">
                    <option value="relevance">مرتبط‌ترین</option>
                    <option value="date_desc">جدیدترین</option>
                    <option value="date_asc">قدیمی‌ترین</option>
                    <option value="title_asc">عنوان (الف-ی)</option>
                  </select>
                </div>
                <div class="md:col-span-3 flex gap-2">
                  <button class="btn btn-outline" @click="resetAdvanced">بازنشانی</button>
                  <button class="btn btn-primary" @click="doSearch">اعمال و جست‌وجو</button>
                </div>
              </div>
            </div>

            <!-- Recent searches -->
            <div v-if="recent.length" class="mt-4">
              <div class="flex items-center justify-between">
                <div class="text-sm opacity-70">جست‌وجوهای اخیر</div>
                <button class="btn btn-ghost btn-xs" @click="clearRecent">حذف همه</button>
              </div>
              <div class="flex flex-wrap gap-2 mt-2">
                <button
                    v-for="(r, i) in recent"
                    :key="i"
                    class="badge badge-outline hover:badge-primary cursor-pointer"
                    @click="useRecent(r)"
                    :title="recentTitle(r)"
                >
                  {{ r.query || '—' }}<span v-if="r.category" class="mx-1 opacity-60">/ {{ r.category }}</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>

    <!-- fixed footer so it's always visible -->
    <footer class="fixed bottom-0 left-0 right-0 z-20 border-t border-base-300 bg-base-100/80 backdrop-blur supports-[backdrop-filter]:bg-base-100/60">
      <div class="container mx-auto px-4 py-4 pb-[env(safe-area-inset-bottom)] flex items-center justify-center gap-3 text-sm">
        <img src="/img/company-logo.png" alt="Engine" class="h-6 w-auto" />
        <span class="opacity-70">موتور جستجو سپهر</span>
        <span class="opacity-50">•</span>
        <span class="opacity-70">1.0.1</span>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

// router
const router = useRouter()

// reactive state
const query = ref<string>('')
const category = ref<string>('')

// advanced filters
const advancedOpen = ref(false)
const dateFrom = ref<string>('')
const dateTo = ref<string>('')
const sortBy = ref<'relevance' | 'date_desc' | 'date_asc' | 'title_asc'>('relevance')

// CATEGORIES (no local file anymore; optional sources you use in your backend)
const categories = ref<string[]>(['blog', 'csv_import'])

// recent searches (localStorage)
type RecentItem = { query: string; category: string; dateFrom?: string; dateTo?: string; sortBy?: string }
const recent = ref<RecentItem[]>([])
const RECENT_KEY = 'org-search-recent'

function loadRecent() {
  try {
    const raw = localStorage.getItem(RECENT_KEY)
    recent.value = raw ? JSON.parse(raw) : []
  } catch {
    recent.value = []
  }
}
function saveRecent(item: RecentItem) {
  const list = [item, ...recent.value].slice(0, 8)
  recent.value = list
  localStorage.setItem(RECENT_KEY, JSON.stringify(list))
}
function clearRecent() {
  recent.value = []
  localStorage.removeItem(RECENT_KEY)
}
function useRecent(item: RecentItem) {
  query.value = item.query || ''
  category.value = item.category || ''
  dateFrom.value = item.dateFrom || ''
  dateTo.value = item.dateTo || ''
  sortBy.value = (item.sortBy as any) || 'relevance'
  doSearch()
}
function recentTitle(r: RecentItem) {
  const bits: string[] = []
  bits.push(r.query || '—')
  if (r.category) bits.push(`(${r.category})`)
  return bits.join(' ')
}

// ui helpers
const searchEl = ref<HTMLInputElement | null>(null)
function clearQuery() {
  query.value = ''
  searchEl.value?.focus()
}
function fillSample(text: string) {
  query.value = text
  searchEl.value?.focus()
}
function toggleCategory(cat: string) {
  category.value = category.value === cat ? '' : cat
}

// build query params & navigate
function doSearch() {
  saveRecent({
    query: query.value,
    category: category.value,
    dateFrom: dateFrom.value || '',
    dateTo: dateTo.value || '',
    sortBy: sortBy.value,
  })

  router.push({
    name: 'results',
    query: {
      query: query.value || '',
      category: category.value || '',
      dateFrom: dateFrom.value || '',
      dateTo: dateTo.value || '',
      sortBy: sortBy.value,
      // you can also pass size here if you want to control it from UI
    },
  })
}

onMounted(() => {
  loadRecent()
  // focus shortcut: /
  const onKey = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement
    const isTyping = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || (t as any).isContentEditable)
    if (isTyping) return
    if (e.key === '/') {
      e.preventDefault()
      searchEl.value?.focus()
    }
  }
  window.addEventListener('keydown', onKey)
})
</script>

<style scoped>
.btn-primary:hover {
  box-shadow: 0 8px 24px 0 hsl(var(--p) / 0.25);
}
</style>
