import { computed } from 'vue'

export type CartItem = {
  id: number
  name: string
  price: number
  img: string
  qty: number
}

function isValid(x: any): x is CartItem {
  return (
    x &&
    typeof x.id === 'number' &&
    typeof x.name === 'string' &&
    typeof x.price === 'number' &&
    typeof x.img === 'string' &&
    typeof x.qty === 'number'
  )
}

export function useCart() {
  const items = useState<CartItem[]>('cart', () => [])

  // ✅ чистим мусор сразу
  items.value = (items.value || []).filter(isValid)

  const count = computed(() => items.value.reduce((s, i) => s + i.qty, 0))
  const total = computed(() => items.value.reduce((s, i) => s + i.price * i.qty, 0))

  function add(p: { id: number; name: string; price: number; img: string } | any) {
    if (!p || typeof p.id !== 'number') return
    const found = items.value.find(i => i.id === p.id)
    if (found) found.qty += 1
    else items.value.push({ id: p.id, name: p.name, price: p.price, img: p.img, qty: 1 })
  }

  function remove(id: number) { items.value = items.value.filter(i => i.id !== id) }
  function inc(id: number) { const f = items.value.find(i => i.id === id); if (f) f.qty += 1 }
  function dec(id: number) { const f = items.value.find(i => i.id === id); if (!f) return; f.qty -= 1; if (f.qty <= 0) remove(id) }
  function clear() { items.value = [] }

  return { items, count, total, add, remove, inc, dec, clear }
}
