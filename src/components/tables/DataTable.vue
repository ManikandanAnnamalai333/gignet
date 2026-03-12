<template>
  <div class="fp-wrapper">
    <!-- Compact Header: Search + Export -->
    <div class="fp-header-top">
      <div class="fp-search-group">
        <div class="fp-search-box">
          <!-- <svg class="fp-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg> -->
          <input
            v-model="searchQuery"
            class="fp-search-input"
            placeholder="Search portfolio..."
            @input="currentPage = 1"
          />
          <button v-if="searchQuery" class="fp-clear-btn" @click="searchQuery = ''; currentPage = 1">✕</button>
        </div>
      </div>

      <div class="fp-header-actions">
        <button 
          class="fp-btn-excel" 
          :disabled="xlsxLoading || filteredData.length === 0"
          @click="downloadExcel"
        >
          <svg v-if="!xlsxLoading" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="12" y1="11" x2="12" y2="17"/><polyline points="9,14 12,17 15,14"/>
          </svg>
          <span class="spinner" v-else></span>
          Export
        </button>
      </div>
    </div>

    <!-- Table Container -->
    <div class="fp-table-area">
      <table class="fp-table">
        <thead>
          <tr>
            <th
              v-for="col in columns"
              :key="col.key"
              :class="['fp-th', col.sortable !== false && 'fp-th--sort', sortKey === col.key && 'fp-th--active']"
              :style="col.width ? { width: col.width, minWidth: col.width } : {}"
              @click="col.sortable !== false && toggleSort(col.key)"
            >
              <div class="fp-th-content">
                {{ col.label }}
                <span v-if="col.sortable !== false" class="fp-sort-icon">
                  <svg viewBox="0 0 10 14" fill="currentColor">
                    <path :opacity="sortKey === col.key && sortDir === 'asc' ? 1 : 0.3" d="M5 0L9.33 5H.67L5 0z"/>
                    <path :opacity="sortKey === col.key && sortDir === 'desc' ? 1 : 0.3" d="M5 14L.67 9h8.66L5 14z"/>
                  </svg>
                </span>
              </div>
            </th>
          </tr>
        </thead>

        <tbody>
          <tr v-if="paginatedData.length === 0">
            <td :colspan="columns.length" class="fp-td-empty">No records matching your search.</td>
          </tr>
          <tr
            v-for="(row, i) in paginatedData"
            :key="i"
            class="fp-row"
            :class="{ 'fp-row--alt': i % 2 === 1 }"
            @click="$emit('row-click', row)"
          >
            <td
              v-for="col in columns"
              :key="col.key"
              class="fp-td"
              :class="tdClasses(col, row[col.key])"
            >
              <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
                <span v-if="col.format" v-html="col.format(row[col.key], row)" />
                <span v-else-if="col.type === 'number'">{{ fmtNum(row[col.key], col.decimals ?? 0) }}</span>
                <span v-else-if="col.type === 'percent'">{{ fmtPct(row[col.key]) }}</span>
                <span v-else>{{ row[col.key] ?? '—' }}</span>
              </slot>
            </td>
          </tr>
        </tbody>

        <!-- Totals Footer (Cyan Styling) -->
        <tfoot v-if="hasTotals">
          <tr class="fp-totals-row">
            <td
              v-for="(col, ci) in columns"
              :key="col.key"
              class="fp-td"
              :class="[
                (col.align === 'right' || col.type === 'number' || col.type === 'percent') ? 'fp-td--right' : '',
                col.colorize ? colorClass(colTotal(col)) : '',
              ]"
            >
              <template v-if="ci === totalLabelIndex">
                <span class="fp-total-label">{{ totalLabel }}</span>
              </template>
              <template v-else-if="col.totals">
                <span class="fp-total-val">
                  <template v-if="col.type === 'percent'">{{ fmtPct(colTotal(col)) }}</template>
                  <template v-else>{{ fmtNum(colTotal(col), col.decimals ?? 0) }}</template>
                </span>
              </template>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>

    <!-- Bottom Footer: Info + Pagination -->
    <div class="fp-footer">
      <div class="fp-footer-info">
        Showing {{ rangeStart }} to {{ rangeEnd }} of {{ filteredData.length }} entries
      </div>
      
      <div class="fp-footer-controls">
        <select class="fp-select" v-model="pageSize" @change="currentPage = 1">
          <option v-for="n in pageSizeOptions" :key="n" :value="n">{{ n }} / page</option>
        </select>

        <div class="fp-pagination">
          <button class="fp-pg-btn" :disabled="currentPage === 1" @click="currentPage--">‹</button>
          <button
            v-for="p in visiblePages"
            :key="p.key"
            class="fp-pg-btn"
            :class="{ 'active': p.val === currentPage, 'ellipsis': p.val === '…' }"
            :disabled="p.val === '…'"
            @click="p.val !== '…' && (currentPage = p.val)"
          >{{ p.val }}</button>
          <button class="fp-pg-btn" :disabled="currentPage === totalPages" @click="currentPage++">›</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  columns:         { type: Array,   required: true },
  data:            { type: Array,   default: () => [] },
  defaultPerPage:  { type: Number,  default: 15 },
  pageSizeOptions: { type: Array,   default: () => [10, 15, 25, 50, 100] },
  totalLabel:      { type: String,  default: 'Total :' },
  totalLabelCol:   { type: Number,  default: null },
  searchFields:    { type: Array,   default: null },
  exportFilename:  { type: String,  default: 'Portfolio_Export' }
})

