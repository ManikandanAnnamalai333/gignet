<template>
  <div class="topnav-wrap" :class="{ 'is-floating': ui.topbarStyle === 'floating' }">
    <nav class="topnav" :class="[
        `style-${ui.topbarStyle}`,
        { 'is-scrolled': scrolled, 'is-dark': ui.isDark, 'is-blur': ui.topbarBlur }
      ]" :style="topnavStyle">
      <!-- ── Logo ── -->
      <div class="t-logo">
        <div class="logo-gem">
          <img :src="ui.fulllogosvg()" alt="Integrated logo" />
        </div>
      </div>

      <!-- ── Desktop Nav Items ── -->
      <div class="t-nav desktop-only">
        <div v-for="link in allLinks" :key="link.id" class="t-item" ref="dropRefs">
          <button class="t-btn" :class="{ active: ui.dropId === link.id || ui.activeId === link.id }"
            @click="handleDrop(link.id)">
            <img :src="link.icon" class="t-btn-icon" alt="icon" />
            <span>{{ link.label }}</span>
            <svg class="t-chev" :class="{ rotated: ui.dropId === link.id }" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
            <span v-if="ui.showBadges && link.badge" class="t-badge">{{ link.badge }}</span>
          </button>

          <!-- Dropdown -->
          <Transition name="dropdown">
            <div v-if="ui.dropId === link.id" class="t-dropdown" @click.stop>
              <div class="drop-header">
                <div class="drop-icon-wrap">
                  <img :src="link.icon" alt="icon" class="drop-header-img" />
                </div>
                <div>
                  <div class="drop-title">{{ link.label }}</div>
                  <div class="drop-sub">{{ link.desc }}</div>
                </div>
              </div>
              <div class="drop-grid">
                <div v-for="sec in link.sections" :key="sec.title" class="drop-col">
                  <div class="drop-col-title">{{ sec.title }}</div>
                  <a v-for="lnk in sec.links" :key="lnk.t" href="#" class="drop-lnk"
                    @click.prevent="handleDropLink(link.id)">
                    <div class="drop-lnk-ico">{{ lnk.i }}</div>
                    <div class="drop-lnk-body">
                      <span class="drop-lnk-txt">{{ lnk.t }}</span>
                      <span v-if="lnk.d" class="drop-lnk-desc">{{ lnk.d }}</span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <!-- ── Right Tools ── -->
      <div class="t-right">

        <!-- Search -->
        <div v-if="ui.showSearch" class="t-search desktop-only" :class="{ focused: searchFocused }">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input v-model="searchQuery" type="text" placeholder="Search…" @focus="searchFocused = true"
            @blur="searchFocused = false" />
          <kbd v-if="!searchFocused && !searchQuery" class="search-kbd">⌘K</kbd>
        </div>

        <!-- Notifications -->
        <div v-if="ui.showNotifs" class="notif-wrap desktop-only" ref="notifWrapRef">
          <button class="icon-btn" :class="{ active: ui.notifOpen }" @click.stop="ui.notifOpen = !ui.notifOpen"
            title="Notifications">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 01-3.46 0" />
            </svg>
            <span class="notif-dot" />
          </button>

          <Transition name="popup">
            <div v-if="ui.notifOpen" class="notif-panel" @click.stop>
              <div class="notif-head">
                <span class="notif-title">Notifications</span>
                <span class="notif-count">3 new</span>
              </div>
              <div class="notif-list">
                <div v-for="(n, i) in notifications" :key="i" class="notif-item" :class="{ unread: n.unread }">
                  <div class="notif-ico">{{ n.icon }}</div>
                  <div class="notif-body">
                    <div class="notif-msg">{{ n.msg }}</div>
                    <div class="notif-time">{{ n.time }}</div>
                  </div>
                  <div v-if="n.unread" class="notif-pip" />
                </div>
              </div>
              <button class="notif-all">View all notifications</button>
            </div>
          </Transition>
        </div>
        <button class="icon-btn theme-toggle" :title="ui.isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
          @click="ui.setTheme(ui.isDark ? 'light' : 'dark')">
          <!-- Sun icon (shown in dark mode → click to go light) -->
          <Transition name="theme-icon" mode="out-in">
            <svg v-if="ui.isDark" key="sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
            <!-- Moon icon (shown in light mode → click to go dark) -->
            <svg v-else key="moon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </Transition>
        </button>
        <!-- Settings -->
        <button class="icon-btn desktop-only" @click="ui.openSettings()" title="Settings">                   
           <svg xmlns="http://www.w3.org/2000/svg"  width="24" height="24"  viewBox="0 0 24 24"  fill="currentColor">
            <path d="M19.14,12.94a7.49,7.49,0,0,0,.05-.94,7.49,7.49,0,0,0-.05-.94l2.11-1.65a.5.5,0,0,0,.12-.64l-2-3.46a.5.5,0,0,0-.6-.22l-2.49,1a7.28,7.28,0,0,0-1.63-.94l-.38-2.65A.5.5,0,0,0,13.78,2H10.22a.5.5,0,0,0-.49.41L9.35,5.06a7.28,7.28,0,0,0-1.63.94l-2.49-1a.5.5,0,0,0-.6.22l-2,3.46a.5.5,0,0,0,.12.64L4.86,11.06a7.49,7.49,0,0,0-.05.94,7.49,7.49,0,0,0,.05.94L2.75,14.59a.5.5,0,0,0-.12.64l2,3.46a.5.5,0,0,0,.6.22l2.49-1a7.28,7.28,0,0,0,1.63.94l.38,2.65a.5.5,0,0,0,.49.41h3.56a.5.5,0,0,0,.49-.41l.38-2.65a7.28,7.28,0,0,0,1.63-.94l2.49,1a.5.5,0,0,0,.6-.22l2-3.46a.5.5,0,0,0-.12-.64ZM12,15.5A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z"/>
            </svg>
        </button>

        <!-- User -->
        <div class="user-wrap desktop-only" ref="userWrapRef">
          <button class="t-user" :class="{ active: ui.profileOpen }" @click.stop="ui.profileOpen = !ui.profileOpen">
            <div class="t-avatar">MK</div>
            <div class="t-uinfo">
              <span class="t-uname">Manikandan</span>
              <span class="t-urole">Developer</span>
            </div>
            <svg class="u-chev" :class="{ rotated: ui.profileOpen }" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          <Transition name="popup">
            <div v-if="ui.profileOpen" class="user-popup" @click.stop>
              <div class="up-head">
                <div class="up-avatar">MK</div>
                <div class="up-info">
                  <div class="up-name">Manikandan K</div>
                  <div class="up-email">mani.dev@enterprise.com</div>
                </div>
                <span class="up-status">● Online</span>
              </div>
              <div class="up-divider" />
              <div class="up-menu">
                <a href="#" class="up-lnk" @click.prevent="goProfile">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  My Profile
                </a>
                <a href="#" class="up-lnk" @click.prevent="openSettings">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M22 12h-2M4 12H2M12 4V2" />
                  </svg>
                  Account Settings
                </a>
                <a href="#" class="up-lnk" @click.prevent>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                  Appearance
                </a>
              </div>
              <div class="up-divider" />
              <button class="up-logout">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Sign Out
              </button>
            </div>
          </Transition>
        </div>

        <!-- Mobile toggle -->
        <button class="mobile-toggle" @click="ui.mobileOpen = true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="8" x2="21" y2="8" />
            <line x1="3" y1="16" x2="21" y2="16" />
          </svg>
        </button>
      </div>
    </nav>

    <!-- ── Mobile Drawer ── -->
    <Transition name="fade">
      <div v-if="ui.mobileOpen" class="mobile-overlay" @click="ui.mobileOpen = false" />
    </Transition>

    <Transition name="slide-left">
      <div v-if="ui.mobileOpen" class="mobile-drawer">
        <div class="md-header">
          <div class="t-logo">
            <div class="logo-gem" style="width:90px;height:36px;">
              <img :src="ui.fulllogosvg()" alt="logo" style="width:100%;height:100%;object-fit:contain;" />
            </div>
          </div>
          <div style="display:flex; gap:8px;">
            <button class="icon-btn md-icon-btn" @click="ui.openSettings()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.07 4.93l-1.41 1.41M22 12h-2M4 12H2M12 4V2" />
              </svg>
            </button>
            <button class="icon-btn md-icon-btn close-icon" @click="ui.mobileOpen = false">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div class="md-content">
          <div v-for="link in allLinks" :key="link.id" class="md-section">
            <button class="md-toggle" :class="{ active: mobileActiveId === link.id }"
              @click="mobileActiveId = mobileActiveId === link.id ? null : link.id">
              <div style="display:flex; align-items:center; gap:10px;">
                <img :src="link.icon" style="width:18px;height:18px;object-fit:contain;" alt="" />
                <span>{{ link.label }}</span>
              </div>
              <svg class="md-chev" :class="{ rotated: mobileActiveId === link.id }" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2.5">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <Transition name="expand">
              <div v-if="mobileActiveId === link.id" class="md-links">
                <template v-for="sec in link.sections" :key="sec.title">
                  <div class="md-sec-title">{{ sec.title }}</div>
                  <a v-for="lnk in sec.links" :key="lnk.t" href="#" class="md-lnk"
                    @click.prevent="ui.mobileOpen = false">
                    <span class="md-lnk-ico">{{ lnk.i }}</span>
                    <div>
                      <div class="md-lnk-txt">{{ lnk.t }}</div>
                      <div v-if="lnk.d" class="md-lnk-desc">{{ lnk.d }}</div>
                    </div>
                  </a>
                </template>
              </div>
            </Transition>
          </div>
        </div>

        <div class="md-footer">
          <div class="md-user">
            <div class="t-avatar" style="width:36px;height:36px;font-size:12px;border-radius:9px;">MK</div>
            <div>
              <div class="t-uname" style="color:var(--text);">Manikandan K</div>
              <div class="t-urole" style="color:var(--text-muted);">Developer</div>
            </div>
          </div>
          <button class="md-logout">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign Out
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
  import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
  import { useRouter } from 'vue-router'
  import { useUIStore } from '@/stores/ui'
  import { useNavData } from '@/composables/useNavData'

  const router = useRouter()
  const ui = useUIStore()
  const { allLinks } = useNavData()

  const scrolled = ref(false)
  const searchQuery = ref('')
  const searchFocused = ref(false)
  const mobileActiveId = ref(null)
  const notifWrapRef = ref(null)
  const userWrapRef = ref(null)

  const notifications = [
    { icon: '📊', msg: 'Revenue report is ready', time: '2 min ago', unread: true },
    { icon: '🔔', msg: 'New user registered', time: '1 hr ago', unread: true },
    { icon: '✅', msg: 'Deployment successful', time: '3 hr ago', unread: false },
    { icon: '📦', msg: 'Inventory low on SKU-42', time: '5 hr ago', unread: false },
  ]

  // ── Blue navbar color — same in light & dark
  const NAV_BG = '#1c355e'
  const NAV_BG_DARK = '#0f1e38'
  const NAV_BORDER = 'rgba(255,255,255,0.08)'
  const NAV_HOVER = 'rgba(255,255,255,0.10)'
  const NAV_ACTIVE = 'rgba(255,255,255,0.16)'

  const topnavStyle = computed(() => {
    const baseBg = ui.isDark ? NAV_BG_DARK : NAV_BG
    if (ui.topbarStyle === 'floating') {
      return {
        background: ui.isDark ? 'rgba(15,30,56,0.92)' : 'rgba(28,53,94,0.92)',
        backdropFilter: ui.topbarBlur ? 'blur(24px) saturate(160%)' : 'none',
        border: `1px solid ${NAV_BORDER}`,
        borderRadius: '14px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      }
    }
    if (ui.topbarStyle === 'compact') {
      return {
        background: baseBg,
        backdropFilter: ui.topbarBlur ? 'blur(16px)' : 'none',
        borderBottom: `1px solid ${NAV_BORDER}`,
        height: '50px',
      }
    }
    return {
      background: baseBg,
      backdropFilter: ui.topbarBlur ? 'blur(20px)' : 'none',
      borderBottom: `1px solid ${NAV_BORDER}`,
      boxShadow: scrolled.value ? '0 4px 20px rgba(0,0,0,0.35)' : '0 1px 0 rgba(255,255,255,0.06)',
    }
  })

  function handleDrop(id) {
    ui.openDrop(id)
    ui.activeId = id
  }
  function handleDropLink(linkId) {
    ui.activeId = linkId
    ui.closeAll()
  }
  function goProfile() {
    ui.profileOpen = false
    try { router.push('/profile') } catch { }
  }
  function openSettings() {
    ui.profileOpen = false
    ui.openSettings()
  }
  function handleScroll() { scrolled.value = window.scrollY > 10 }
  function handleClickOutside(e) {
    if (!notifWrapRef.value?.contains(e.target)) ui.notifOpen = false
    if (!userWrapRef.value?.contains(e.target)) ui.profileOpen = false
    if (!e.target.closest('.t-item')) ui.dropId = null
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll)
    document.addEventListener('mousedown', handleClickOutside)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll)
    document.removeEventListener('mousedown', handleClickOutside)
  })
