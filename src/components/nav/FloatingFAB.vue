<template>
  <!-- Main wrapper positioned in the corner -->
  <div class="fab-container" :class="{ open: ui.fabOpen }">
    
    <!-- Backdrop overlay (Optional: darkens screen slightly when open) -->
    <div v-if="ui.fabOpen" class="fab-overlay" @click="ui.closeFab()"></div>

    <div class="fab-wrapper">
      <!-- Surround Menu Items -->
      <div class="fab-menu">
        <!-- Item 1: Top (Settings) -->
        <div class="fab-item item-1">
          <button class="fab-sub bg-purple" @click="handleAction('settings')" title="Settings">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M19.07 19.07l-1.41-1.41M4.93 19.07l1.41-1.41M22 12h-2M4 12H2M12 22v-2M12 4V2"/>
            </svg>
          </button>
        </div>

        <!-- Item 2: Top-Left (Switch Nav) -->
        <div class="fab-item item-2">
          <button class="fab-sub bg-blue" @click="handleAction('nav')" title="Switch Layout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="18" rx="1"/><rect x="14" y="3" width="7" height="18" rx="1"/>
            </svg>
          </button>
        </div>

        <!-- Item 3: Center-Left (Hide Nav) -->
        <div class="fab-item item-3">
          <button class="fab-sub bg-amber" @click="handleAction('hide')" title="Hide Sidebar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>
            </svg>
          </button>
        </div>

        <!-- Item 4: Left (Theme) -->
        <div class="fab-item item-4">
          <button class="fab-sub bg-dark" @click="handleAction('theme')" title="Toggle Theme">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Main FAB Button -->
      <button class="fab-main" :class="{ active: ui.fabOpen }" @click="ui.toggleFab()">
        <Transition name="fab-icon" mode="out-in">
          <svg v-if="!ui.fabOpen" key="plus" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          <svg v-else key="close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </Transition>
      </button>
    </div>
  </div>
</template>

<script setup>
import { useUIStore } from '@/stores/ui'
const ui = useUIStore()

function handleAction(type) {
  ui.closeFab()
  setTimeout(() => {
    if (type === 'settings') ui.openSettings()
    else if (type === 'nav') ui.setNavMode(ui.navMode === 'side' ? 'top' : 'side')
    else if (type === 'hide') ui.toggleNavHide()
    else if (type === 'theme') ui.cycleTheme()
  }, 200)
}
</script>

<style scoped>
.fab-container {
       position: fixed;
    bottom: 10px;
    right: 0px;
    z-index: 500;
}

.fab-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Backdrop when menu is open */
.fab-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(2px);
  z-index: -1;
}

/* Main Toggle Button */
.fab-main {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--intg-accent, #3b82f6);
  border: none;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.fab-main.active {
  transform: scale(0.9) rotate(0);
  background: #ef4444; /* Changes to red when open */
}

/* Sub-items Container */
.fab-menu {
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.fab-item {
  position: absolute;
  transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  transform: translate(0, 0) scale(0);
  opacity: 0;
}

/* RADIAL POSITIONS (When Open) 
   We move buttons along an arc from 0 to -90 degrees
*/
.fab-container.open .item-1 { transform: translate(0, -90px) scale(1); opacity: 1; transition-delay: 0.05s; } /* Top */
.fab-container.open .item-2 { transform: translate(-65px, -65px) scale(1); opacity: 1; transition-delay: 0.1s; } /* Top-Left */
.fab-container.open .item-3 { transform: translate(-90px, 0px) scale(1); opacity: 1; transition-delay: 0.15s; } /* Left */
.fab-container.open .item-4 { transform: translate(-65px, 65px) scale(1); opacity: 1; transition-delay: 0.2s; } /* Bottom-Left (Surrounding side) */

.fab-sub {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  pointer-events: auto;
  box-shadow: 0 4px 10px rgba(0,0,0,0.15);
  transition: transform 0.2s;
}
.fab-sub:hover {
  transform: scale(1.15);
}

/* Colors mapped to your tokens */
.bg-purple { background: var(--intg-purple, #8b5cf6); }
.bg-blue   { background: var(--intg-accent, #3b82f6); }
.bg-amber  { background: var(--intg-amber, #f59e0b); }
.bg-dark   { background: #1f2937; border: 1px solid rgba(255,255,255,0.1); }

/* Transitions */
.fab-icon-enter-active, .fab-icon-leave-active { transition: all 0.2s ease; }
.fab-icon-enter-from { opacity: 0; transform: scale(0.5) rotate(-45deg); }
.fab-icon-leave-to { opacity: 0; transform: scale(0.5) rotate(45deg); }
</style>