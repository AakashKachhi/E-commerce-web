// Expanded Product Catalog
const products = [
  {
    id: 1,
    name: "Ocean Master Pro",
    price: 299,
    category: "Sports",
    rating: "4.8",
    image:
      "assets/Ocean.jpg",
    description: "A high-performance dive watch water-resistant up to 200m.",
    colors: ["Black", "Blue"],
    sizes: ["M", "L"],
  },
  {
    id: 2,
    name: "Classic Gold Elite",
    price: 899,
    category: "Luxury",
    rating: "5.0",
    image:
      "assets/Classic.jpg",
    description: "Premium 18k gold-plated watch for formal occasions.",
    colors: ["Gold"],
    sizes: ["S", "M"],
  },
  {
    id: 3,
    name: "TechFit Smartwatch",
    price: 199,
    category: "Smartwatch",
    rating: "4.5",
    image:
      "assets/TechFit.jpg",
    description:
      "Track your fitness and heart rate with a sleek modern design.",
    colors: ["Black", "White", "Pink"],
    sizes: ["S", "M", "L"],
  },
  {
    id: 4,
    name: "Silver Chronograph",
    price: 450,
    category: "Luxury",
    rating: "4.7",
    image:
      "assets/Silver.jpg",
    description: "Detailed chronograph features with a stainless steel band.",
    colors: ["Silver"],
    sizes: ["M", "L"],
  },
  {
    id: 5,
    name: "Midnight Stealth",
    price: 150,
    category: "Sports",
    rating: "4.2",
    image:
      "assets/Midnight.jpg",
    description: "Durable tactical watch with a matte black finish.",
    colors: ["Black", "Green"],
    sizes: ["L", "XL"],
  },
  {
    id: 6,
    name: "Rose Gold Minimalist",
    price: 250,
    category: "Luxury",
    rating: "4.9",
    image:
      "assets/Ocean.jpg",
    description: "Simple, elegant, and perfect for everyday wear.",
    colors: ["Rose Gold"],
    sizes: ["S", "M"],
  },
]

let cart = JSON.parse(localStorage.getItem("cart")) || []

function updateCartCount() {
  const countElements = document.querySelectorAll("#cart-count")
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  countElements.forEach((el) => (el.innerText = totalItems))
}

function showToast(message) {
  const toast = document.createElement("div")
  toast.className =
    "fixed bottom-5 right-5 bg-green-600 text-white px-6 py-3 rounded shadow-lg transition-opacity duration-300"
  toast.innerText = message
  document.body.appendChild(toast)
  setTimeout(() => {
    toast.remove()
  }, 3000)
}

function renderProducts(productsToRender, containerId) {
  const container = document.getElementById(containerId)
  if (!container) return
  container.innerHTML = ""
  productsToRender.forEach((product) => {
    container.innerHTML += `
            <div class="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition flex flex-col">
                <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover rounded-md mb-4">
                <h3 class="text-xl font-semibold">${product.name}</h3>
                <p class="text-gray-500 mb-2">${product.category}</p>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-blue-600 font-bold text-lg">$${product.price}</span>
                    <span class="text-yellow-500">⭐ ${product.rating}</span>
                </div>
                <div class="mt-auto flex gap-2">
                    <button onclick="addToCart(${product.id}, 1)" class="bg-blue-600 text-white px-4 py-2 rounded flex-1 hover:bg-blue-700">Add to Cart</button>
                    <a href="product.html?id=${product.id}" class="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300">Details</a>
                </div>
            </div>`
  })
}

function addToCart(
  productId,
  quantity = 1,
  color = "Default",
  size = "Default",
) {
  const product = products.find((p) => p.id === productId)
  const existingItem = cart.find(
    (item) =>
      item.id === productId && item.color === color && item.size === size,
  )

  if (existingItem) {
    existingItem.quantity += parseInt(quantity)
  } else {
    cart.push({ ...product, quantity: parseInt(quantity), color, size })
  }
  localStorage.setItem("cart", JSON.stringify(cart))
  updateCartCount()
  showToast(`${product.name} Added to Cart!`)
}

