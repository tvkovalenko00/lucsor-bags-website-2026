<template>
  <main class="wrap">
    <section class="hero">
      <div>
        <p class="kicker">Premium • Minimal • Modern</p>
        <h1 class="title">Luxor Bags</h1>
        <p class="desc">Hover cards, like, add to cart — всё интерактивно.</p>

        <div class="bar">
          <input v-model="q" class="input" placeholder="Search (tote, mini, crossbody...)" />
          <select v-model="sort" class="select">
            <option value="featured">Featured</option>
            <option value="priceAsc">Price ↑</option>
            <option value="priceDesc">Price ↓</option>
          </select>

          <NuxtLink class="cartLink" to="/cart">
            Cart: <b>{{ cart.count }}</b>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="grid">
      <article
        v-for="p in filtered"
        :key="p.id"
        class="card"
        @mousemove="tilt($event)"
        @mouseleave="untilt($event)"
      >
        <div class="img">
          <img :src="p.img" :alt="p.name" loading="lazy" />
          <span class="tag">{{ p.tag }}</span>
        </div>

        <div class="info">
          <div class="row">
            <h3>{{ p.name }}</h3>
            <span class="price">${{ p.price }}</span>
          </div>
          <p class="sub">{{ p.desc }}</p>

          <div class="row btns">
            <button class="pill" @click.stop="like(p.id)">❤️ {{ likes[p.id] || 0 }}</button>
            <button class="pill solid" @click.stop="addToCart(p)">Add</button>
          </div>
        </div>
      </article>
    </section>

    <p v-if="toast" class="toast">{{ toast }}</p>
  </main>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'

const cart = useCart() // ✅ ГЛОБАЛЬНАЯ КОРЗИНА (из app/composables/useCart.ts)

const q = ref('')
const sort = ref('featured')
const toast = ref('')

const likes = reactive({})

const products = ref([
  {
    id: 1,
    name: 'Monogram Tote',
    price: 2100,
    tag: 'Best seller',
    desc: 'Spacious, minimal, premium finish.',
    img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 2,
    name: 'Alma Top Handle',
    price: 1980,
    tag: 'New',
    desc: 'Elegant silhouette, everyday luxury.',
    img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 3,
    name: 'Leather Mini Bag',
    price: 1750,
    tag: 'Limited',
    desc: 'Compact statement, smooth leather.',
    img: 'https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 4,
    name: 'City Crossbody',
    price: 1490,
    tag: 'Classic',
    desc: 'Lightweight, modern hardware.',
    img: 'https://images.unsplash.com/photo-1520975958225-ffb8e3c6f4f0?auto=format&fit=crop&w=1200&q=80'
  }
])

const filtered = computed(() => {
  const term = q.value.trim().toLowerCase()
  let arr = products.value.filter(p =>
    !term ? true : (p.name + ' ' + p.desc + ' ' + p.tag).toLowerCase().includes(term)
  )

  if (sort.value === 'priceAsc') arr = [...arr].sort((a, b) => a.price - b.price)
  if (sort.value === 'priceDesc') arr = [...arr].sort((a, b) => b.price - a.price)

  return arr
})

function like(id) {
  likes[id] = (likes[id] || 0) + 1
}

function addToCart(p) {
  cart.add({ id: p.id, name: p.name, price: p.price, img: p.img })
  toast.value = 'Added to cart ✅'
  setTimeout(() => (toast.value = ''), 1200)
}

function tilt(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  const rx = (y - 0.5) * -10
  const ry = (x - 0.5) * 10
  el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`
}

function untilt(e) {
  e.currentTarget.style.transform = ''
}
</script>

<style scoped>
.wrap { max-width: 1100px; margin: 0 auto; padding: 28px 18px 56px; }
.hero { padding: 18px 0 10px; }
.kicker { opacity: .75; letter-spacing: .18em; text-transform: uppercase; font-size: 12px; }
.title { font-size: clamp(34px, 4vw, 56px); margin: 10px 0 10px; line-height: 1.05; }
.desc { max-width: 70ch; opacity: .82; }

.bar { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 16px; align-items: center; }
.input, .select {
  border: 1px solid var(--line);
  background: var(--panel);
  color: var(--text);
  padding: 12px 12px;
  border-radius: 14px;
}
.input { min-width: 260px; flex: 1; }
.cartLink {
  border: 1px solid var(--line);
  background: var(--panel);
  padding: 12px 12px;
  border-radius: 14px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 16px;
  margin-top: 18px;
}
.card {
  grid-column: span 6;
  border: 1px solid var(--line);
  border-radius: 22px;
  overflow: hidden;
  background: var(--panel);
  transform-style: preserve-3d;
  transition: box-shadow .25s ease;
}
.card:hover { box-shadow: 0 28px 90px rgba(0,0,0,0.25); }

.img { position: relative; height: 220px; overflow: hidden; }
.img img { width: 100%; height: 100%; object-fit: cover; display: block; transform: scale(1.04); }
.tag {
  position: absolute; top: 14px; left: 14px;
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: rgba(0,0,0,0.25);
}

.info { padding: 14px 14px 16px; }
.row { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.price { font-weight: 900; }
.sub { margin: 10px 0 0; opacity: .78; }

.btns { margin-top: 14px; }
.pill {
  border-radius: 999px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--text);
  cursor: pointer;
}
.pill:hover { background: rgba(255,255,255,0.08); }
.pill.solid { background: var(--gold); color: #111; font-weight: 900; }

.toast {
  position: fixed;
  right: 16px;
  bottom: 16px;
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: rgba(0,0,0,0.35);
  backdrop-filter: blur(10px);
}

@media (max-width: 900px) {
  .card { grid-column: span 12; }
}
</style>
