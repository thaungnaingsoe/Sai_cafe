import { useEffect, useMemo, useRef, useState } from 'react'
import AboutSection from './components/AboutSection'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import MobileCartBar from './components/MobileCartBar'
import OrderModal from './components/OrderModal'
import ReceiptModal from './components/ReceiptModal'
import Toast from './components/Toast'
import VisitSection from './components/VisitSection'
import { MENU_ITEMS } from './data/menu'
import { loadMenu, loadOrders, saveOrder } from './lib/cafeStore'

function createOrderId(orderCount) {
  return `OVEN-${String(orderCount + 1).padStart(4, '0')}`
}

function firebaseMessage(error) {
  const text = String(error?.message || error || '')
  if (text.includes('Missing VITE_FIREBASE')) {
    return 'Firebase keys are missing in .env. Restart the website after saving .env.'
  }
  if (text.includes('permission') || text.includes('PERMISSION_DENIED')) {
    return 'Firestore blocked this action. Publish the cafe rules in Firebase Console.'
  }
  return 'Could not reach Firebase. The cafe is using local sample data for now.'
}

export default function App() {
  const [items, setItems] = useState(MENU_ITEMS)
  const [cart, setCart] = useState([])
  const [orders, setOrders] = useState([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [toast, setToast] = useState(null)
  const [highlightedId, setHighlightedId] = useState(null)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isNavOpen, setIsNavOpen] = useState(false)
  const [isOrderOpen, setIsOrderOpen] = useState(false)
  const [orderError, setOrderError] = useState('')
  const [receipt, setReceipt] = useState(null)
  const [form, setForm] = useState({ name: '', phone: '', note: '' })
  const [isMenuLoading, setIsMenuLoading] = useState(true)
  const [firebaseStatus, setFirebaseStatus] = useState('')
  const [isSavingOrder, setIsSavingOrder] = useState(false)
  const cartRef = useRef([])
  const itemsRef = useRef(MENU_ITEMS)
  const firebaseReadyRef = useRef(false)

  function commitCart(nextCart) {
    cartRef.current = nextCart
    setCart(nextCart)
  }

  function commitItems(nextItems) {
    itemsRef.current = nextItems
    setItems(nextItems)
  }

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 2400)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (!highlightedId) return undefined
    const timer = setTimeout(() => setHighlightedId(null), 450)
    return () => clearTimeout(timer)
  }, [highlightedId])

  useEffect(() => {
    let cancelled = false

    async function startFirebase() {
      try {
        const [menuItems, savedOrders] = await Promise.all([loadMenu(), loadOrders()])
        if (cancelled) return
        commitItems(menuItems)
        setOrders(savedOrders)
        firebaseReadyRef.current = true
        setFirebaseStatus('')
      } catch (error) {
        if (cancelled) return
        firebaseReadyRef.current = false
        setFirebaseStatus(firebaseMessage(error))
      } finally {
        if (!cancelled) setIsMenuLoading(false)
      }
    }

    startFirebase()
    return () => {
      cancelled = true
    }
  }, [])

  const cartQuantityById = useMemo(() => {
    return cart.reduce((map, item) => {
      map[item.productId] = item.quantity
      return map
    }, {})
  }, [cart])

  const cartTotals = useMemo(() => {
    return cart.reduce(
      (totals, item) => {
        totals.itemCount += 1
        totals.totalQty += item.quantity
        totals.grandTotal += item.price * item.quantity
        return totals
      },
      { itemCount: 0, totalQty: 0, grandTotal: 0 },
    )
  }, [cart])

  const visibleItems = useMemo(() => {
    if (activeCategory === 'all') return items
    return items.filter((item) => item.category === activeCategory)
  }, [activeCategory, items])

  function showToast(tone, message) {
    setToast({ tone, message, id: Date.now() })
  }

  function getItem(itemId) {
    return itemsRef.current.find((item) => item.id === itemId)
  }

  function getCartQuantity(itemId) {
    return cartRef.current.find((item) => item.productId === itemId)?.quantity || 0
  }

  function scrollToSection(sectionId) {
    setIsNavOpen(false)
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  function addToCart(itemId) {
    const item = getItem(itemId)
    if (!item) return

    const currentQty = getCartQuantity(itemId)
    if (item.stock <= 0) {
      showToast('error', `${item.name} is sold out today.`)
      return
    }
    if (currentQty >= item.stock) {
      showToast('warning', `Only ${item.stock} ${item.name} left today.`)
      return
    }

    const currentCart = cartRef.current
    const existing = currentCart.find((cartItem) => cartItem.productId === itemId)
    const nextCart = existing
      ? currentCart.map((cartItem) =>
          cartItem.productId === itemId ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
        )
      : [
          ...currentCart,
          {
            productId: item.id,
            name: item.name,
            price: item.price,
            quantity: 1,
          },
        ]

    commitCart(nextCart)
    setHighlightedId(itemId)
    showToast('success', `${item.name} added to cart.`)
  }

  function increaseQuantity(itemId) {
    const item = getItem(itemId)
    const currentQty = getCartQuantity(itemId)
    if (!item) return
    if (currentQty >= item.stock) {
      showToast('warning', `Cannot exceed today's amount for ${item.name}.`)
      return
    }

    commitCart(
      cartRef.current.map((cartItem) =>
        cartItem.productId === itemId ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
      ),
    )
  }

  function decreaseQuantity(itemId) {
    commitCart(
      cartRef.current
        .map((cartItem) =>
          cartItem.productId === itemId ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem,
        )
        .filter((cartItem) => cartItem.quantity > 0),
    )
  }

  function removeFromCart(itemId) {
    commitCart(cartRef.current.filter((cartItem) => cartItem.productId !== itemId))
  }

  function openOrderForm() {
    if (cartRef.current.length === 0) {
      showToast('error', 'Add at least one item before placing an order.')
      return
    }
    setOrderError('')
    setIsCartOpen(false)
    setIsOrderOpen(true)
  }

  function handleFormChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handlePlaceOrder(event) {
    event.preventDefault()
    if (isSavingOrder) return

    const currentCart = cartRef.current
    const name = form.name.trim()
    const phone = form.phone.trim()

    if (!name || !phone) {
      setOrderError('Please enter your name and phone number.')
      return
    }

    for (const cartItem of currentCart) {
      const item = getItem(cartItem.productId)
      if (!item || cartItem.quantity > item.stock || cartItem.quantity <= 0) {
        setOrderError(`Not enough ${cartItem.name} left today.`)
        return
      }
    }

    const orderItems = currentCart.map((cartItem) => ({
      productId: cartItem.productId,
      name: cartItem.name,
      quantity: cartItem.quantity,
      price: cartItem.price,
      subtotal: cartItem.price * cartItem.quantity,
    }))

    const order = {
      id: createOrderId(orders.length),
      datetime: new Date().toISOString(),
      customerName: name,
      phone,
      note: form.note.trim(),
      items: orderItems,
      itemCount: orderItems.length,
      totalQty: orderItems.reduce((sum, item) => sum + item.quantity, 0),
      total: orderItems.reduce((sum, item) => sum + item.subtotal, 0),
    }

    const nextItems = itemsRef.current.map((item) => {
      const sold = orderItems.find((orderItem) => orderItem.productId === item.id)
      if (!sold) return item
      return { ...item, stock: Math.max(0, item.stock - sold.quantity) }
    })

    setIsSavingOrder(true)
    setOrderError('')

    try {
      if (firebaseReadyRef.current) {
        await saveOrder(order, nextItems)
      }
      setOrders((currentOrders) => [order, ...currentOrders])
      commitItems(nextItems)
      setReceipt(order)
      commitCart([])
      setIsOrderOpen(false)
      setForm({ name: '', phone: '', note: '' })
      showToast('success', `Order placed · ${order.id}`)
    } catch (error) {
      setOrderError(firebaseMessage(error))
    } finally {
      setIsSavingOrder(false)
    }
  }

  return (
    <div className="min-h-dvh bg-surface text-ink">
      <Header
        cartCount={cartTotals.totalQty}
        isNavOpen={isNavOpen}
        onToggleNav={() => setIsNavOpen((open) => !open)}
        onNavigate={scrollToSection}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {firebaseStatus ? (
        <p className="bg-amber-50 px-4 py-3 text-center text-sm font-medium text-amber-900">
          {firebaseStatus}
        </p>
      ) : null}

      <Hero onViewMenu={() => scrollToSection('menu')} />
      <MenuSection
        items={visibleItems}
        activeCategory={activeCategory}
        cartQuantityById={cartQuantityById}
        highlightedId={highlightedId}
        isLoading={isMenuLoading}
        onCategoryChange={setActiveCategory}
        onAdd={addToCart}
      />
      <AboutSection />
      <VisitSection />
      <Footer />

      <MobileCartBar
        totalQty={cartTotals.totalQty}
        grandTotal={cartTotals.grandTotal}
        onOpen={() => setIsCartOpen(true)}
      />

      {isCartOpen ? (
        <CartDrawer
          cart={cart}
          items={items}
          totals={cartTotals}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeFromCart}
          onCheckout={openOrderForm}
          onClose={() => setIsCartOpen(false)}
        />
      ) : null}

      {isOrderOpen ? (
        <OrderModal
          totals={cartTotals}
          form={form}
          error={orderError}
          onChange={handleFormChange}
          onClose={() => setIsOrderOpen(false)}
          onSubmit={handlePlaceOrder}
        />
      ) : null}

      {receipt ? <ReceiptModal order={receipt} onClose={() => setReceipt(null)} /> : null}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  )
}