</script>

<style scoped>
  /* ─── CSS custom props scoped to the blue navbar ──────────────────── */
  /* All nav-element colours are white-on-blue; popups use the global tokens */
  .topnav-wrap {
    --nb-text: rgba(255, 255, 255, 0.92);
    --nb-muted: rgba(255, 255, 255, 0.50);
    --nb-hover: rgba(255, 255, 255, 0.10);
    --nb-active: rgba(255, 255, 255, 0.16);
    --nb-border: rgba(255, 255, 255, 0.12);
    --nb-input: rgba(255, 255, 255, 0.10);
    --nb-kbd: rgba(255, 255, 255, 0.14);
    position: sticky;
    top: 0;
    z-index: 200;
  }

  .topnav-wrap.is-floating {
    padding: 10px 16px 0;
    background: transparent;
  }

  /* ── Nav shell ───────────────────────────────────────────────────── */
  .topnav {
    height: 62px;
    display: flex;
    align-items: center;
    padding: 0 20px;
    gap: 0;
    position: relative;
    transition: background 0.25s ease, box-shadow 0.25s ease;
  }

  .topnav.style-compact {
    height: 50px;
  }

  /* ── Logo ─────────────────────────────────────────────────────────── */
  .t-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-right: 24px;
    flex-shrink: 0;
  }

  .logo-gem {
    width: 118px;
    height: 44px;
    border-radius: 8px;
    background-color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    flex-shrink: 0;
    box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
  }

  .logo-gem img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    padding: 4px;
  }

  /* ── Desktop nav items ──────────────────────────────────────────── */
  .t-nav {
    display: flex;
    align-items: center;
    gap: 2px;
    flex: 1;
  }

  .t-item {
    position: relative;
  }

  .t-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 7px 12px;
    border-radius: 8px;
    border: none;
    background: transparent;
    color: var(--nb-text);
    /* font-size: var(--fs); font-weight: 600; font-family: inherit; */
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.18s ease, color 0.18s ease;
    position: relative;
  }

  .t-btn:hover {
    background: var(--nb-hover);
    color: var(--nb-text);
  }

  .t-btn.active {
    background: var(--nb-active);
    color: #ffffff;
    font-weight: 700;
  }

  .t-btn.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 20px;
    height: 2px;
    background: rgba(255, 255, 255, 0.8);
    border-radius: 2px 2px 0 0;
  }

  .t-btn-icon {
    width: 18px;
    height: 18px;
    object-fit: contain;
    filter: brightness(0) invert(1);
    opacity: 0.65;
    transition: opacity 0.18s ease;
  }

  .t-btn:hover .t-btn-icon,
  .t-btn.active .t-btn-icon {
    opacity: 0.95;
  }

  .t-chev {
    width: 11px;
    height: 11px;
    transition: transform var(--tr);
    color: var(--nb-muted);
  }

  .t-chev.rotated {
    transform: rotate(180deg);
    color: var(--nb-text);
  }

  .t-badge {
    font-size: 9px;
    font-weight: 800;
    min-width: 14px;
    height: 14px;
    background: var(--accent);
    color: #fff;
    border-radius: 7px;
    padding: 0 3px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  /* ── Dropdown ─────────────────────────────────────────────────────── */
  .t-dropdown {
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    min-width: 460px;
    background: var(--pop-bg);
    border: 1px solid var(--pop-border);
    border-radius: 16px;
    box-shadow: var(--shadow);
    padding: 16px;
    z-index: 500;
  }

  .drop-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-bottom: 14px;
    margin-bottom: 14px;
    border-bottom: 1px solid var(--border);
  }

  .drop-icon-wrap {
    width: 42px;
    height: 42px;
    border-radius: 10px;
    background: var(--accent-badge);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .drop-header-img {
    width: 26px;
    height: 26px;
    object-fit: contain;
  }

  .drop-title {
    font-size: 14px;
    font-weight: 800;
    color: var(--text);
  }

  .drop-sub {
    font-size: 11px;
    color: var(--text-muted);
    margin-top: 2px;
  }

  .drop-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
    gap: 20px;
  }

  .drop-col-title {
    font-size: 9px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 1.4px;
    color: var(--accent);
    margin-bottom: 8px;
    padding-bottom: 6px;
    border-bottom: 1px solid var(--border);
  }

  .drop-lnk {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px;
    border-radius: 10px;
    text-decoration: none;
    transition: background 0.15s;
    margin-bottom: 2px;
  }

  .drop-lnk:hover {
    background: var(--hover);
  }

  .drop-lnk-ico {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: var(--accent-badge);
    font-size: 15px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: background 0.15s;
  }

  .drop-lnk:hover .drop-lnk-ico {
    background: var(--accent-soft);
  }

  .drop-lnk-txt {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: var(--text);
  }

  .drop-lnk-desc {
    display: block;
    font-size: 10.5px;
    color: var(--text-muted);
    margin-top: 1px;
  }

  /* ── Right tools ─────────────────────────────────────────────────── */
  .t-right {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-left: auto;
  }

  /* Search */
  .t-search {
    display: flex;
    align-items: center;
    gap: 7px;
    background: var(--nb-input);
    border: 1px solid var(--nb-border);
    border-radius: 9px;
    padding: 7px 12px;
    color: var(--nb-muted);
    transition: all var(--tr);
  }

  .t-search.focused {
    border-color: rgba(255, 255, 255, 0.4);
    background: var(--nb-hover);
    color: var(--nb-text);
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.08);
  }

  .t-search input {
    background: none;
    border: none;
    outline: none;
    color: var(--nb-text);
    font-size: 12px;
    font-family: inherit;
    width: 130px;
  }

  .t-search input::placeholder {
    color: var(--nb-muted);
  }

  .search-kbd {
    font-size: 10px;
    color: var(--nb-muted);
    background: var(--nb-kbd);
    border: 1px solid var(--nb-border);
    border-radius: 4px;
    padding: 1px 5px;
    font-family: inherit;
  }

  /* Icon buttons on the blue bar */
  .icon-btn {
    width: 36px;
    height: 36px;
    border-radius: 9px;
    border: 1px solid var(--nb-border);
    background: var(--nb-input);
    color: var(--nb-muted);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    position: relative;
    transition: all var(--tr);
  }

  .icon-btn:hover,
  .icon-btn.active {
    background: var(--nb-active);
    color: #fff;
    border-color: rgba(255, 255, 255, 0.25);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  }

  .close-icon:hover {
    background: rgba(239, 68, 68, 0.8);
    border-color: rgba(239, 68, 68, 0.9);
    color: #fff;
  }

  /* Mobile icon buttons (inside drawer — use token vars) */
  .md-icon-btn {
    border-color: var(--nav-border);
    background: var(--nav-hover);
    color: var(--nav-muted);
  }

  .md-icon-btn:hover {
    background: var(--accent);
    color: #fff;
    border-color: var(--accent);
    box-shadow: 0 2px 12px var(--accent-glow);
  }

  .notif-wrap {
    position: relative;
  }

  .notif-dot {
    position: absolute;
    top: 7px;
    right: 7px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #f43f5e;
    border: 2px solid transparent;
    box-shadow: 0 0 6px rgba(244, 63, 94, 0.7);
  }

  /* Notifications panel */
  .notif-panel {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    width: 320px;
    background: var(--pop-bg);
    border: 1px solid var(--pop-border);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: var(--shadow);
    z-index: 500;
  }

  .notif-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border);
  }

  .notif-title {
    font-size: 14px;
    font-weight: 800;
    color: var(--text);
  }

  .notif-count {
    font-size: 10px;
    font-weight: 800;
    background: var(--accent-badge);
    color: var(--accent);
    padding: 2px 8px;
    border-radius: 10px;
  }

  .notif-list {
    max-height: 280px;
    overflow-y: auto;
  }

  .notif-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    cursor: pointer;
    border-bottom: 1px solid var(--border);
    transition: background 0.15s;
  }

  .notif-item:last-child {
    border-bottom: none;
  }

  .notif-item:hover {
    background: var(--hover);
  }

  .notif-item.unread {
    background: var(--nav-active);
  }

  .notif-ico {
    width: 36px;
    height: 36px;
    border-radius: 9px;
    background: var(--surface2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
  }

  .notif-body {
    flex: 1;
  }

  .notif-msg {
    font-size: 12.5px;
    font-weight: 600;
    color: var(--text);
  }

  .notif-time {
    font-size: 10.5px;
    color: var(--text-muted);
    margin-top: 2px;
  }

  .notif-pip {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent);
    flex-shrink: 0;
    box-shadow: 0 0 6px var(--accent-glow);
  }

  .notif-all {
    width: 100%;
    padding: 12px;
    border: none;
    background: transparent;
    color: var(--accent);
    font-size: 13px;
    font-weight: 700;
    font-family: inherit;
    cursor: pointer;
    border-top: 1px solid var(--border);
    transition: background 0.15s;
  }

  .notif-all:hover {
    background: var(--hover);
  }

  /* User button — sits on blue bar */
  .user-wrap {
    position: relative;
  }

  .t-user {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 4px 10px 4px 4px;
    border-radius: 10px;
    border: 1px solid var(--nb-border);
    background: var(--nb-input);
    cursor: pointer;
    transition: all var(--tr);
  }

  .t-user:hover,
  .t-user.active {
    border-color: rgba(255, 255, 255, 0.35);
    background: var(--nb-active);
  }

  .t-avatar {
    width: 30px;
    height: 30px;
    border-radius: 8px;
    background: linear-gradient(135deg, var(--accent), var(--accent-light));
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 800;
    color: #fff;
    box-shadow: 0 2px 8px var(--accent-glow);
  }

  .t-uinfo {
    text-align: left;
  }

  .t-uname {
    display: block;
    font-size: 12px;
    font-weight: 700;
    color: var(--nb-text);
  }

  .t-urole {
    display: block;
    font-size: 10px;
    color: var(--nb-muted);
  }

  .u-chev {
    width: 11px;
    height: 11px;
    color: var(--nb-muted);
    transition: transform var(--tr);
  }

  .u-chev.rotated {
    transform: rotate(180deg);
  }

  /* User popup — uses global token bg */
  .user-popup {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    width: 248px;
    background: var(--pop-bg);
    border: 1px solid var(--pop-border);
    border-radius: 16px;
    padding: 8px;
    box-shadow: var(--shadow);
    z-index: 500;
  }

  .up-head {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 8px 12px;
  }

  .up-avatar {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: linear-gradient(135deg, var(--accent), var(--accent-light));
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 800;
    color: #fff;
    flex-shrink: 0;
  }

  .up-info {
    flex: 1;
    overflow: hidden;
  }

  .up-name {
    font-size: 13px;
    font-weight: 700;
    color: var(--text);
  }

  .up-email {
    font-size: 10.5px;
    color: var(--text-muted);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .up-status {
    font-size: 10px;
    color: var(--green);
    font-weight: 700;
    white-space: nowrap;
  }

  .up-divider {
    height: 1px;
    background: var(--border);
    margin: 4px 0;
  }

  .up-menu {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .up-lnk {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 10px;
    border-radius: 9px;
    text-decoration: none;
    color: var(--text2);
    font-size: 13px;
    font-weight: 500;
    transition: all 0.15s;
  }

  .up-lnk svg {
    width: 15px;
    height: 15px;
    opacity: 0.5;
    flex-shrink: 0;
  }

  .up-lnk:hover {
    background: var(--hover);
    color: var(--accent);
  }

  .up-lnk:hover svg {
    opacity: 1;
  }

  .up-logout {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 10px;
    border-radius: 9px;
    margin-top: 2px;
    border: none;
    background: transparent;
    color: var(--red);
    font-size: 13px;
    font-weight: 700;
    font-family: inherit;
    cursor: pointer;
    transition: all 0.15s;
  }

  .up-logout svg {
    width: 15px;
    height: 15px;
  }

  .up-logout:hover {
    background: var(--red-soft);
  }

  /* Mobile toggle */
  .mobile-toggle {
    width: 36px;
    height: 36px;
    border-radius: 9px;
    border: 1px solid var(--nb-border);
    background: var(--nb-input);
    color: var(--nb-muted);
    display: none;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all var(--tr);
  }

  .mobile-toggle:hover {
    background: var(--nb-active);
    color: #fff;
  }

  /* ── Mobile Drawer ──────────────────────────────────────────────── */
  .mobile-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.55);
    backdrop-filter: blur(4px);
    z-index: 600;
  }

  .mobile-drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: 320px;
    background: var(--pop-bg);
    z-index: 700;
    display: flex;
    flex-direction: column;
    box-shadow: -20px 0 60px rgba(0, 0, 0, 0.3);
    border-left: 1px solid var(--pop-border);
  }

  .md-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px;
    border-bottom: 1px solid var(--border);
    height: 62px;
    background: var(--surface);
    flex-shrink: 0;
  }

  .md-content {
    flex: 1;
    overflow-y: auto;
  }

  .md-section {
    border-bottom: 1px solid var(--border);
  }

  .md-toggle {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 18px;
    background: transparent;
    border: none;
    color: var(--text);
    font-size: 13.5px;
    font-weight: 700;
    font-family: inherit;
    cursor: pointer;
    transition: all 0.15s;
  }

  .md-toggle:hover {
    background: var(--hover);
  }

  .md-toggle.active {
    color: var(--accent);
    background: var(--nav-active);
  }

  .md-chev {
    width: 13px;
    height: 13px;
    transition: transform var(--tr);
    opacity: 0.4;
  }

  .md-chev.rotated {
    transform: rotate(180deg);
    opacity: 1;
  }

  .md-links {
    padding: 6px 18px 14px;
    background: var(--surface2);
  }

  .md-sec-title {
    font-size: 9px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 1.4px;
    color: var(--text-muted);
    margin: 10px 0 6px 2px;
  }

  .md-lnk {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 9px 10px;
    border-radius: 9px;
    text-decoration: none;
    color: var(--text2);
    transition: all 0.15s;
    margin-bottom: 2px;
  }

  .md-lnk:hover {
    background: var(--hover);
  }

  .md-lnk-ico {
    font-size: 17px;
    flex-shrink: 0;
  }

  .md-lnk-txt {
    font-size: 13px;
    font-weight: 600;
    color: var(--text);
  }

  .md-lnk-desc {
    font-size: 11px;
    color: var(--text-muted);
    margin-top: 1px;
  }

  .md-footer {
    padding: 14px 18px;
    border-top: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
  }

  .md-user {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .md-logout {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 7px 14px;
    border-radius: 9px;
    border: 1px solid var(--red-soft);
    background: var(--red-soft);
    color: var(--red);
    font-size: 12px;
    font-weight: 700;
    font-family: inherit;
    cursor: pointer;
    transition: all 0.15s;
  }

  .md-logout svg {
    width: 13px;
    height: 13px;
  }

  .md-logout:hover {
    background: var(--red);
    color: #fff;
    border-color: var(--red);
  }

  /* ── Transitions ─────────────────────────────────────────────────── */
  .dropdown-enter-active,
  .dropdown-leave-active {
    transition: all 0.2s cubic-bezier(.16, 1, .3, 1);
  }

  .dropdown-enter-from,
  .dropdown-leave-to {
    opacity: 0;
    transform: translateY(-8px) scale(0.97);
  }

  .popup-enter-active,
  .popup-leave-active {
    transition: all 0.2s cubic-bezier(.16, 1, .3, 1);
  }

  .popup-enter-from,
  .popup-leave-to {
    opacity: 0;
    transform: translateY(8px) scale(0.97);
  }

  .slide-left-enter-active,
  .slide-left-leave-active {
    transition: transform 0.35s cubic-bezier(.16, 1, .3, 1);
  }

  .slide-left-enter-from,
  .slide-left-leave-to {
    transform: translateX(100%);
  }

  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.3s;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }

  .expand-enter-active,
  .expand-leave-active {
    transition: all 0.28s ease;
    overflow: hidden;
  }

  .expand-enter-from,
  .expand-leave-to {
    max-height: 0;
    opacity: 0;
  }

  .expand-enter-to,
  .expand-leave-from {
    max-height: 800px;
  }

  /* ── Responsive ──────────────────────────────────────────────────── */
  .desktop-only {
    display: flex;
  }

  @media (max-width: 900px) {
    .desktop-only {
      display: none !important;
    }

    .mobile-toggle {
      display: flex;
    }

    .t-nav {
      display: none;
    }
  }
</style>