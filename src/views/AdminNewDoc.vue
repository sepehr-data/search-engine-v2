<template>
  <div class="min-h-screen flex flex-col">
    <!-- Header -->
    <header class="sticky top-0 z-20 bg-base-100/90 backdrop-blur border-b border-base-300">
      <div class="container mx-auto px-4 py-3 flex items-center gap-3">
        <RouterLink to="/" class="inline-flex items-center gap-2" title="خانه">
          <img src="/img/company-logo-black.png" alt="لوگو" class="h-8 w-auto" />
        </RouterLink>
        <h1 class="text-lg sm:text-xl font-bold">ایجاد سند جدید</h1>
        <div class="ml-auto">
          <RouterLink to="/results" class="btn btn-ghost btn-sm">نتایج</RouterLink>
        </div>
      </div>
    </header>

    <!-- Body -->
    <main class="container mx-auto px-4 py-6 flex-1 w-full">
      <form class="grid grid-cols-1 lg:grid-cols-3 gap-6" @submit.prevent="submitForm">
        <!-- Main column -->
        <div class="lg:col-span-2 space-y-4">
          <div class="card bg-base-100 border border-base-300/70">
            <div class="card-body">
              <div class="form-control">
                <label class="label"><span class="label-text font-medium">عنوان *</span></label>
                <input v-model.trim="title" type="text" class="input input-bordered" required placeholder="مثلاً: هوش مصنوعی در جستجو" />
              </div>

              <div class="form-control">
                <label class="label"><span class="label-text font-medium">متن</span></label>
                <textarea
                    v-model="body"
                    class="textarea textarea-bordered min-h-64 font-sans"
                    placeholder="بدنهٔ سند را اینجا وارد کنید…"
                ></textarea>
              </div>

              <!-- Tags -->
              <div class="form-control">
                <label class="label"><span class="label-text font-medium">برچسب‌ها</span></label>
                <div class="flex flex-wrap items-center gap-2">
                  <div class="join">
                    <input
                        v-model.trim="tagInput"
                        type="text"
                        class="join-item input input-bordered"
                        placeholder="برچسب جدید…"
                        @keyup.enter.prevent="addTag"
                    />
                    <button type="button" class="join-item btn" @click="addTag">افزودن</button>
                  </div>
                  <div class="flex flex-wrap gap-2">
                    <span
                        v-for="(t, i) in tags"
                        :key="t + i"
                        class="badge badge-outline gap-1"
                    >
                      {{ t }}
                      <button type="button" class="btn btn-xs btn-ghost" @click="removeTag(i)" aria-label="حذف">✕</button>
                    </span>
                  </div>
                </div>
                <p class="text-xs opacity-60 mt-1">برای وارد کردن سریع: برچسب‌ها را با «,» جدا کنید.</p>
              </div>
            </div>
          </div>

          <!-- Attachments -->
          <div class="card bg-base-100 border border-base-300/70">
            <div class="card-body">
              <div class="flex items-start justify-between gap-4">
                <div>
                  <h2 class="card-title text-base">فایل‌های ضمیمه</h2>
                  <p class="text-sm opacity-70">تصویر، PDF، Word، Excel</p>
                </div>
                <div class="form-control">
                  <label class="label cursor-pointer gap-3">
                    <span class="label-text text-xs">ارسال محتوای فایل‌ها داخل JSON (Base64)</span>
                    <input type="checkbox" class="toggle toggle-sm" v-model="embedFiles" />
                  </label>
                  <p class="text-xs opacity-60 mt-1" v-if="embedFiles">
                    با این گزینه فایل‌ها در فیلد <code>attachments</code> به‌صورت Base64 ارسال می‌شوند.
                  </p>
                  <p class="text-xs text-warning mt-1" v-else-if="files.length">
                    فایل‌ها انتخاب شده‌اند اما ارسال Base64 غیرفعال است؛ با ثبت سند، فایل‌ها به‌صورت جداگانه (multipart) آپلود خواهند شد.
                  </p>
                </div>
              </div>

              <input
                  ref="fileInput"
                  type="file"
                  class="file-input file-input-bordered w-full"
                  multiple
                  accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
                  @change="onFilesSelected"
              />

              <div v-if="files.length" class="mt-4">
                <div class="overflow-x-auto">
                  <table class="table table-zebra">
                    <thead>
                    <tr>
                      <th>#</th>
                      <th>نام</th>
                      <th>نوع</th>
                      <th>حجم</th>
                      <th></th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="(f, i) in files" :key="f.key">
                      <td>{{ i + 1 }}</td>
                      <td class="truncate max-w-[220px]">{{ f.file.name }}</td>
                      <td class="text-xs">{{ f.file.type || '—' }}</td>
                      <td class="text-xs">{{ displaySize(f.file.size) }}</td>
                      <td>
                        <button type="button" class="btn btn-ghost btn-sm" @click="removeFile(i)">حذف</button>
                      </td>
                    </tr>
                    </tbody>
                  </table>
                </div>

                <div v-if="firstImageUrl" class="mt-3">
                  <div class="text-sm opacity-70 mb-1">پیش‌نمایش تصویر اول:</div>
                  <img :src="firstImageUrl" alt="preview" class="max-h-64 rounded-box border border-base-300/60" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Side column -->
        <div class="space-y-4">
          <div class="card bg-base-100 border border-base-300/70">
            <div class="card-body">
              <div class="form-control">
                <label class="label"><span class="label-text font-medium">منبع (source)</span></label>
                <input v-model.trim="source" type="text" class="input input-bordered" placeholder="مثلاً: blog, csv_import" />
              </div>

              <div class="form-control">
                <label class="label"><span class="label-text font-medium">زبان</span></label>
                <select v-model="lang" class="select select-bordered">
                  <option value="fa">fa (فارسی)</option>
                  <option value="en">en (English)</option>
                </select>
              </div>

              <div class="form-control">
                <label class="label"><span class="label-text font-medium">تاریخ و زمان (جلالی)</span></label>
                <!-- Shows Jalali, emits Gregorian 'YYYY-MM-DDTHH:mm' -->
                <DatePicker
                    v-model="createdLocal"
                    type="datetime"
                    format="YYYY-MM-DD[T]HH:mm"
                    display-format="jYYYY/jMM/jDD HH:mm"
                    :editable="true"
                    :auto-submit="true"
                    class="w-full"
                />
                <p class="text-xs opacity-60 mt-1">
                  نمایش جلالی، ذخیره به گرگوری. اگر خالی باشد، زمان فعلی (UTC) ارسال می‌شود.
                </p>
              </div>

              <div class="divider my-2"></div>

              <div class="flex items-center gap-2">
                <button type="submit" class="btn btn-primary" :disabled="submitting">
                  <span v-if="!submitting">ذخیره</span>
                  <span v-else class="loading loading-spinner loading-sm"></span>
                </button>
                <button type="button" class="btn" @click="resetForm" :disabled="submitting">بازنشانی</button>
              </div>

              <p v-if="serverId" class="mt-3 text-sm">
                شناسهٔ ثبت: <code class="font-mono">{{ serverId }}</code>
                <RouterLink class="link link-primary ml-2" :to="{ name: 'doc', params: { id: serverId } }">مشاهده</RouterLink>
              </p>

              <div v-if="error" class="alert alert-error mt-3">
                {{ error }}
              </div>
              <div v-if="success" class="alert alert-success mt-3">
                سند با موفقیت ثبت شد.
              </div>
            </div>
          </div>

          <div class="card bg-base-100 border border-base-300/70">
            <div class="card-body">
              <h3 class="card-title text-base">راهنما</h3>
              <ul class="list-disc pr-5 text-sm space-y-1 opacity-80">
                <li>برچسب‌ها را می‌توانید با «افزودن» اضافه کنید یا با «,» از هم جدا نمایید.</li>
                <li>اگر «ارسال Base64» فعال باشد، فایل‌ها در فیلد <code>attachments</code> داخل JSON ارسال می‌شوند (مثل نمونهٔ cURL).</li>
                <li>اگر غیرفعال باشد، پس از ساخت سند، فایل‌ها به آدرس <code>/api/documents/:id/assets</code> به‌صورت multipart آپلود می‌شوند.</li>
              </ul>
            </div>
          </div>
        </div>
      </form>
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
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import DatePicker from 'vue3-persian-datetime-picker'
import { useAuth } from '@/composables/useAuth'

