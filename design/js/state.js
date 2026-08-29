/**
 * E-COMMERCE DESIGN SYSTEM: STATE MANAGER & PERSISTENCE
 * Handles cart, wishlist, active coupon, saved addresses, and user sessions.
 */

const StorageKeys = {
  CART: "ecom_cart_v1",
  WISHLIST: "ecom_wishlist_v1",
  COUPON: "ecom_coupon_v1",
  USER: "ecom_user_v1",
  ADDRESSES: "ecom_addresses_v1",
  ORDERS: "ecom_orders_v1"
};

// Initial default seed cart if storage is empty
const INITIAL_CART = [
  { productId: "prod-1", qty: 1, variant: "Space Gray" },
  { productId: "prod-7", qty: 1, variant: "Monochrome Noir" }
];

const INITIAL_WISHLIST = ["prod-2", "prod-4"];

const INITIAL_USER = {
  name: "Alexander Chen",
  email: "alex.chen@example.com",
  avatar: "AC",
  phone: "+1 (555) 234-5678",
  role: "customer"
};

const INITIAL_ADDRESSES = [
  {
    id: "addr-1",
    name: "Home",
    recipient: "Alexander Chen",
    street: "742 Evergreen Terrace, Suite 4B",
    city: "San Francisco",
    state: "CA",
    zip: "94107",
    country: "United States",
    phone: "+1 (555) 234-5678",
    isDefault: true
  },
  {
    id: "addr-2",
    name: "Design Studio",
    recipient: "Alexander Chen",
    street: "100 Innovation Way, Floor 8",
    city: "San Jose",
    state: "CA",
    zip: "95113",
    country: "United States",
    phone: "+1 (555) 987-6543",
    isDefault: false
  }
];