const emit = defineEmits(['row-click'])

// ── State ──────────────────────────────────────────────────
const searchQuery = ref('')
const currentPage = ref(1)
const pageSize    = ref(props.defaultPerPage)
const sortKey     = ref('')
const sortDir     = ref('asc')
const xlsxLoading = ref(false)

// ── Logic: Filter & Sort ────────────────────────────────────
const searchableKeys = computed(() => props.searchFields ?? props.columns.map(c => c.key))

const filteredData = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  let rows = [...props.data]

  if (q) {
    rows = rows.filter(row => 
      searchableKeys.value.some(k => String(row[k] ?? '').toLowerCase().includes(q))
    )
  }

  if (sortKey.value) {
    rows.sort((a, b) => {
      const av = a[sortKey.value] ?? ''
      const bv = b[sortKey.value] ?? ''
      const cmp = typeof av === 'number' && typeof bv === 'number'
        ? av - bv
        : String(av).localeCompare(String(bv), undefined, { numeric: true, sensitivity: 'base' })
      return sortDir.value === 'asc' ? cmp : -cmp
    })
  }
  return rows
})

// ── Logic: Pagination ───────────────────────────────────────
const totalPages    = computed(() => Math.max(1, Math.ceil(filteredData.value.length / pageSize.value)))
const rangeStart    = computed(() => filteredData.value.length ? (currentPage.value - 1) * pageSize.value + 1 : 0)
const rangeEnd      = computed(() => Math.min(currentPage.value * pageSize.value, filteredData.value.length))
const paginatedData = computed(() => filteredData.value.slice(rangeStart.value - 1, rangeEnd.value))

watch(totalPages, n => { if (currentPage.value > n) currentPage.value = Math.max(1, n) })

const visiblePages = computed(() => {
  const total = totalPages.value, cur = currentPage.value, raw = []
  if (total <= 5) {
    for (let i = 1; i <= total; i++) raw.push(i)
  } else {
    raw.push(1)
    if (cur > 3) raw.push('…')
    for (let p = Math.max(2, cur - 1); p <= Math.min(total - 1, cur + 1); p++) raw.push(p)
    if (cur < total - 2) raw.push('…')
    raw.push(total)
  }
  return raw.map((v, i) => ({ key: `pg-${v}-${i}`, val: v }))
})

// ── Logic: Totals ───────────────────────────────────────────
const hasTotals = computed(() => props.columns.some(c => c.totals))
const totalLabelIndex = computed(() => {
  if (props.totalLabelCol !== null) return props.totalLabelCol
  let idx = 0
  props.columns.forEach((c, i) => { if (!c.totals) idx = i })
  return idx
})