const API_POST = 'http://localhost:8080/api/documents'
const API_UPLOAD = (id: string) => `http://localhost:8080/api/documents/${id}/assets`

// auth header (if you use auth)
const { authHeader } = useAuth()

// --- Form state
const title = ref<string>('')
const body = ref<string>('')
const source = ref<string>('blog')
const lang = ref<'fa' | 'en'>('fa')

// DatePicker emits Gregorian 'YYYY-MM-DDTHH:mm'
const createdLocal = ref<string>('')

// tags
const tags = ref<string[]>([])
const tagInput = ref<string>('')

// files
type ChosenFile = { key: string; file: File; dataUrl?: string }
const files = ref<ChosenFile[]>([])
const fileInput = ref<HTMLInputElement | null>(null)

// default ON (matches your backend that accepts JSON attachments)
const embedFiles = ref<boolean>(true)

// UI state
const submitting = ref<boolean>(false)
const success = ref<boolean>(false)
const error = ref<string | null>(null)
const serverId = ref<string | null>(null)

// --- Tag helpers
function addTag() {
  const raw = tagInput.value.trim()
  if (!raw) return
  raw
      .split(',')
      .map(s => s.trim())
      .filter(Boolean)
      .forEach(t => {
        if (!tags.value.includes(t)) tags.value.push(t)
      })
  tagInput.value = ''
}
function removeTag(i: number) { tags.value.splice(i, 1) }

