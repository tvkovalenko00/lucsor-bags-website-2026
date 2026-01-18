<template>
  <main class="wrap">
    <div class="head">
      <h1>Cart</h1>
      <div class="right">
        <button class="pill" @click="clearAll" :disabled="safeItems.length === 0">Clear</button>
      </div>
    </div>

    <!-- Debug (можно потом удалить) -->
    <p class="debug">
      Debug: count=<b>{{ cart.count }}</b>, safeItems=<b>{{ safeItems.length }}</b>
    </p>

    <p v-if="safeItems.length === 0" class="muted">
      Cart is empty. <NuxtLink to="/catalog">Go to catalog →</NuxtLink>
    </p>

    <section v-else class="list">
      <article v-for="i in safeItems" :key="i.id" class="row">
        <img :src="i.img" :alt="i.name" />
        <div class="info">
          <div class="top">
            <h3>{{ i.name }}</h3>
            <b>${{ i.price }}</b>
          </div>

          <div class="controls">
            <button class="pill" @click="cart.dec(i.id)">−</button>
            <span class="qty">{{ i.qty }}</span>
            <button class="pill" @click="cart.inc(i.id)">+</button>
            <button class="pill danger" @click="cart.remove(i.id)">Remove</button>
          </div>
        </div>
      </article>

      <div class="total">
        <span>Total</span>
        <b>${{ cart.total }}</b>
      </div>
    </section>
  </main>
</template>

<script setup>
import { computed, watchEffect } from 'vue'

const cart = useCart()

// ✅ Никогда не падаем на i.id (если вдруг в state попал undefined)
const safeItems = computed(() => (cart.items.value || []).filter(Boolean))

// ✅ Если нашли битые элементы — чистим автоматически
watchEffect(() => {
  if (cart.items.value?.some(i => !i)) {
    cart.items.value = cart.items.value.filter(Boolean)
  }
})

function clearAll() {
  cart.clear()
}
</script>

<style scoped>
.wrap { max-width: 1100px; margin: 0 auto; padding: 28px 18px 56px; }
.head { display:flex; align-items:center; justify-content:space-between; gap:12px; }
.right { display:flex; gap:10px; align-items:center; }
.muted { opacity:.78; }
.debug { opacity:.7; margin: 8px 0 14px; font-size: 13px; }

.list { margin-top: 16px; display: grid; gap: 12px; }
.row {
  border: 1px solid var(--line);
  background: var(--panel);
  border-radius: 18px;
  overflow: hidden;
  display: grid;
  grid-template-columns: 120px 1fr;
}
.row img { width: 120px; height: 120px; object-fit: cover; display:block; }
.info { padding: 12px; }
.top { display:flex; justify-content:space-between; gap:12px; align-items:center; }
.controls { display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-top:10px; }
.qty { min-width: 24px; text-align:center; font-weight:900; }

.pill {
  border-radius: 999px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--text);
  cursor: pointer;
}
.pill:hover { background: rgba(255,255,255,0.08); }
.pill:disabled { opacity: 0.5; cursor: not-allowed; }
.danger { border-color: rgba(255, 80, 80, 0.35); }

.total {
  display:flex;
  justify-content:space-between;
  padding: 14px;
  border: 1px solid var(--line);
  background: var(--panel);
  border-radius: 18px;
  margin-top: 8px;
}
</style>
