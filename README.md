# 🏢 Integrated Enterprise OS — Vue 3

A production-grade enterprise dashboard built in **Vue 3** with **Pinia** state management, component-based architecture, and a full customization system.

---

## 📁 Project Structure

```
enterprise-ui/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.js                          # App entry, Pinia setup
    ├── App.vue                          # Root: orchestrates all components + keyboard shortcuts
    │
    ├── assets/
    │   └── base.css                     # CSS variables, themes, resets
    │
    ├── stores/
    │   └── ui.js                        # Pinia store — all UI state (theme, nav, settings)
    │
    ├── composables/
    │   └── useNavData.js                # Navigation data (NAV groups, links, sections)
    │
    └── components/
        ├── nav/
        │   ├── SideNav.vue              # Collapsible sidebar with search + flyout
        │   ├── SideFlyout.vue           # Animated flyout panel (opens from sidebar)
        │   ├── TopNav.vue               # Top navigation bar with mega-dropdown
        │   └── FloatingFAB.vue          # Floating action button with quick actions
        │
        ├── settings/
        │   └── SettingsPanel.vue        # Slide-in panel: theme, color, font, width, layout
        │
        └── dashboard/
            ├── MainArea.vue             # Header bar + content wrapper
            └── DashboardView.vue        # Full dashboard: hero, stats, activity, table
```

---

## ✨ Features

### 🧭 Navigation
| Feature | Description |
|---|---|
| **Sidebar Mode** | Dark collapsible sidebar with grouped nav, search, and flyout panels |
| **Top Bar Mode** | Horizontal nav with mega-dropdown menus |
| **Flyout Panel** | Animated side panel with sub-navigation links |
| **Collapse** | Icon-only sidebar mode with hover tooltips |
| **Hide Nav** | Completely hide navigation for focus mode |

### 🎨 Customization (Settings Panel)
| Control | Options |
|---|---|
| **Theme** | Light / Dark mode |
| **Accent Color** | Blue · Violet · Emerald · Rose · Amber |
| **Font Size** | 11px – 18px (slider + A− / A+ buttons) |
| **Sidebar Width** | 200px – 320px (slider) |
| **Nav Layout** | Sidebar / Top Bar toggle |
| **Compact Mode** | Icon-only sidebar |
| **Hide Nav** | Full content focus mode |

### ⌨️ Keyboard Shortcuts
| Shortcut | Action |
|---|---|
| `Ctrl + B` | Toggle sidebar collapse |
| `Ctrl + ,` | Open settings panel |
| `Ctrl + M` | Switch nav mode (side ↔ top) |
| `Esc` | Close all panels / dropdowns |

### 🧩 Floating FAB
Quick actions accessible from anywhere:
- ⚙️ Open Settings
- 🔀 Switch Nav Mode
- 👁 Hide/Show Nav
- 🌙 Toggle Theme

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+

### Install & Run
```bash
cd enterprise-ui
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

### Build for Production
```bash
npm run build
npm run preview
```

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| **Vue 3** | Component framework (Composition API) |
| **Pinia** | State management (theme, nav, settings) |
| **Vite** | Build tool & dev server |
| **CSS Variables** | Dynamic theming (no runtime overhead) |
| **Google Fonts** | Plus Jakarta Sans + Sora |

---

## 🎨 CSS Variable Reference

```css
/* Modify in base.css :root for global defaults */
--accent        /* Primary brand color */
--bg            /* Page background */
--surface       /* Card / panel background */
--nav-bg        /* Sidebar / topbar background */
--sidebar-width /* Controlled by settings slider */
--font-size-base/* Controlled by settings slider */
```

---

## 📦 Adding New Pages

1. Create `src/components/pages/MyPage.vue`
2. Add route to nav data in `src/composables/useNavData.js`
3. Handle navigation in `App.vue` or add Vue Router

## 🔌 Adding Vue Router

```bash
npm install vue-router@4
```

Then update `src/main.js` and create `src/router/index.js`.