// --- File helpers
function onFilesSelected(e: Event) {
  const input = e.target as HTMLInputElement
  const list = input.files
  if (!list) return
  const arr: ChosenFile[] = []
  for (let i = 0; i < list.length; i++) {
    const f = list.item(i)!
    arr.push({ key: `${f.name}-${f.size}-${f.lastModified}-${i}`, file: f })
  }
  files.value = arr
  if (embedFiles.value) {
    readAllAsDataUrl()
  }
}

async function readAllAsDataUrl() {
  for (const cf of files.value) {
    if (cf.dataUrl) continue
    cf.dataUrl = await readAsDataURL(cf.file)
  }
}
function readAsDataURL(f: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = reject
    reader.readAsDataURL(f)
  })
}

function removeFile(i: number) {
  files.value.splice(i, 1)
  if (fileInput.value) fileInput.value.value = ''
}

const firstImageUrl = computed(() => {
  const img = files.value.find(f => f.file.type.startsWith('image/'))
  return img?.dataUrl || (img ? URL.createObjectURL(img.file) : '')
})

// --- Util
function displaySize(bytes: number) {
  if (!isFinite(bytes) || bytes <= 0) return '—'
  const units = ['B','KB','MB','GB','TB']
  const i = Math.floor(Math.log(bytes)/Math.log(1024))
  return `${(bytes/Math.pow(1024,i)).toFixed(1)} ${units[i]}`
}
function toIsoOrNow(localDT: string) {
  // localDT is 'YYYY-MM-DDTHH:mm'
  if (!localDT) return new Date().toISOString()
  const d = new Date(localDT)
  // Interpret as local time; convert to UTC ISO
  return new Date(
      d.getFullYear(), d.getMonth(), d.getDate(), d.getHours(), d.getMinutes(), 0, 0
  ).toISOString()
}

// --- Multipart upload (if embedFiles is OFF)
async function uploadFilesMultipart(docId: string) {
  if (!files.value.length) return
  const fd = new FormData()
  files.value.forEach(f => fd.append('files', f.file, f.file.name))
  const resp = await fetch(API_UPLOAD(docId), {
    method: 'POST',
    headers: {
      ...authHeader(),
      // no Content-Type here; browser sets multipart boundary
    },
    body: fd,
  })
  if (!resp.ok) {
    const text = await resp.text().catch(() => '')
    throw new Error(`آپلود فایل‌ها ناموفق بود — ${text || ''}`)
  }
  return await resp.json()
}

// --- Submit
async function submitForm() {
  error.value = null
  success.value = false
  serverId.value = null

  if (!title.value.trim()) {
    error.value = 'عنوان الزامی است.'
    return
  }

  submitting.value = true
  try {
    // Build attachments if needed (Base64 JSON)
    let attachments:
        | Array<{ name: string; type: string | null; data_url: string }>
        | undefined

    if (files.value.length && embedFiles.value) {
      await readAllAsDataUrl()
      attachments = files.value.map(f => ({
        name: f.file.name,
        type: f.file.type || null,
        data_url: f.dataUrl || '',
      }))
    }

    const payload: any = {
      title: title.value.trim(),
      body: body.value || '',
      tags: tags.value,
      source: source.value || '',
      lang: lang.value || 'fa',
      created_at: toIsoOrNow(createdLocal.value),
      assets_meta: files.value.map(f => ({
        name: f.file.name,
        type: f.file.type || null,
        size: f.file.size,
      })),
    }
    if (attachments?.length) payload.attachments = attachments

    const resp = await fetch(API_POST, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader(),
      },
      body: JSON.stringify(payload),
    })

    if (!resp.ok) {
      const text = await resp.text().catch(() => '')
      throw new Error(`HTTP ${resp.status} — ${text || 'ارسال ناموفق'}`)
    }

    const json = await resp.json().catch(() => ({}))
    const id = String(json?.id || '')
    if (id) serverId.value = id

    // If we didn’t send attachments in JSON, upload multipart now
    if (id && files.value.length && !embedFiles.value) {
      await uploadFilesMultipart(id)
    }

    success.value = true
  } catch (e: any) {
    error.value = e?.message || 'خطای نامشخص'
  } finally {
    submitting.value = false
  }
}

function resetForm(clearFiles = true) {
  title.value = ''
  body.value = ''
  source.value = 'blog'
  lang.value = 'fa'
  createdLocal.value = ''
  tags.value = []
  tagInput.value = ''
  if (clearFiles) {
    files.value = []
    if (fileInput.value) fileInput.value.value = ''
  }
}
</script>

<style scoped>
/* Ensure RTL for content inputs as you use Persian by default */
:deep(textarea), :deep(input), :deep(select) { direction: rtl; }
</style>