function colTotal(col) {
  const vals = filteredData.value.map(r => Number(r[col.key]) || 0)
  if (col.type === 'percent') return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0
  return vals.reduce((a, b) => a + b, 0)
}

// ── Helpers ─────────────────────────────────────────────────
const toggleSort = (key) => {
  sortDir.value = (sortKey.value === key && sortDir.value === 'asc') ? 'desc' : 'asc'
  sortKey.value = key
}

const fmtNum = (v, d = 0) => v == null || v === '' ? '—' : Number(v).toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })
const fmtPct = (v) => v == null || v === '' ? '—' : (Number(v) > 0 ? '+' : '') + Number(v).toFixed(2) + '%'
const colorClass = (v) => { const n = Number(v); return isNaN(n) || n === 0 ? '' : (n < 0 ? 'fp-neg' : 'fp-pos') }
const tdClasses = (col, val) => [
  col.align === 'right' || col.type === 'number' || col.type === 'percent' ? 'fp-td--right' : '',
  col.type === 'link' ? 'fp-td--link' : '',
  col.colorize ? colorClass(val) : ''
]

// ── Excel Export ───────────────────────────────────────────
async function downloadExcel() {
  xlsxLoading.value = true
  try {
    const s = document.createElement('script')
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'
    await new Promise((res) => { s.onload = res; document.head.appendChild(s) })
    
    const headers = props.columns.map(c => c.label)
    const body = filteredData.value.map(row => props.columns.map(col => row[col.key] ?? ''))
    if (hasTotals.value) {
      body.push(props.columns.map((c, i) => i === totalLabelIndex.value ? props.totalLabel : (c.totals ? colTotal(c) : '')))
    }
    
    const wb = window.XLSX.utils.book_new()
    const ws = window.XLSX.utils.aoa_to_sheet([headers, ...body])
    window.XLSX.utils.book_append_sheet(wb, ws, 'Portfolio')
    window.XLSX.writeFile(wb, `${props.exportFilename}.xlsx`)
  } finally { xlsxLoading.value = false }
}
</script>

