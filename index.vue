<template>
  <main class="home">
    <div class="hero">
      <p class="kicker">Luxury • Boutique • Minimal</p>
      <h1>Luxor Bags</h1>
      <p class="desc">A clean storefront built with Nuxt. Ready for Vercel.</p>
      <NuxtLink class="btn" to="/catalog">Open catalog →</NuxtLink>
    </div>
  </main>
</template>

<style scoped>
.home { max-width: 1100px; margin: 0 auto; padding: 48px 18px; }
.hero { border: 1px solid var(--line); background: var(--panel); border-radius: 24px; padding: 28px; }
.kicker { opacity: .75; letter-spacing: .18em; text-transform: uppercase; font-size: 12px; }
h1 { font-size: clamp(34px, 4vw, 56px); margin: 10px 0 10px; }
.desc { opacity: .82; max-width: 65ch; }
.btn {
  display: inline-block;
  margin-top: 16px;
  padding: 12px 16px;
  border-radius: 999px;
  background: var(--gold);
  color: #111;
  font-weight: 900;
}
</style>
