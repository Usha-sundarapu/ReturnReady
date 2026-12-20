
import { useState, useEffect } from 'react'

const API_URL = 'https://returnready-api.onrender.com/api'

function App() {
  const [token, setToken] = useState(localStorage.getItem('returnready_token') || '')
  const [role, setRole] = useState(localStorage.getItem('returnready_role') || 'user')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [products, setProducts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [showPurchaseForm, setShowPurchaseForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [deletingProduct, setDeletingProduct] = useState(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const [purchaseLoading, setPurchaseLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [documents, setDocuments] = useState([])
  const [adminMessages, setAdminMessages] = useState([])
  const [showNotifications, setShowNotifications] = useState(false)
  const [contactLoading, setContactLoading] = useState(false)
const [contactStatus, setContactStatus] = useState('')
  const [readNotifications, setReadNotifications] = useState(
  JSON.parse(localStorage.getItem('returnready_read_notifications') || '[]')
)
  const [documentsLoading, setDocumentsLoading] = useState(false)
  const [documentUploading, setDocumentUploading] = useState(false)
  const [activePage, setActivePage] = useState('dashboard')
  const [showLanding, setShowLanding] = useState(!token)
const [showRegister, setShowRegister] = useState(false)
  const login = async (e) => {
    e.preventDefault()
    setError('')
    setLoginLoading(true)

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

if (!response.ok) {
  throw new Error(data.message || 'Login failed')
}

localStorage.setItem('returnready_token', data.token)
setToken(data.token)
localStorage.setItem('returnready_role', data.user.role || 'user')
setRole(data.user.role || 'user')
alert('Response keys: ' + Object.keys(data).join(', ') +
  '\nUser data: ' + JSON.stringify(data.user))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoginLoading(false)
    }
  }
const register = async (e) => {
  e.preventDefault()
  setError('')
  setLoginLoading(true)

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Registration failed')
    }

    setShowRegister(false)
    setError('Account created successfully! Please sign in.')
    setName('')
    setPassword('')
  } catch (err) {
    setError(err.message)
  } finally {
    setLoginLoading(false)
  }
}
 const addPurchase = async (e) => {
  e.preventDefault()
  setError('')
  setSuccess('')
  setPurchaseLoading(true)
  const formData = new FormData(e.target)
  const purchase = {
    productName: formData.get('productName'),
    category: formData.get('category'),
    price: Number(formData.get('price')),
    purchaseDate: formData.get('purchaseDate'),
    returnPeriodDays: Number(formData.get('returnPeriodDays')),
    warrantyMonths: Number(formData.get('warrantyMonths')),
  }
    if (!purchase.productName.trim()) {
    setError('Please enter a product name.')
    setPurchaseLoading(false)
    return
  }

  if (!purchase.category) {
    setError('Please select a category.')
    setPurchaseLoading(false)
    return
  }

  if (!purchase.price || purchase.price <= 0) {
    setError('Price must be greater than zero.')
    setPurchaseLoading(false)
    return
  }

  if (!purchase.purchaseDate) {
    setError('Please select a purchase date.')
    setPurchaseLoading(false)
    return
  }

  if (new Date(purchase.purchaseDate) > new Date()) {
    setError('Purchase date cannot be in the future.')
    setPurchaseLoading(false)
    return
  }

  if (purchase.returnPeriodDays < 0 || purchase.warrantyMonths < 0) {
    setError('Return period and warranty cannot be negative.')
    setPurchaseLoading(false)
    return
  }

  try {
    const response = await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(purchase),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to add purchase')
    }

    setSuccess('Purchase added successfully!')
    setShowPurchaseForm(false)
    await fetchProducts()
  } catch (err) {
    setError(err.message)
  } finally {
    setPurchaseLoading(false)
  }
}
const editPurchase = async (e) => {
  e.preventDefault()
  setError('')
  setSuccess('')
  setPurchaseLoading(true)

  const formData = new FormData(e.target)

  const updatedPurchase = {
    productName: formData.get('productName'),
    category: formData.get('category'),
    price: Number(formData.get('price')),
    purchaseDate: formData.get('purchaseDate'),
    returnPeriodDays: Number(formData.get('returnPeriodDays')),
    warrantyMonths: Number(formData.get('warrantyMonths')),
  }

  try {
    const response = await fetch(
      `${API_URL}/products/${editingProduct._id}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedPurchase),
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to update purchase')
    }

    setSuccess('Purchase updated successfully!')
    setEditingProduct(null)
    await fetchProducts()
  } catch (err) {
    setError(err.message)
  } finally {
    setPurchaseLoading(false)
  }
}
const deletePurchase = async () => {
  if (!deletingProduct) return

  setDeleteLoading(true)
  setError('')
  setSuccess('')

  try {
    const response = await fetch(
      `${API_URL}/products/${deletingProduct._id}`,
      {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to delete purchase')
    }

    setSuccess('Purchase deleted successfully!')
    setDeletingProduct(null)
    await fetchProducts()
  } catch (err) {
    setError(err.message)
  } finally {
    setDeleteLoading(false)
  }
}
  const fetchProducts = async () => {

    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_URL}/products`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to load products')
      }

      setProducts(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      fetchProducts()
    }
  }, [token])
const fetchAdminMessages = async () => {
  setError('')

  try {
    const response = await fetch(`${API_URL}/contact`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Failed to load messages')
    }

    setAdminMessages(data)
  } catch (err) {
    setError(err.message)
  }
}
  const fetchDocuments = async () => {
    setDocumentsLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_URL}/documents`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to load documents')
      }

      setDocuments(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message)
    } finally {
      setDocumentsLoading(false)
    }
  }

  const uploadDocument = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setDocumentUploading(true)

    const formData = new FormData(e.target)

    try {
      const response = await fetch(`${API_URL}/documents`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Document upload failed')
      }

      setSuccess('Document uploaded successfully!')
      e.target.reset()
      await fetchDocuments()
    } catch (err) {
      setError(err.message)
    } finally {
      setDocumentUploading(false)
    }
  }

  const logout = () => {
  localStorage.removeItem('returnready_token')
  localStorage.removeItem('returnready_role')
  setToken('')
  setRole('user')
  setProducts([])
  setAdminMessages([])
}

  const getReturnDate = (product) => {
    const date = new Date(product.purchaseDate)
    date.setDate(date.getDate() + (product.returnPeriodDays || 0))
    return date
  }

  const getWarrantyDate = (product) => {
    const date = new Date(product.purchaseDate)
    date.setMonth(date.getMonth() + (product.warrantyMonths || 0))
    return date
  }

  const today = new Date()
  const filteredProducts = products.filter((product) => {
  const matchesSearch = product.productName
    .toLowerCase()
    .includes(searchTerm.toLowerCase())

  const matchesCategory =
    categoryFilter === 'All' || product.category === categoryFilter

  return matchesSearch && matchesCategory
})

const categories = [
  'All',
  'Electronics',
  'Home Appliances',
  'Mobile Phones',
  'Computers & Laptops',
  'Kitchen Appliances',
  'Furniture',
  'Other',
]

  const activeWarranties = products.filter(
    (product) => getWarrantyDate(product) >= today
  ).length

  const upcomingReturns = products.filter((product) => {
    const daysLeft = Math.ceil(
      (getReturnDate(product) - today) / (1000 * 60 * 60 * 24)
    )
    return daysLeft >= 0 && daysLeft <= 7
  }).length
  const deadlineItems = products.flatMap((product) => {
  const deadlines = []

  const daysUntil = (date) => {
    const deadline = new Date(date)
    deadline.setHours(0, 0, 0, 0)

    const currentDay = new Date()
    currentDay.setHours(0, 0, 0, 0)

    return Math.ceil(
      (deadline - currentDay) / (1000 * 60 * 60 * 24)
    )
  }

  if (product.returnPeriodDays > 0) {
    const returnDate = getReturnDate(product)
    const returnDaysLeft = daysUntil(returnDate)

    if (returnDaysLeft >= 0 && returnDaysLeft <= 30) {
      deadlines.push({
        id: `${product._id}-return`,
        productName: product.productName,
        type: 'Return Deadline',
        date: returnDate,
        daysLeft: returnDaysLeft,
      })
    }
  }

  if (product.warrantyMonths > 0) {
    const warrantyDate = getWarrantyDate(product)
    const warrantyDaysLeft = daysUntil(warrantyDate)

    if (warrantyDaysLeft >= 0 && warrantyDaysLeft <= 30) {
      deadlines.push({
        id: `${product._id}-warranty`,
        productName: product.productName,
        type: 'Warranty Expiry',
        date: warrantyDate,
        daysLeft: warrantyDaysLeft,
      })
    }
  }

  return deadlines
}).sort((a, b) => a.daysLeft - b.daysLeft)
const unreadNotifications = deadlineItems.filter(
  (item) => !readNotifications.includes(item.id)
)

const markAsRead = (id) => {
  const updated = [...readNotifications, id]
  setReadNotifications(updated)
  localStorage.setItem(
    'returnready_read_notifications',
    JSON.stringify(updated)
  )
}

const markAllAsRead = () => {
  const updated = deadlineItems.map((item) => item.id)
  setReadNotifications(updated)
  localStorage.setItem(
    'returnready_read_notifications',
    JSON.stringify(updated)
  )
}

  if (!token) {
  return (
    <div className="min-h-screen overflow-hidden bg-[#080d20] text-white">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 text-xl font-bold shadow-lg shadow-violet-500/30">
            R
          </div>
          <span className="text-2xl font-bold tracking-tight">
            Return<span className="text-violet-400">Ready</span>
          </span>
        </div>

        <button
          onClick={() => {
            setShowRegister(false)
            document.getElementById("auth-panel")?.scrollIntoView({ behavior: "smooth" })
          }}
          className="rounded-full border border-white/20 px-6 py-2.5 text-sm font-semibold transition hover:bg-white/10"
        >
          Sign In →
        </button>
      </nav>

      {/* HERO */}
      <section className="relative px-6 pb-20 pt-12 md:px-16 md:pt-20">
        <div className="pointer-events-none absolute -right-40 -top-20 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]" />
        <div className="pointer-events-none absolute -left-40 top-60 h-96 w-96 rounded-full bg-blue-500/20 blur-[120px]" />

        <div className="relative grid items-center gap-16 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-2 text-sm text-violet-300">
              ✨ Your personal purchase & warranty vault
            </div>

            <h1 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
              Your purchases.
              <br />
              Your warranties.
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-purple-300 to-blue-400 bg-clip-text text-transparent">
                Your peace of mind.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
  Ever forgotten a return deadline or warranty expiry date?
  Or struggled to find an invoice when you needed it most?
  ReturnReady helps you track your purchases, stay aware of
  important deadlines, and store invoices and warranty documents
  all in one place. No more missed deadlines or lost receipts!
</p>
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                onClick={() => {
                  setShowRegister(true)
                  document.getElementById("auth-panel")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 px-8 py-4 font-bold shadow-xl shadow-violet-600/25 transition hover:-translate-y-1 hover:shadow-violet-500/40"
              >
                Get Started Free →
              </button>

              <button
                onClick={() =>
                  document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })
                }
                className="rounded-2xl border border-white/15 px-8 py-4 font-semibold transition hover:bg-white/10"
              >
                Explore Features ↓
              </button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400">
              <span>✓ Organized purchases</span>
              <span>✓ Deadline tracking</span>
              <span>✓ Secure document storage</span>
            </div>
          </div>

          {/* RIGHT SIDE DASHBOARD VISUAL */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-r from-violet-600/30 to-blue-600/30 blur-2xl" />

            <div className="relative rotate-1 rounded-[30px] border border-white/10 bg-[#111a32] p-6 shadow-2xl transition duration-500 hover:rotate-0">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Your purchase vault</p>
                  <h2 className="mt-1 text-2xl font-bold">Good morning 👋</h2>
                </div>
                <div className="rounded-xl bg-violet-500/20 p-3 text-xl">🔔</div>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-blue-500/10 p-4">
                  <p className="text-xs text-slate-400">Products</p>
                  <p className="mt-2 text-3xl font-bold text-blue-400">12</p>
                </div>
                <div className="rounded-2xl bg-violet-500/10 p-4">
                  <p className="text-xs text-slate-400">Warranties</p>
                  <p className="mt-2 text-3xl font-bold text-violet-400">8</p>
                </div>
                <div className="rounded-2xl bg-amber-500/10 p-4">
                  <p className="text-xs text-slate-400">Reminders</p>
                  <p className="mt-2 text-3xl font-bold text-amber-400">3</p>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between">
                <h3 className="font-semibold">Your purchases</h3>
                <span className="text-sm text-violet-400">View all →</span>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                  <img
                    src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=160"
                    alt="Smartphone"
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-semibold">Smartphone</p>
                    <p className="text-sm text-slate-400">₹35,999 · Electronics</p>
                    <p className="mt-1 text-xs text-amber-400">↗ Return deadline approaching</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=160"
                    alt="Wireless headphones"
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-semibold">Wireless Headphones</p>
                    <p className="text-sm text-slate-400">₹4,999 · Electronics</p>
                    <p className="mt-1 text-xs text-emerald-400">✓ Warranty tracked</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-gradient-to-r from-violet-600/20 to-blue-600/20 p-4">
                <p className="text-sm text-slate-300">Your next reminder</p>
                <p className="mt-1 font-semibold">📅 Check your phone's return window</p>
              </div>
            </div>

            <div className="absolute -left-8 top-20 hidden animate-bounce rounded-2xl border border-white/10 bg-[#17213b] p-4 shadow-xl md:block">
              <p className="text-xs text-slate-400">Document Vault</p>
              <p className="mt-1 font-bold">📄 Invoice saved!</p>
            </div>

            <div className="absolute -right-6 bottom-24 hidden rounded-2xl border border-white/10 bg-[#17213b] p-4 shadow-xl md:block">
              <p className="text-xs text-slate-400">Smart Reminder</p>
              <p className="mt-1 font-bold text-amber-300">⏰ Deadline approaching</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-[#0d1429] px-6 py-24 md:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="font-semibold uppercase tracking-[0.25em] text-violet-400">
              Everything in one place
            </p>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Shopping is easy.
              <br />
              <span className="text-slate-400">Keeping track shouldn't be hard.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-slate-400">
              ReturnReady turns scattered receipts and forgotten dates into
              an organized purchase history you can actually use.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <div className="group rounded-3xl border border-white/10 bg-gradient-to-b from-blue-500/10 to-transparent p-8 transition hover:-translate-y-2 hover:border-blue-400/40">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/20 text-3xl transition group-hover:scale-110">
                🛍️
              </div>
              <h3 className="mt-6 text-2xl font-bold">Purchase Tracker</h3>
              <p className="mt-4 leading-7 text-slate-400">
                Keep your products, purchase dates, prices, and categories
                organized. Find any purchase whenever you need it.
              </p>
            </div>

            <div className="group rounded-3xl border border-white/10 bg-gradient-to-b from-violet-500/10 to-transparent p-8 transition hover:-translate-y-2 hover:border-violet-400/40">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/20 text-3xl transition group-hover:scale-110">
                ⏳
              </div>
              <h3 className="mt-6 text-2xl font-bold">Deadline Awareness</h3>
              <p className="mt-4 leading-7 text-slate-400">
                Track return windows and warranty periods so important dates
                don't get buried in your calendar or forgotten.
              </p>
            </div>

            <div className="group rounded-3xl border border-white/10 bg-gradient-to-b from-emerald-500/10 to-transparent p-8 transition hover:-translate-y-2 hover:border-emerald-400/40">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 text-3xl transition group-hover:scale-110">
                📂
              </div>
              <h3 className="mt-6 text-2xl font-bold">Digital Document Vault</h3>
              <p className="mt-4 leading-7 text-slate-400">
                Store invoices and warranty proofs with your purchases.
                No more searching through old emails and paper receipts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXAMPLE */}
      <section className="px-6 py-24 md:px-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="font-semibold uppercase tracking-[0.25em] text-violet-400">
              A real-life example
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-tight">
              Bought a phone today?
              <br />
              <span className="text-violet-400">With ReturnReady, you'll thank yourself later.</span>
            </h2>
            <p className="mt-5 leading-8 text-slate-400">
              <p className="mt-5 leading-8 text-slate-400">
  Bought a phone for ₹35,999? With ReturnReady, you can save its
  purchase details, return deadline, warranty information, and
  invoice all in one place. Weeks later, when you need your receipt
  or want to check your warranty, everything is just a click away.
  No more forgotten deadlines or searching through old emails!
</p>
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20">📅</span>
                <div>
                  <p className="font-semibold">Purchase date</p>
                  <p className="text-sm text-slate-400">Know when you bought it</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20">⏰</span>
                <div>
                  <p className="font-semibold">Return deadline</p>
                  <p className="text-sm text-slate-400">Keep track of your return window</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20">📄</span>
                <div>
                  <p className="font-semibold">Invoice & warranty</p>
                  <p className="text-sm text-slate-400">Keep your proof of purchase handy</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-[40px] bg-violet-600/20 blur-3xl" />
            <img
              src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000"
              alt="Smartphone representing a tracked purchase"
              className="relative h-[420px] w-full rounded-[32px] border border-white/10 object-cover shadow-2xl"
            />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-[#080d20]/90 p-5 backdrop-blur-xl">
              <p className="text-sm text-slate-400">Your purchase, organized</p>
              <p className="mt-1 text-xl font-bold">One product. All its details. One place.</p>
            </div>
          </div>
        </div>
      </section>

      {/* AUTH PANEL */}
      <section id="auth-panel" className="bg-gradient-to-b from-[#101a35] to-[#080d20] px-6 py-24 md:px-16">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">

          <div>
            <p className="font-semibold uppercase tracking-[0.25em] text-violet-400">
              Get started today
            </p>
            <h2 className="mt-4 text-5xl font-extrabold leading-tight">
              Your next purchase deserves
              <span className="text-violet-400"> ReturnReady.</span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-400">
              Start building your personal purchase vault. Keep your
              product details, deadlines, and important documents
              organized from day one.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#101a35] bg-blue-500">🛍️</div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#101a35] bg-violet-500">📄</div>
                <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#101a35] bg-emerald-500">⏰</div>
              </div>
              <p className="text-sm text-slate-400">
                Your purchases, documents, and deadlines.
                <br />
                All organized in one vault.
              </p>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-xl md:p-10">
            <div className="flex gap-2 rounded-2xl bg-white/5 p-1">
              <button
                type="button"
                onClick={() => setShowRegister(false)}
                className={`flex-1 rounded-xl py-3 font-semibold transition ${
                  !showRegister ? "bg-violet-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
                }`}
              >
                Sign In
              </button>

              <button
                type="button"
                onClick={() => setShowRegister(true)}
                className={`flex-1 rounded-xl py-3 font-semibold transition ${
                  showRegister ? "bg-violet-600 text-white shadow-lg" : "text-slate-400 hover:text-white"
                }`}
              >
                Create Account
              </button>
            </div>

            <h2 className="mt-8 text-3xl font-bold">
              {showRegister ? "Join ReturnReady ✨" : "Welcome back 👋"}
            </h2>

            <p className="mt-3 text-slate-400">
              {showRegister
                ? "Create your account and start organizing your purchases."
                : "Sign in to your personal purchase vault."}
            </p>

            <form onSubmit={showRegister ? register : login} className="mt-8">
              {showRegister && (
  <>
    <label className="text-sm font-semibold text-slate-300">
      Full Name
    </label>

    <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      required
      placeholder="Enter your full name"
      className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080d20] p-4 text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
    />
  </>
)}
              <label className="text-sm font-semibold text-slate-300">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080d20] p-4 text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
              />

              <label className="mt-5 block text-sm font-semibold text-slate-300">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080d20] p-4 text-white outline-none transition placeholder:text-slate-600 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
              />

              {error && (
                <p className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loginLoading}
                className="mt-7 w-full rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 py-4 font-bold shadow-lg shadow-violet-600/20 transition hover:-translate-y-0.5 hover:shadow-violet-500/30 disabled:opacity-50"
              >
                {loginLoading
                  ? "Please wait..."
                  : showRegister
                  ? "Create My Account →"
                  : "Sign In to ReturnReady →"}
              </button>

              <p className="mt-5 text-center text-xs text-slate-500">
                Your purchases. Your documents. Your peace of mind.
              </p>
            </form>
          </div>
        </div>
      </section>
      {/* FAQ SECTION */}
<section className="bg-[#0d1429] px-6 py-24 md:px-16">
  <div className="mx-auto max-w-4xl">

    <div className="text-center">
      <p className="font-semibold uppercase tracking-[0.25em] text-violet-400">
        Got Questions?
      </p>
      <h2 className="mt-4 text-4xl font-extrabold md:text-5xl">
        We've got answers.
      </h2>
      <p className="mt-5 text-slate-400">
        Everything you need to know about your personal purchase vault.
      </p>
    </div>

    <div className="mt-12 space-y-4">

      {[
        {
          q: "What is ReturnReady?",
          a: "ReturnReady is your personal purchase and warranty vault. It helps you organize purchases, track return periods and warranty dates, and store important documents."
        },
        {
          q: "How can I track my return deadlines?",
          a: "Add your product purchase date and return period. ReturnReady calculates the return deadline and helps you keep track of upcoming deadlines."
        },
        {
          q: "Can I store my invoices and warranty documents?",
          a: "Yes! You can upload invoices and warranty proofs and access them whenever you need them."
        },
        {
          q: "Can I edit or delete my purchases?",
          a: "Yes. You can update your purchase details or delete a product whenever necessary."
        },
        {
          q: "Are my purchases private?",
          a: "Your purchase records and documents are associated with your account. You must sign in to access your personal information."
        },
        {
          q: "Does ReturnReady send automatic email reminders?",
          a: "ReturnReady currently provides in-app deadline reminders and notifications. Automatic email reminders are not currently supported."
        }
      ].map((item, index) => (
        <details
          key={index}
          className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-violet-400/30"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white">
            {item.q}
            <span className="text-xl text-violet-400 transition group-open:rotate-45">
              +
            </span>
          </summary>

          <p className="mt-4 leading-7 text-slate-400">
            {item.a}
          </p>
        </details>
      ))}

    </div>
  </div>
</section>

{/* CONTACT US SECTION */}
<section className="px-6 py-24 md:px-16">
  <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">

    <div>
      <p className="font-semibold uppercase tracking-[0.25em] text-violet-400">
        Contact & Support
      </p>

      <h2 className="mt-4 text-5xl font-extrabold leading-tight">
        Need a hand?
        <br />
        <span className="text-violet-400">
          We're here for you.
        </span>
      </h2>

      <p className="mt-6 max-w-lg leading-8 text-slate-400">
        Have a question, feedback, or facing an issue with ReturnReady?
        Send us a message. We'd love to hear from you and make your
        experience better.
      </p>

      <div className="mt-10 space-y-5">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/15 text-xl">
            💬
          </div>
          <div>
            <p className="font-semibold">Questions & Feedback</p>
            <p className="text-sm text-slate-400">
              Share your ideas or ask for help.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-xl">
            🛠️
          </div>
          <div>
            <p className="font-semibold">Technical Support</p>
            <p className="text-sm text-slate-400">
              Let us know if something isn't working.
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* CONTACT FORM UI */}
    <div className="rounded-[30px] border border-white/10 bg-white/[0.04] p-8 shadow-2xl md:p-10">

      <h3 className="text-2xl font-bold">
        Send us a message ✉️
      </h3>

      <p className="mt-3 text-sm text-slate-400">
        Fill in the details below.
      </p>

      
<form
  className="mt-8 space-y-5"
  onSubmit={async (e) => {
    e.preventDefault()
    setContactLoading(true)
    setContactStatus('')

    const form = e.currentTarget
    const formData = new FormData(form)

    const contactData = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    }

    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to send message.')
      }

      setContactStatus('Message sent successfully! Thank you for contacting us.')
      form.reset()
    } catch (error) {
      setContactStatus(error.message || 'Something went wrong. Please try again.')
    } finally {
      setContactLoading(false)
    }
  }}
>
  <div>
    <label className="text-sm font-semibold text-slate-300">
      Your Name
    </label>
    <input
      name="name"
      type="text"
      required
      placeholder="Enter your name"
      className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080d20] p-4 text-white outline-none placeholder:text-slate-600 focus:border-violet-500"
    />
  </div>

  <div>
    <label className="text-sm font-semibold text-slate-300">
      Email Address
    </label>
    <input
      name="email"
      type="email"
      required
      placeholder="you@example.com"
      className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080d20] p-4 text-white outline-none placeholder:text-slate-600 focus:border-violet-500"
    />
  </div>

  <div>
    <label className="text-sm font-semibold text-slate-300">
      Subject
    </label>
    <select
      name="subject"
      required
      defaultValue=""
      className="mt-2 w-full rounded-2xl border border-white/10 bg-[#080d20] p-4 text-white outline-none focus:border-violet-500"
    >
      <option value="" disabled>Select a topic</option>
      <option>General Question</option>
      <option>Technical Issue</option>
      <option>Feedback & Suggestions</option>
      <option>Other</option>
    </select>
  </div>

  <div>
    <label className="text-sm font-semibold text-slate-300">
      Message
    </label>
    <textarea
      name="message"
      required
      rows="4"
      placeholder="How can we help you?"
      className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-[#080d20] p-4 text-white outline-none placeholder:text-slate-600 focus:border-violet-500"
    />
  </div>

  <button
    type="submit"
    disabled={contactLoading}
    className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 py-4 font-bold shadow-lg transition hover:-translate-y-0.5 disabled:opacity-50"
  >
    {contactLoading ? 'Sending...' : 'Send Message →'}
  </button>

  {contactStatus && (
    <p className="mt-4 text-center text-sm text-violet-300">
      {contactStatus}
    </p>
  )}
</form>


      <p className="mt-4 text-center text-xs text-slate-500">
        We'd love to hear from you!
      </p>
    </div>

  </div>
</section>
      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8 md:px-16">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <p className="text-lg font-bold">
            Return<span className="text-violet-400">Ready</span>
          </p>
          <p className="text-sm text-slate-500">
            Your purchase & warranty vault · Made to keep life organized.
          </p>
        </div>
      </footer>
    </div>
  )
}
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-slate-200 bg-white p-6 md:block">
        <h1 className="text-2xl font-bold text-blue-700">ReturnReady</h1>
        <p className="mt-2 text-sm text-slate-500">
          Your purchase & warranty vault
        </p>

        <nav className="mt-10 space-y-3">
          {[
            ['dashboard', 'Dashboard'],
            ['products', 'My Products'],
            ['deadlines', 'Upcoming Deadlines'],
            ['documents', 'Documents'],
          ].map(([page, label]) => (
            <button
              key={page}
              type="button"
              onClick={() => {
                setActivePage(page)
                setError('')
                setSuccess('')
                if (page === 'documents' && token) fetchDocuments()
              }}
              className={`block w-full rounded-lg p-3 text-left ${
                activePage === page
                  ? 'bg-blue-50 font-semibold text-blue-700'
                  : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              {label}
            </button>
          ))}
          {role === 'admin' && (
  <button
    type="button"
    onClick={() => {
      setActivePage('adminMessages')
      setError('')
      setSuccess('')
      fetchAdminMessages()
    }}
    className={`block w-full rounded-lg p-3 text-left ${
      activePage === 'adminMessages'
        ? 'bg-blue-50 font-semibold text-blue-700'
        : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
    }`}
  >
    Admin Messages
  </button>
)}
        </nav>
        <button
          onClick={logout}
          className="mt-10 w-full rounded-lg bg-slate-100 p-3 text-left font-medium text-slate-600 hover:bg-slate-200"
        >
          Logout
        </button>
      </aside>

      <main id="dashboard" className="p-6 md:ml-64 md:p-10">
{activePage === 'dashboard' && (
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Welcome to</p>
            <h2 className="text-3xl font-bold">Your Dashboard</h2>
            <p className="mt-2 text-slate-500">
              Keep your purchases and warranties organized.
            </p>
          </div>

<div className="rr-vault-scene my-10 flex items-center justify-center">
  <div className="rr-vault-orbit" />

  <div className="rr-vault-phone">
    <div className="rr-vault-screen">
      <div className="text-3xl">🛍️</div>
      <p className="mt-3 text-xs text-violet-300">MY PURCHASE VAULT</p>
      <h3 className="mt-2 text-xl font-bold text-white">Everything safe.</h3>
      <div className="mt-5 rounded-xl bg-white/10 p-3">
        <p className="text-xs text-slate-300">Warranty Status</p>
        <p className="mt-1 font-bold text-emerald-300">✓ Protected</p>
      </div>
    </div>
  </div>

  <div className="rr-vault-float rr-vault-invoice">
    📄
    <p className="text-xs">Invoice Saved</p>
  </div>

  <div className="rr-vault-float rr-vault-shield">
    🛡️
    <p className="text-xs">Warranty Safe</p>
  </div>
</div>


          
<div className="flex flex-wrap gap-3">
  <button
    onClick={() => setShowNotifications(!showNotifications)}
    className="relative rounded-lg bg-white px-4 py-3 font-semibold text-slate-700 shadow border"
  >
    🔔 Notifications
    {unreadNotifications.length > 0 && (
      <span className="ml-2 rounded-full bg-red-600 px-2 py-1 text-xs text-white">
        {unreadNotifications.length}
      </span>
    )}
  </button>

  <button
  type="button"
  onClick={() => {
  alert("Add Purchase button clicked!")
  setActivePage('products')
  setShowPurchaseForm(true)
  setError('')
  setSuccess('')
}}
  className="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white shadow hover:bg-green-700"
>
  + Add Purchase
</button>
  <button
    onClick={fetchProducts}
    className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white shadow hover:bg-blue-700"
  >
    Refresh Products
  </button>
</div>

        </header>
)}