class StoreStateManager {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem(StorageKeys.CART)) {
      localStorage.setItem(StorageKeys.CART, JSON.stringify(INITIAL_CART));
    }
    if (!localStorage.getItem(StorageKeys.WISHLIST)) {
      localStorage.setItem(StorageKeys.WISHLIST, JSON.stringify(INITIAL_WISHLIST));
    }
    if (!localStorage.getItem(StorageKeys.USER)) {
      localStorage.setItem(StorageKeys.USER, JSON.stringify(INITIAL_USER));
    }
    if (!localStorage.getItem(StorageKeys.ADDRESSES)) {
      localStorage.setItem(StorageKeys.ADDRESSES, JSON.stringify(INITIAL_ADDRESSES));
    }
    if (!localStorage.getItem(StorageKeys.ORDERS)) {
      localStorage.setItem(StorageKeys.ORDERS, JSON.stringify(MOCK_ORDERS));
    }
  }

  /* Cart Operations */
  getCart() {
    try {
      return JSON.parse(localStorage.getItem(StorageKeys.CART)) || [];
    } catch {
      return [];
    }
  }

  saveCart(cart) {
    localStorage.setItem(StorageKeys.CART, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent("cart:updated", { detail: { cart } }));
  }

  addToCart(productId, qty = 1, variant = "") {
    const cart = this.getCart();
    const existingIndex = cart.findIndex(
      (item) => item.productId === productId && item.variant === variant
    );

    if (existingIndex > -1) {
      cart[existingIndex].qty += qty;
    } else {
      cart.push({ productId, qty, variant });
    }

    this.saveCart(cart);
    return cart;
  }

  updateCartQty(productId, qty, variant = "") {
    let cart = this.getCart();
    if (qty <= 0) {
      cart = cart.filter((item) => !(item.productId === productId && item.variant === variant));
    } else {
      const item = cart.find((item) => item.productId === productId && item.variant === variant);
      if (item) item.qty = qty;
    }
    this.saveCart(cart);
    return cart;
  }

  removeFromCart(productId, variant = "") {
    const cart = this.getCart().filter(
      (item) => !(item.productId === productId && item.variant === variant)
    );
    this.saveCart(cart);
    return cart;
  }

  clearCart() {
    this.saveCart([]);
    this.removeCoupon();
  }

  getCartCount() {
    return this.getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  getCartTotals() {
    const cart = this.getCart();
    let subtotal = 0;
    const itemsDetailed = [];

    cart.forEach((item) => {
      const product = MOCK_PRODUCTS.find((p) => p.id === item.productId);
      if (product) {
        const itemTotal = product.price * item.qty;
        subtotal += itemTotal;
        itemsDetailed.push({
          ...item,
          product,
          itemTotal
        });
      }
    });

    const coupon = this.getCoupon();
    let discount = 0;
    if (coupon) {
      if (coupon.discountPercent > 0) {
        discount = (subtotal * coupon.discountPercent) / 100;
      }
    }

    const shipping = subtotal > 150 || (coupon && coupon.freeShipping) || subtotal === 0 ? 0 : 4.99;
    const tax = subtotal > 0 ? (subtotal - discount) * 0.08 : 0; // 8% estimated tax
    const total = Math.max(0, subtotal - discount + shipping + tax);

    return {
      itemsDetailed,
      subtotal,
      discount,
      shipping,
      tax,
      total,
      coupon
    };
  }

  /* Coupon Operations */
  getCoupon() {
    try {
      return JSON.parse(localStorage.getItem(StorageKeys.COUPON)) || null;
    } catch {
      return null;
    }
  }

  applyCoupon(code) {
    const found = MOCK_COUPONS.find((c) => c.code.toUpperCase() === code.trim().toUpperCase());
    if (found) {
      localStorage.setItem(StorageKeys.COUPON, JSON.stringify(found));
      window.dispatchEvent(new CustomEvent("cart:updated"));
      return { success: true, coupon: found };
    }
    return { success: false, message: "Invalid promotional code" };
  }

  removeCoupon() {
    localStorage.removeItem(StorageKeys.COUPON);
    window.dispatchEvent(new CustomEvent("cart:updated"));
  }

  /* Wishlist Operations */
  getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(StorageKeys.WISHLIST)) || [];
    } catch {
      return [];
    }
  }

  saveWishlist(list) {
    localStorage.setItem(StorageKeys.WISHLIST, JSON.stringify(list));
    window.dispatchEvent(new CustomEvent("wishlist:updated", { detail: { wishlist: list } }));
  }

  toggleWishlist(productId) {
    let list = this.getWishlist();
    const isAdded = !list.includes(productId);
    if (isAdded) {
      list.push(productId);
    } else {
      list = list.filter((id) => id !== productId);
    }
    this.saveWishlist(list);
    return isAdded;
  }

  isInWishlist(productId) {
    return this.getWishlist().includes(productId);
  }

  getWishlistCount() {
    return this.getWishlist().length;
  }

  /* User & Address Operations */
  getUser() {
    try {
      return JSON.parse(localStorage.getItem(StorageKeys.USER)) || INITIAL_USER;
    } catch {
      return INITIAL_USER;
    }
  }

  getAddresses() {
    try {
      return JSON.parse(localStorage.getItem(StorageKeys.ADDRESSES)) || INITIAL_ADDRESSES;
    } catch {
      return INITIAL_ADDRESSES;
    }
  }

  addAddress(address) {
    const list = this.getAddresses();
    address.id = "addr-" + Date.now();
    if (address.isDefault) {
      list.forEach((a) => (a.isDefault = false));
    }
    list.push(address);
    localStorage.setItem(StorageKeys.ADDRESSES, JSON.stringify(list));
    return list;
  }

  deleteAddress(id) {
    let list = this.getAddresses().filter((a) => a.id !== id);
    if (list.length > 0 && !list.some((a) => a.isDefault)) {
      list[0].isDefault = true;
    }
    localStorage.setItem(StorageKeys.ADDRESSES, JSON.stringify(list));
    return list;
  }

  /* Orders */
  getOrders() {
    try {
      return JSON.parse(localStorage.getItem(StorageKeys.ORDERS)) || MOCK_ORDERS;
    } catch {
      return MOCK_ORDERS;
    }
  }

  createOrder(orderData) {
    const orders = this.getOrders();
    const newOrder = {
      id: "ORD-" + Math.floor(10000 + Math.random() * 90000),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      ...orderData
    };
    orders.unshift(newOrder);
    localStorage.setItem(StorageKeys.ORDERS, JSON.stringify(orders));
    this.clearCart();
    return newOrder;
  }
}

// Global singleton instance
window.StoreState = new StoreStateManager();