// Logic for Product Details Page
function loadProductDetails() {
  const params = new URLSearchParams(window.location.search)
  const productId = parseInt(params.get("id"))
  const product = products.find((p) => p.id === productId)

  if (!product) {
    document.getElementById("product-details-container").innerHTML =
      "<p>Product not found.</p>"
    return
  }

  document.getElementById("prod-image").src = product.image
  document.getElementById("prod-name").innerText = product.name
  document.getElementById("prod-price").innerText = `$${product.price}`
  document.getElementById("prod-rating").innerText = `⭐ ${product.rating}`
  document.getElementById("prod-desc").innerText = product.description

  const colorSelect = document.getElementById("prod-color")
  product.colors.forEach(
    (c) => (colorSelect.innerHTML += `<option value="${c}">${c}</option>`),
  )

  const sizeSelect = document.getElementById("prod-size")
  product.sizes.forEach(
    (s) => (sizeSelect.innerHTML += `<option value="${s}">${s}</option>`),
  )

  document.getElementById("add-to-cart-btn").onclick = () => {
    const qty = document.getElementById("prod-qty").value
    const color = colorSelect.value
    const size = sizeSelect.value
    addToCart(product.id, qty, color, size)
  }

  document.getElementById("buy-now-btn").onclick = () => {
    const qty = document.getElementById("prod-qty").value
    addToCart(product.id, qty, colorSelect.value, sizeSelect.value)
    window.location.href = "checkout.html"
  }
}

// Logic for Cart Page
function renderCart() {
  const container = document.getElementById("cart-items")
  const totalEl = document.getElementById("cart-total")
  if (!container) return

  container.innerHTML = ""
  let total = 0

  if (cart.length === 0) {
    container.innerHTML = '<p class="text-gray-500">Your cart is empty.</p>'
    totalEl.innerText = "$0"
    return
  }

  cart.forEach((item, index) => {
    total += item.price * item.quantity
    container.innerHTML += `
            <div class="flex items-center justify-between bg-white p-4 mb-4 rounded shadow">
                <div class="flex items-center gap-4">
                    <img src="${item.image}" class="w-16 h-16 object-cover rounded">
                    <div>
                        <h4 class="font-bold">${item.name}</h4>
                        <p class="text-sm text-gray-500">Color: ${item.color} | Size: ${item.size}</p>
                        <p class="text-blue-600 font-bold">$${item.price}</p>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <input type="number" value="${item.quantity}" min="1" onchange="updateQty(${index}, this.value)" class="w-16 border p-1 rounded">
                    <button onclick="removeFromCart(${index})" class="text-red-500 hover:text-red-700 font-bold">X</button>
                </div>
            </div>`
  })
  totalEl.innerText = `$${total}`
}

function updateQty(index, newQty) {
  cart[index].quantity = parseInt(newQty)
  localStorage.setItem("cart", JSON.stringify(cart))
  renderCart()
  updateCartCount()
}

function removeFromCart(index) {
  cart.splice(index, 1)
  localStorage.setItem("cart", JSON.stringify(cart))
  renderCart()
  updateCartCount()
}

// Initialize Logic based on active page
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount()

  if (document.getElementById("featured-products")) {
    // This will now take the first 4 products from the array and display them
    renderProducts(products.slice(0, 4), "featured-products")
  }

  if (document.getElementById("product-list")) {
    renderProducts(products, "product-list")

    let currentProducts = [...products]

    const applyFilters = () => {
      const term = document.getElementById("search-bar").value.toLowerCase()
      const category = document.getElementById("category-filter").value
      const sort = document.getElementById("sort-filter").value

      let filtered = products.filter((p) => p.name.toLowerCase().includes(term))
      if (category !== "All")
        filtered = filtered.filter((p) => p.category === category)

      if (sort === "low") filtered.sort((a, b) => a.price - b.price)
      if (sort === "high") filtered.sort((a, b) => b.price - a.price)

      renderProducts(filtered, "product-list")
    }

    document
      .getElementById("search-bar")
      .addEventListener("input", applyFilters)
    document
      .getElementById("category-filter")
      .addEventListener("change", applyFilters)
    document
      .getElementById("sort-filter")
      .addEventListener("change", applyFilters)
  }

  if (document.getElementById("product-details-container")) loadProductDetails()
  if (document.getElementById("cart-items")) renderCart()
})