{showNotifications && (
  <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <div className="flex items-center justify-between">
      <h2 className="text-xl font-bold">Notification Inbox</h2>
      <button
        onClick={markAllAsRead}
        className="text-sm font-semibold text-blue-600 hover:underline"
      >
        Mark all as read
      </button>
    </div>

    {deadlineItems.length === 0 ? (
      <p className="mt-4 text-slate-500">
        No upcoming deadline notifications.
      </p>
    ) : (
      <div className="mt-4 space-y-3">
        {deadlineItems.map((item) => (
          <div
            key={item.id}
            className={`rounded-xl border p-4 ${
              readNotifications.includes(item.id)
                ? 'border-slate-200 bg-white'
                : 'border-blue-200 bg-blue-50'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{item.productName}</p>
                <p className="text-sm text-slate-600">
                  {item.type} · {item.daysLeft === 0
                    ? 'Due today'
                    : `${item.daysLeft} days left`}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Due: {item.date.toLocaleDateString('en-IN')}
                </p>
              </div>

              {!readNotifications.includes(item.id) && (
                <button
                  onClick={() => markAsRead(item.id)}
                  className="text-sm font-semibold text-blue-600 hover:underline"
                >
                  Mark read
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    )}
  </section>
)}

{success && (
  <div className="mt-6 rounded-lg bg-green-50 p-4 text-green-700">
    {success}
  </div>
)}

{/* Add Purchase Modal */}
{showPurchaseForm && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
    <section className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Add New Purchase
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Enter your product and warranty details.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowPurchaseForm(false)}
          className="rounded-lg px-3 py-2 text-xl text-slate-500 hover:bg-slate-100"
        >
          ✕
        </button>
      </div>

      <form
        onSubmit={addPurchase}
        className="mt-6 grid gap-5 sm:grid-cols-2"
      >
        <div>
          <label className="block text-sm font-medium">
            Product Name
          </label>
          <input
            name="productName"
            type="text"
            required
            className="mt-2 w-full rounded-lg border border-slate-300 p-3"
            placeholder="e.g. Samsung Galaxy Phone"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">
            Category
          </label>
          <input
            name="category"
            type="text"
            required
            className="mt-2 w-full rounded-lg border border-slate-300 p-3"
            placeholder="e.g. Electronics"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">
            Price (₹)
          </label>
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            required
            className="mt-2 w-full rounded-lg border border-slate-300 p-3"
            placeholder="30000"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">
            Purchase Date
          </label>
          <input
            name="purchaseDate"
            type="date"
            required
            className="mt-2 w-full rounded-lg border border-slate-300 p-3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">
            Return Period (Days)
          </label>
          <input
            name="returnPeriodDays"
            type="number"
            min="0"
            required
            className="mt-2 w-full rounded-lg border border-slate-300 p-3"
            placeholder="7"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">
            Warranty (Months)
          </label>
          <input
            name="warrantyMonths"
            type="number"
            min="0"
            required
            className="mt-2 w-full rounded-lg border border-slate-300 p-3"
            placeholder="12"
          />
        </div>

        <div className="flex gap-3 sm:col-span-2">
          <button
            type="submit"
            disabled={purchaseLoading}
            className="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
          >
            {purchaseLoading ? "Saving Purchase..." : "Save Purchase"}
          </button>

          <button
            type="button"
            onClick={() => setShowPurchaseForm(false)}
            className="rounded-lg bg-slate-100 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-200"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  </div>
)}

{showPurchaseForm && (
  <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
    <h2 className="text-xl font-bold">Add New Purchase</h2>
    <p className="mt-2 text-sm text-slate-500">
      Enter your product and warranty details.
    </p>

    <form onSubmit={addPurchase} className="mt-6 grid gap-5 sm:grid-cols-2">
      <div>
        <label className="block text-sm font-medium">
  Product Name <span className="text-red-500">*</span>
</label>
        <input
          name="productName"
          type="text"
          required
          className="mt-2 w-full rounded-lg border border-slate-300 p-3"
          placeholder="e.g. Samsung Galaxy Phone"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">
  Category <span className="text-red-500">*</span>
</label>
        <input
          name="category"
          type="text"
          required
          className="mt-2 w-full rounded-lg border border-slate-300 p-3"
          placeholder="e.g. Electronics"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">
  Price (₹) <span className="text-red-500">*</span>
</label>
        <input
          name="price"
          type="number"
          min="0"
          step="0.01"
          required
          className="mt-2 w-full rounded-lg border border-slate-300 p-3"
          placeholder="30000"
        />
      </div>

      <div>
        <label className="block text-sm font-medium">
  Purchase Date <span className="text-red-500">*</span>
</label>
        <input
          name="purchaseDate"
          type="date"
          required
          className="mt-2 w-full rounded-lg border border-slate-300 p-3"
        />
      </div>

      <div>
  <label className="block text-sm font-medium">
    Return Period (Days)
  </label>
  <input
    name="returnPeriodDays"
    type="number"
    min="0"
    step="1"
    className="mt-2 w-full rounded-lg border border-slate-300 p-3"
    placeholder="7"
  />
</div>

<div>
  <label className="block text-sm font-medium">
    Warranty (Months)
  </label>
  <input
    name="warrantyMonths"
    type="number"
    min="0"
    step="1"
    className="mt-2 w-full rounded-lg border border-slate-300 p-3"
    placeholder="12"
  />
</div>

      <div className="flex gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={purchaseLoading}
          className="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
        >
          {purchaseLoading ? 'Saving Purchase...' : 'Save Purchase'}
        </button>

        <button
          type="button"
          onClick={() => setShowPurchaseForm(false)}
          className="rounded-lg bg-slate-100 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-200"
        >
          Cancel
        </button>
      </div>
    </form>
  </section>
)}

{editingProduct && (
  <section className="mt-8 rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
    <h2 className="text-xl font-bold text-slate-900">
      Edit Purchase
    </h2>

    <form
      key={editingProduct._id}
      onSubmit={editPurchase}
      className="mt-6 grid gap-5 sm:grid-cols-2"
    >
      <input
        name="productName"
        defaultValue={editingProduct.productName}
        placeholder="Product Name"
        required
        className="rounded-lg border p-3"
      />

      <input
        name="category"
        defaultValue={editingProduct.category}
        placeholder="Category"
        required
        className="rounded-lg border p-3"
      />

      <input
        name="price"
        type="number"
min="0.01"
step="0.01"
required
        defaultValue={editingProduct.price}
        placeholder="Price"
        
        className="rounded-lg border p-3"
      />

      <input
        name="purchaseDate"
        type="date"
        defaultValue={new Date(editingProduct.purchaseDate).toISOString().split('T')[0]}
        required
        className="rounded-lg border p-3"
      />

      <input
        name="returnPeriodDays"
        type="number"
min="0"
step="1"
        defaultValue={editingProduct.returnPeriodDays}
        placeholder="Return Period (Days)"
        className="rounded-lg border p-3"
      />

      <input
        name="warrantyMonths"
        type="number"
min="0"
step="1"
        defaultValue={editingProduct.warrantyMonths}
        placeholder="Warranty (Months)"
        className="rounded-lg border p-3"
      />

      <button
        type="submit"
        disabled={purchaseLoading}
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        {purchaseLoading ? 'Updating...' : 'Save Changes'}
      </button>

      <button
        type="button"
        onClick={() => setEditingProduct(null)}
        className="rounded-lg bg-slate-200 px-5 py-3 font-semibold text-slate-700"
      >
        Cancel
      </button>
    </form>
  </section>
)}


        {error && (
          <div className="mt-6 rounded-lg bg-red-50 p-4 text-red-600">
            {error}
          </div>
        )}

        {activePage === 'dashboard' && (
<section id="dashboard-overview" className="mt-10 scroll-mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Total Products</p>
            <h3 className="mt-3 text-3xl font-bold">{products.length}</h3>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Active Warranties</p>
            <h3 className="mt-3 text-3xl font-bold text-green-600">
              {activeWarranties}
            </h3>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Return Deadlines Soon</p>
            <h3 className="mt-3 text-3xl font-bold text-orange-500">
              {upcomingReturns}
            </h3>
          </div>
        </section>
)}

{/* Upcoming Deadlines */}
{activePage === 'deadlines' && (
<section
  id="deadlines"
  className="mt-10 scroll-mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
>
  <div className="flex flex-wrap items-center justify-between gap-3">
    <div>
      <h2 className="text-xl font-bold text-slate-900">
        Upcoming Deadlines
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Return windows and warranties expiring in the next 30 days.
      </p>
    </div>

    <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-700">
      {deadlineItems.length} reminders
    </span>
  </div>

  {deadlineItems.length === 0 ? (
    <div className="mt-6 rounded-xl bg-green-50 p-5 text-center">
      <p className="font-semibold text-green-700">
        You're all caught up!
      </p>
      <p className="mt-1 text-sm text-green-600">
        No return deadlines or warranty expiries in the next 30 days.
      </p>
    </div>
  ) : (
    <div className="mt-6 space-y-3">
      {deadlineItems.map((item) => (
        <div
          key={item.id}
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-100 p-4"
        >
          <div>
            <p className="font-semibold text-slate-900">
              {item.productName}
            </p>

            <p className="mt-1 text-sm text-slate-500">
              {item.type}
            </p>

            <p className="mt-1 text-sm text-slate-600">
              Due: {item.date.toLocaleDateString('en-IN')}
            </p>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              item.daysLeft <= 7
                ? 'bg-red-100 text-red-700'
                : 'bg-orange-100 text-orange-700'
            }`}
          >
            {item.daysLeft === 0
              ? 'Due today'
              : `${item.daysLeft} days left`}
          </span>
        </div>
      ))}
    </div>
  )}
</section>
)}

