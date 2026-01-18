export default defineNuxtPlugin(() => {
  const items = useState<any[]>('cart', () => [])

  // загрузка при старте
  try {
    const raw = localStorage.getItem('luxor_cart')
    if (raw) items.value = JSON.parse(raw)
  } catch {}

  // сохранение при любых изменениях
  watch(
    items,
    (v) => {
      try {
        localStorage.setItem('luxor_cart', JSON.stringify(v || []))
      } catch {}
    },
    { deep: true }
  )
})