<style scoped>
/* 
   ═══════════════════════════════════════════════════════════
   COMPACT FINANCIAL DESIGN
   ═══════════════════════════════════════════════════════════ 
*/
.fp-wrapper {
  /* Dynamic Palette */
  --fp-green:      #42ca42;   /* Vibrant Header Green */
  --fp-cyan:       #bcf2ff;   /* Distinct Total Cyan */
  --fp-border:     #e2e8f0;
  --fp-bg:         var(--intg-surface, #ffffff);
  --fp-bg-alt:     var(--intg-surface2, #f8fafc);
  --fp-text:       var(--intg-text, #1e293b);
  --fp-accent:     var(--intg-accent, #3b82f6);

  font-family: 'IBM Plex Sans', -apple-system, sans-serif;
  font-size: 0.875rem;
  color: var(--fp-text);
  background: var(--fp-bg);
  border: 1px solid var(--fp-border);
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  /* position: absolute; */
  /* z-index: -1; */
}

/* Header / Search */
.fp-header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: var(--fp-bg);
  border-bottom: 1px solid var(--fp-border);
}

.fp-search-box {
  /* position: relative; */
   z-index: 10; 
  width: 240px;
}

.fp-search-icon {
  position: absolute;
  left: 8px;
  top: 50%;
  transform: translateY(-50%);
  width: 13px;
  height: 13px;
  color: #94a3b8;
}

.fp-search-input {
  width: 100%;
  padding: 5px 28px 5px 28px;
  border: 1px solid var(--fp-border);
  border-radius: 4px;
  /* font-size: 12px; */
  background: var(--fp-bg-alt);
  color: var(--fp-text);
  outline: none;
  transition: all 0.2s;
}

.fp-search-input:focus {
  border-color: var(--fp-accent);
  background: var(--fp-bg);
  box-shadow: 0 0 0 2px var(--intg-accent-soft, rgba(59,130,246,0.1));
}

.fp-clear-btn {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  background: none; border: none; cursor: pointer; color: #94a3b8; font-size: 10px;
}

/* Excel Button */
.fp-btn-excel {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  background: var(--fp-bg);
  border: 1px solid var(--fp-border);
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  color: var(--fp-text);
  transition: all 0.1s;
}
.fp-btn-excel:hover:not(:disabled) { background: var(--fp-bg-alt); border-color: #cbd5e1; }
.fp-btn-excel .icon { width: 14px; height: 14px; }

/* Table Core */
.fp-table-area {
  overflow-x: auto;
  width: 100%;
}

.fp-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: auto;
}

.fp-th {
  background: var(--intg-accent);
  color: #ffffff;
  padding: 6px 8px;
  font-weight: 600;
  text-align: left;
  border-right: 1px solid rgba(255,255,255,0.15);
  white-space: nowrap;
  user-select: none;
}

.fp-th--sort { cursor: pointer; }
.fp-th--sort:hover { background:var(--intg-accent) }
.fp-th--active { background: #2ea32e; }

.fp-th-content { display: flex; align-items: center; gap: 4px; }
.fp-sort-icon svg { width: 8px; height: 11px; }

.fp-td {
  padding: 5px 8px;
  border-bottom: 1px solid var(--fp-border);
  border-right: 1px solid var(--fp-border);
  white-space: nowrap;
}
.fp-td:last-child { border-right: none; }

.fp-row--alt { background: var(--fp-bg-alt); }
.fp-row:hover { background: rgba(59,130,246,0.04) !important; }

/* Alignment & Links */
.fp-td--right { text-align: right; font-variant-numeric: tabular-nums; }
.fp-td--link { color: #2563eb; cursor: pointer; text-decoration: none; }
.fp-td--link:hover { text-decoration: underline; }

.fp-neg { color: #dc2626 !important; font-weight: 600; }
.fp-pos { color: #16a34a !important; font-weight: 600; }

/* Totals styling matching screenshot */
.fp-totals-row { background: var(--fp-cyan); }
.fp-totals-row .fp-td {
  border-top: 1px solid #99d6e4;
  font-weight: 700;
  color: #0f172a;
}
.fp-total-label { text-transform: none; font-size: 11.5px; text-align: right; display: block; }

/* Footer */
.fp-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: var(--fp-bg);
  border-top: 1px solid var(--fp-border);
}

.fp-footer-info { font-size: 11px; color: #64748b; }
.fp-footer-controls { display: flex; align-items: center; gap: 12px; }

.fp-select {
  padding: 3px 6px;
  border: 1px solid var(--fp-border);
  border-radius: 4px;
  font-size: 11px;
  background: var(--fp-bg);
  color: var(--fp-text);
}

.fp-pagination { display: flex; gap: 2px; }
.fp-pg-btn {
  min-width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--fp-border);
  background: var(--fp-bg);
  border-radius: 3px;
  cursor: pointer;
  font-size: 11px;
  color: var(--fp-text);
}
.fp-pg-btn:hover:not(:disabled) { background: var(--fp-bg-alt); }
.fp-pg-btn.active { background: var(--fp-accent); color: #fff; border-color: var(--fp-accent); }
.fp-pg-btn.ellipsis { border: none; cursor: default; }
.fp-pg-btn:disabled { opacity: 0.4; cursor: not-allowed; }

/* Dark Mode Support */
[data-theme="dark"] .fp-wrapper {
  --fp-green: #1b5e20;
  --fp-cyan:  #0c2d35;
  --fp-border: #334155;
}
[data-theme="dark"] .fp-totals-row .fp-td { color: #5bc0de; border-top-color: #1e3a44; }
[data-theme="dark"] .fp-row:hover { background: rgba(255,255,255,0.03) !important; }
[data-theme="dark"] .fp-td--link { color: #60a5fa; }

/* Spinner */
.spinner {
  width: 12px; height: 12px;
  border: 2px solid rgba(0,0,0,0.1);
  border-top-color: var(--fp-accent);
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>