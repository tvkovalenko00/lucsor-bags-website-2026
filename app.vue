<template>
  <div class="layout">
    <header class="top">
      <NuxtLink class="brand" to="/">
        <span class="mark">L</span>
        <span class="name">Luxor Bags</span>
      </NuxtLink>

      <nav class="nav">
        <NuxtLink to="/">Home</NuxtLink>
        <NuxtLink to="/catalog">Catalog</NuxtLink>
        <NuxtLink to="/about">About</NuxtLink>
        <NuxtLink to="/contact">Contact</NuxtLink>
        <NuxtLink to="/cart">Cart ({{ cart.count }})</NuxtLink>
      </nav>

      <button class="cta" @click="toggleTheme">
        {{ theme === 'dark' ? 'Dark' : 'Light' }}
      </button>
    </header>

    <NuxtPage />

    <footer class="footer">
      <span>© {{ new Date().getFullYear() }} Luxor Bags</span>
      <span class="muted">Nuxt 4</span>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const cart = useCart()
const theme = ref('dark')

function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme.value
}

onMounted(() => {
  document.documentElement.dataset.theme = theme.value
})
</script>

<style>
:root {
  --bg: #0b0b0f;
  --panel: rgba(255,255,255,0.06);
  --text: #f5f6f7;
  --muted: rgba(255,255,255,0.72);
  --line: rgba(255,255,255,0.12);
  --gold: #ffd54a;
}

:root[data-theme="light"] {
  --bg: #f7f7fb;
  --panel: rgba(0,0,0,0.05);
  --text: #15161a;
  --muted: rgba(0,0,0,0.60);
  --line: rgba(0,0,0,0.10);
  --gold: #caa21f;
}

html, body { height: 100%; }
body {
  margin: 0;
  background:
    radial-gradient(1200px 600px at 15% 10%, rgba(255, 215, 74, 0.18), transparent 55%),
    radial-gradient(900px 500px at 85% 25%, rgba(120, 220, 255, 0.14), transparent 55%),
    var(--bg);
  color: var(--text);
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial;
}
a { color: inherit; text-decoration: none; }
</style>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.top {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--line);
  background: rgba(0,0,0,0.22);
  backdrop-filter: blur(12px);
}
:root[data-theme="light"] .top { background: rgba(255,255,255,0.6); }

.brand { display: flex; align-items: center; gap: 10px; font-weight: 900; }
.mark {
  width: 34px; height: 34px; border-radius: 12px;
  display: grid; place-items: center;
  background: linear-gradient(135deg, var(--gold), rgba(255,255,255,0.2));
  color: #111;
}
.name { letter-spacing: 0.2px; }

.nav { display: flex; gap: 14px; flex-wrap: wrap; opacity: 0.95; }
.nav a { padding: 8px 10px; border-radius: 10px; }
.nav a:hover { background: var(--panel); }
.nav a.router-link-active { outline: 1px solid var(--line); background: var(--panel); }

.cta {
  border: 1px solid var(--line);
  background: transparent;
  color: var(--text);
  padding: 10px 12px;
  border-radius: 999px;
  cursor: pointer;
}
.cta:hover { background: var(--panel); }

.footer {
  margin-top: auto;
  padding: 18px;
  border-top: 1px solid var(--line);
  display: flex;
  justify-content: space-between;
  opacity: 0.9;
}
.muted { opacity: 0.75; }
</style>