{showPurchaseForm && (
  <section className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
    <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl"></div>
  <h2 className="text-xl font-bold">My Purchases</h2>
  <div className="mt-5 flex flex-col gap-4 sm:flex-row">
    <input
      type="text"
      placeholder="Search products by name..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full rounded-lg border border-slate-300 bg-white p-3 outline-none focus:border-blue-500"
    />

    <select
      value={categoryFilter}
      onChange={(e) => setCategoryFilter(e.target.value)}
      className="rounded-lg border border-slate-300 bg-white p-3"
    >
      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  </div>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left">
              <thead className="bg-slate-100 text-sm text-slate-500">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Return Deadline</th>
                  <th className="p-4">Warranty Expires</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              
<tbody>
  {loading ? (
    <tr>
      <td colSpan="5" className="p-6 text-center text-slate-500">
        Loading products...
      </td>
    </tr>
  ) : products.length === 0 ? (
    <tr>
      <td colSpan="5" className="p-6 text-center text-slate-500">
        No purchases added yet.
      </td>
    </tr>
  ) : filteredProducts.length === 0 ? (
    <tr>
      <td colSpan="5" className="p-10 text-center">
        <div className="flex flex-col items-center gap-2">
          <span className="text-3xl">🔍</span>
          <p className="font-semibold text-slate-700">
            No products found
          </p>
          <p className="text-sm text-slate-500">
            We couldn't find any products matching your search.
            Try another product name.
          </p>
          <button
            onClick={() => setSearchTerm("")}
            className="mt-2 rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
          >
            Clear Search
          </button>
        </div>
      </td>
    </tr>
  ) : (
    filteredProducts.map((product) => (
      <tr key={product._id} className="border-t border-slate-100">
        <td className="p-4">
          <p className="font-semibold">{product.productName}</p>
          <p className="text-sm text-slate-500">{product.category}</p>
        </td>

        <td className="p-4">
          ₹{product.price.toLocaleString('en-IN')}
        </td>

        <td className="p-4">
          {getReturnDate(product).toLocaleDateString('en-IN')}
        </td>

        <td className="p-4">
          {getWarrantyDate(product).toLocaleDateString('en-IN')}
        </td>

        <td className="p-4">
          <div className="flex gap-2">
            <button
              onClick={() => setEditingProduct(product)}
              className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Edit
            </button>

            <button
              onClick={() => setDeletingProduct(product)}
              className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </td>
      </tr>
    ))
  )}
</tbody>

            </table>
          </div>
        </section>
)}
{activePage === 'dashboard' && (
  <>
    {/* RECENT PURCHASES */}
    <section className="mt-10 rounded-3xl border border-violet-400/20 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 shadow-2xl">
  <div className="mb-6 flex items-center justify-between">
    <div>
      <h2 className="text-2xl font-bold text-white">
        ✨ Recent Purchases
      </h2>
      <p className="mt-1 text-sm text-slate-400">
        Your latest purchases, safely stored.
      </p>
    </div>
    <span className="rounded-full bg-violet-500/20 px-4 py-2 text-sm text-violet-300">
      {products.length} Items
    </span>
  </div>

  {products.length === 0 ? (
    <p className="rounded-xl bg-white/5 p-5 text-slate-400">
      Your purchase vault is waiting for its first item!
    </p>
  ) : (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.slice(-3).reverse().map((product) => (
        <div
          key={product._id}
          className="rounded-2xl border border-white/10 bg-white/5 p-5 transition duration-300 hover:-translate-y-2 hover:border-violet-400/50 hover:bg-violet-500/10"
        >
          <div className="flex items-start justify-between">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/30 to-blue-500/30 text-2xl">
              {product.category?.toLowerCase().includes("phone")
                ? "📱"
                : product.category?.toLowerCase().includes("laptop")
                ? "💻"
                : product.category?.toLowerCase().includes("audio")
                ? "🎧"
                : "🛍️"}
            </div>
            <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              ✓ Saved
            </span>
          </div>

          <h3 className="mt-4 truncate text-lg font-bold text-white">
            {product.productName}
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            {product.category}
          </p>

          <p className="mt-4 text-xl font-bold text-violet-300">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </p>

          <div className="mt-4 border-t border-white/10 pt-3 text-xs text-slate-400">
            🛡️ Warranty: {product.warrantyMonths} months
          </div>
        </div>
        ))}
    </div>
  )}
  </section>
  </>
)}

        {/* Documents */}
        {activePage === 'documents' && (
<section
          id="documents"
          className="mt-10 scroll-mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Documents</h2>
              <p className="mt-1 text-sm text-slate-500">
                Upload and access invoices and warranty proofs for your purchases.
              </p>
            </div>
            <button
              type="button"
              onClick={fetchDocuments}
              disabled={documentsLoading}
              className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {documentsLoading ? 'Loading...' : 'Refresh Documents'}
            </button>
          </div>

          <form onSubmit={uploadDocument} className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium">Product</label>
              <select
                name="productId"
                required
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3"
                defaultValue=""
              >
                <option value="" disabled>Select a purchase</option>
                {products.map((product) => (
                  <option key={product._id} value={product._id}>
                    {product.productName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium">Document Type</label>
              <select
                name="documentType"
                required
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3"
                defaultValue="Invoice"
              >
                <option value="Invoice">Invoice</option>
                <option value="Warranty Proof">Warranty Proof</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium">Choose document (PDF, JPG, PNG)</label>
              <input
                name="document"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                required
                className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3"
              />
              <p className="mt-1 text-xs text-slate-500">
                Keep the invoice or warranty card linked to the correct product.
              </p>
            </div>

            <button
              type="submit"
              disabled={documentUploading || products.length === 0}
              className="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 sm:col-span-2 sm:w-fit"
            >
              {documentUploading ? 'Uploading...' : 'Upload Document'}
            </button>
          </form>

          <div className="mt-8">
            <h3 className="font-semibold text-slate-900">Saved Documents</h3>
            {documentsLoading ? (
              <p className="mt-3 text-sm text-slate-500">Loading documents...</p>
            ) : documents.length === 0 ? (
              <div className="mt-3 rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-500">
                No documents uploaded yet. Upload an invoice or warranty proof above.
              </div>
            ) : (
              <div className="mt-3 space-y-3">
                {documents.map((doc) => (
                  <div
                    key={doc._id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"
                  >
                    <div>
                      <p className="font-semibold">{doc.originalName || doc.fileName}</p>
                      <p className="text-sm text-slate-500">
                        {doc.productName} · {doc.documentType}
                      </p>
                    </div>
                    

<div className="flex gap-2">
  <button
    onClick={async () => {
      try {
        const response = await fetch(
          `${API_URL}/documents/${doc._id}/download`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || "Unable to view document");
        }

        const blob = await response.blob();
        const fileURL = window.URL.createObjectURL(blob);

        window.open(fileURL, "_blank");
        setTimeout(() => window.URL.revokeObjectURL(fileURL), 60000);
      } catch (error) {
        alert(error.message);
      }
    }}
    className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
  >
    View
  </button>

  <button
    onClick={async () => {
      try {
        const response = await fetch(
          `${API_URL}/documents/${doc._id}/download`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || "Unable to download document");
        }

        const blob = await response.blob();
        const fileURL = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = fileURL;
        link.download = doc.originalName || doc.fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();

        window.URL.revokeObjectURL(fileURL);
      } catch (error) {
        alert(error.message);
      }
    }}
    className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
  >
    Download
  </button>
</div>


                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
)}
{activePage === 'adminMessages' && (
  <section>
    <h2 className="text-3xl font-bold text-slate-900">
      Admin Messages
    </h2>

    <p className="mt-2 text-slate-500">
      Messages submitted through the Contact Us form.
    </p>

    {adminMessages.length === 0 ? (
      <div className="mt-6 rounded-xl bg-white p-6 text-slate-500 shadow">
        No contact messages found.
      </div>
    ) : (
      <div className="mt-6 space-y-4">
        {adminMessages.map((message) => (
          <div
            key={message._id}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-lg font-bold text-slate-900">
              {message.subject}
            </h3>

            <p className="mt-2 text-sm text-slate-600">
              From: {message.name} ({message.email})
            </p>

            <p className="mt-4 whitespace-pre-wrap text-slate-700">
              {message.message}
            </p>

            <p className="mt-4 text-xs text-slate-400">
              {new Date(message.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    )}
  </section>
)}
{activePage === 'dashboard' && (
        <footer className="mt-10 text-sm text-slate-400">
          ReturnReady — Your documents, deadlines, and warranties in one place.

                </footer>
)}

        {/* Delete Confirmation Popup */}
        {deletingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-3xl">
                🗑️
              </div>

              <h2 className="mb-2 text-2xl font-bold text-gray-900">
                Delete Purchase?
              </h2>

              <p className="mb-2 text-gray-600">
                Are you sure you want to delete
                <span className="font-semibold text-gray-900">
                  {' '}{deletingProduct.productName}
                </span>?
              </p>

              <p className="mb-6 text-sm text-gray-500">
                This action cannot be undone. Your purchase record will be permanently deleted.
              </p>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setDeletingProduct(null)}
                  disabled={deleteLoading}
                  className="rounded-xl border border-gray-300 px-5 py-2.5 font-medium text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  onClick={deletePurchase}
                  disabled={deleteLoading}
                  className="rounded-xl bg-red-600 px-5 py-2.5 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {deleteLoading ? 'Deleting...' : 'Yes, Delete'}
                </button>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}

export default App
