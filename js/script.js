var KEYS = {
  cart: "eoe_cart",
  users: "eoe_users",
  session: "eoe_session",
  orders: "eoe_orders",
  stock: "eoe_stock"
};

var SHIPPING = { JNE: 8000, "J&T": 10000, SiCepat: 6000 };

var EWALLETS = {
  DANA: "0831-0814-7890",
  GoPay: "0831-0814-7890",
  ShopeePay: "0831-0814-7890"
};
var EWALLET_OWNER = "Echoes of Era";

var STATUSES = ["Menunggu Pembayaran", "Diproses", "Dikirim", "Selesai"];
var STATUS_BADGES = [
  "bg-amber-100 text-amber-800",
  "bg-sky-100 text-sky-800",
  "bg-blue-100 text-blue-800",
  "bg-emerald-100 text-emerald-800"
];

var PROVINCES = [
  "Aceh", "Sumatera Utara", "Sumatera Barat", "Riau", "Kepulauan Riau", "Jambi", "Sumatera Selatan",
  "Kepulauan Bangka Belitung", "Bengkulu", "Lampung", "DKI Jakarta", "Banten", "Jawa Barat", "Jawa Tengah",
  "DI Yogyakarta", "Jawa Timur", "Bali", "Nusa Tenggara Barat", "Nusa Tenggara Timur", "Kalimantan Barat",
  "Kalimantan Tengah", "Kalimantan Selatan", "Kalimantan Timur", "Kalimantan Utara", "Sulawesi Utara",
  "Gorontalo", "Sulawesi Tengah", "Sulawesi Barat", "Sulawesi Selatan", "Sulawesi Tenggara", "Maluku",
  "Maluku Utara", "Papua", "Papua Barat", "Papua Barat Daya", "Papua Selatan", "Papua Tengah", "Papua Pegunungan"
];

var REDIRECT_ALLOWED = ["checkout.html", "cart.html", "account.html", "orders.html"];

function loadData(key, fallback) {
  try {
    var data = JSON.parse(localStorage.getItem(key));
    return data !== null ? data : fallback;
  } catch (err) {
    return fallback;
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function formatRupiah(angka) {
  return "Rp " + Number(angka).toLocaleString("id-ID");
}

function formatTanggal(isoString) {
  return new Date(isoString).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

function getProduct(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === Number(id)) return products[i];
  }
  return null;
}

function esc(text) {
  return String(text).replace(/[&<>"']/g, function (c) {
    var map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return map[c];
  });
}

function syncStockFromOrders() {
  var soldMap = loadData(KEYS.stock, {});
  var orders = loadData(KEYS.orders, []);

  for (var i = 0; i < orders.length; i++) {
    var items = orders[i].items || [];
    for (var j = 0; j < items.length; j++) {
      soldMap[items[j].id] = 0;
    }
  }

  if (typeof products !== "undefined") {
    for (var k = 0; k < products.length; k++) {
      if (soldMap[products[k].id] !== undefined) {
        products[k].stock = soldMap[products[k].id];
      }
    }
  }
}
syncStockFromOrders();

function showToast(message, type) {
  var box = document.getElementById("toastContainer");
  if (!box) {
    box = document.createElement("div");
    box.id = "toastContainer";
    box.className = "fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm";
    document.body.appendChild(box);
  }

  var warna = type === "danger" ? "bg-red-600" : "bg-emerald-700";
  var el = document.createElement("div");
  el.className = "flex items-center justify-between gap-3 px-4 py-3 rounded-md shadow-lg text-white text-sm transition-opacity duration-200 " + warna;
  el.innerHTML =
    "<span>" + esc(message) + "</span>" +
    '<button type="button" class="text-white/80 hover:text-white text-lg leading-none cursor-pointer">&times;</button>';
  box.appendChild(el);

  function closeToast() {
    el.classList.add("opacity-0");
    setTimeout(function () { el.remove(); }, 200);
  }

  el.querySelector("button").addEventListener("click", closeToast);
  setTimeout(closeToast, 2500);
}

function getCart() {
  return loadData(KEYS.cart, []);
}

function saveCart(cart) {
  saveData(KEYS.cart, cart);
  updateCartBadge();
}

function getCartDetailed() {
  var cart = getCart();
  var hasil = [];
  for (var i = 0; i < cart.length; i++) {
    var produk = getProduct(cart[i].id);
    if (produk) {
      hasil.push({
        product: produk,
        qty: cart[i].qty,
        selected: cart[i].selected !== false
      });
    }
  }
  return hasil;
}

function updateCartBadge() {
  var badge = document.getElementById("cartBadge");
  if (!badge) return;
  var cart = getCart();
  var totalQty = 0;
  for (var i = 0; i < cart.length; i++) {
    totalQty += cart[i].qty;
  }
  badge.textContent = totalQty;
  badge.classList.toggle("hidden", totalQty === 0);
}

function addToCart(id, qty) {
  var p = getProduct(id);
  if (!p) return { ok: false, msg: "Produk tidak ditemukan." };
  if (p.stock <= 0) return { ok: false, msg: "Maaf, produk ini sudah habis." };

  var cart = getCart();
  var existing = null;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === p.id) existing = cart[i];
  }

  var currentQty = existing ? existing.qty : 0;
  if (currentQty + qty > p.stock) {
    return { ok: false, msg: "Stok hanya tersedia " + p.stock + " pcs." };
  }

  if (existing) {
    existing.qty += qty;
    existing.selected = true;
  } else {
    cart.push({ id: p.id, qty: qty, selected: true });
  }

  saveCart(cart);
  return { ok: true, msg: p.name + " ditambahkan ke keranjang." };
}

function getSession() {
  return loadData(KEYS.session, null);
}

function setSession(user) {
  saveData(KEYS.session, { name: user.name, email: user.email });
}

function getUsers() {
  return loadData(KEYS.users, []);
}

function redirectAfterLogin() {
  var target = new URLSearchParams(location.search).get("redirect");
  if (REDIRECT_ALLOWED.indexOf(target) !== -1) {
    location.href = target;
  } else {
    location.href = "account.html";
  }
}

function requireLogin(page) {
  if (!getSession()) {
    location.href = "login.html?redirect=" + page;
    return false;
  }
  return true;
}

function getAllOrders() {
  return loadData(KEYS.orders, []);
}

function getUserOrders(email) {
  var all = getAllOrders();
  var hasil = [];
  for (var i = 0; i < all.length; i++) {
    if (all[i].email === email) hasil.push(all[i]);
  }
  hasil.sort(function (a, b) {
    return new Date(b.date) - new Date(a.date);
  });
  return hasil;
}

function productCardHtml(p) {
  var soldOut = p.stock <= 0;
  var link = "product-detail.html?id=" + p.id;
  var imgClass = soldOut ? "grayscale opacity-50" : "";
  var titleClass = soldOut ? "text-brown-soft" : "text-brown";
  var priceClass = soldOut ? "line-through text-brown-soft" : "text-brown";
  var badgeHtml = soldOut
    ? '<span class="absolute top-2.5 left-2.5 bg-brown text-white text-xs font-medium uppercase tracking-wider px-2.5 py-1 rounded">Sold Out</span>'
    : "";

  return (
    '<div class="bg-white border border-beige rounded-md overflow-hidden flex flex-col h-full transition-shadow hover:shadow-lg">' +
      '<a href="' + link + '" class="block relative aspect-[4/5] overflow-hidden bg-beige">' +
        '<img src="' + p.image + '" alt="' + esc(p.name) + '" class="w-full h-full object-cover ' + imgClass + '">' +
        badgeHtml +
      "</a>" +
      '<div class="p-4 flex flex-col flex-1">' +
        '<p class="text-xs uppercase tracking-wider text-brown-soft mb-1">' + esc(p.category || p.type) + "</p>" +
        '<h3 class="text-base font-semibold mb-1 ' + titleClass + '">' + esc(p.name) + "</h3>" +
        '<p class="font-bold mb-3 ' + priceClass + '">' + formatRupiah(p.price) + "</p>" +
        '<a href="' + link + '" class="mt-auto block text-center px-3 py-1.5 rounded bg-white border-[1.5px] border-brown text-brown text-sm font-medium hover:bg-brown hover:text-white transition-colors">View Details</a>' +
      "</div>" +
    "</div>"
  );
}

function renderProductGrid(list, containerId) {
  var box = document.getElementById(containerId);
  if (!box) return;
  if (list.length === 0) {
    box.innerHTML = '<div class="col-span-full text-center text-brown-soft py-12">Produk tidak ditemukan.</div>';
    return;
  }
  var html = "";
  for (var i = 0; i < list.length; i++) {
    html += productCardHtml(list[i]);
  }
  box.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", function () {
  initNavbar();

  var page = document.body.dataset.page;
  if (page === "home") initHome();
  else if (page === "tops" || page === "bottoms") initCollection();
  else if (page === "products") initProducts();
  else if (page === "detail") initDetail();
  else if (page === "login") initLogin();
  else if (page === "register") initRegister();
  else if (page === "account") initAccount();
  else if (page === "cart") initCart();
  else if (page === "checkout") initCheckout();
  else if (page === "orders") initOrders();
});

function initNavbar() {
  updateCartBadge();
  var acc = document.getElementById("accountLink");
  if (acc && getSession()) acc.href = "account.html";

  function setupToggle(btnId, menuId, isDropdown) {
    var btn = document.getElementById(btnId);
    var menu = document.getElementById(menuId);
    if (!btn || !menu) return;

    btn.addEventListener("click", function (e) {
      if (isDropdown) e.stopPropagation();
      var hidden = menu.classList.toggle("hidden");
      btn.setAttribute("aria-expanded", String(!hidden));
      if (!hidden) {
        var input = menu.querySelector('input[type="search"]');
        if (input) input.focus();
      }
    });

    if (isDropdown) {
      menu.addEventListener("click", function (e) { e.stopPropagation(); });
    }
  }

  setupToggle("navToggle", "mainNav", false);
  setupToggle("searchToggle", "searchMenu", true);
  setupToggle("catToggle", "catMenu", true);

  document.addEventListener("click", function () {
    var searchMenu = document.getElementById("searchMenu");
    var catMenu = document.getElementById("catMenu");
    if (searchMenu) searchMenu.classList.add("hidden");
    if (catMenu) catMenu.classList.add("hidden");
  });
}

function initHome() {
  var featured = [];
  for (var i = 0; i < products.length; i++) {
    if (products[i].featured && products[i].stock > 0) {
      featured.push(products[i]);
    }
  }
  renderProductGrid(featured.slice(0, 4), "featured-products");

  var counters = document.querySelectorAll("[data-cat-count]");
  for (var j = 0; j < counters.length; j++) {
    var kategori = counters[j].dataset.catCount;
    var jumlah = 0;
    for (var k = 0; k < products.length; k++) {
      if (products[k].category === kategori) jumlah++;
    }
    counters[j].textContent = jumlah + " produk";
  }
}

function setupSortableGrid(baseList) {
  var sortSelect = document.getElementById("filterSort");
  var countLabel = document.getElementById("resultCount");
  var paramSort = new URLSearchParams(location.search).get("sort");

  if (sortSelect && ["newest", "low", "high", "az", "za"].indexOf(paramSort) !== -1) {
    sortSelect.value = paramSort;
  }

  function updateGrid() {
    var mode = sortSelect ? sortSelect.value : "newest";
    var sorted = baseList.slice().sort(function (a, b) {
      if (mode === "low") return a.price - b.price;
      if (mode === "high") return b.price - a.price;
      if (mode === "az") return a.name.localeCompare(b.name, "id");
      if (mode === "za") return b.name.localeCompare(a.name, "id");
      return new Date(a.dateAdded) - new Date(b.dateAdded);
    });
    renderProductGrid(sorted, "product-grid");
    if (countLabel) countLabel.textContent = sorted.length + " produk";
  }

  if (sortSelect) sortSelect.addEventListener("change", updateGrid);
  updateGrid();
}

function initCollection() {
  var cat = document.body.dataset.category;
  var filtered = [];
  for (var i = 0; i < products.length; i++) {
    if (products[i].category === cat) filtered.push(products[i]);
  }
  setupSortableGrid(filtered);
}

function initProducts() {
  var params = new URLSearchParams(location.search);
  var q = (params.get("q") || "").trim().toLowerCase();
  var filtered = [];

  if (q) {
    for (var i = 0; i < products.length; i++) {
      var nama = products[i].name.toLowerCase();
      var kat = (products[i].category || "").toLowerCase();
      if (nama.indexOf(q) !== -1 || kat.indexOf(q) !== -1) {
        filtered.push(products[i]);
      }
    }
    var searchInput = document.querySelector('#searchMenu input[name="q"]');
    if (searchInput) searchInput.value = params.get("q");
  } else {
    filtered = products;
  }

  setupSortableGrid(filtered);
}

function initDetail() {
  var p = getProduct(new URLSearchParams(location.search).get("id"));
  var box = document.getElementById("productDetail");
  var related = document.getElementById("relatedSection");

  if (!p) {
    box.innerHTML =
      '<div class="text-center py-12"><h1 class="text-2xl font-semibold text-brown">Produk tidak ditemukan</h1>' +
      '<a href="products.html" class="inline-block mt-4 px-5 py-2.5 rounded-md bg-brown text-white font-medium hover:bg-accent transition-colors">Lihat Semua Produk</a></div>';
    related.classList.add("hidden");
    return;
  }

  document.title = p.name + " | Echoes of Era";
  var soldOut = p.stock <= 0;
  var gallery = (p.images && p.images.length) ? p.images : [p.image];

  var specs = [];
  if (p.chest) specs.push(["Lingkar Dada (LD)", p.chest + " cm"]);
  if (p.waist) specs.push(["Lingkar Pinggang (LP)", p.waist + " cm"]);
  if (p.length) specs.push(["Panjang", p.length + " cm"]);
  specs.push(["Kondisi", p.condition]);
  if (p.defects && p.defects.trim()) specs.push(["Defect", p.defects]);
  specs.push(["Ketersediaan", soldOut ? "Sold" : "Available"]);

  var specRows = "";
  for (var i = 0; i < specs.length; i++) {
    specRows += '<tr class="border-b border-beige"><th class="w-2/5 py-2.5 text-left font-medium text-brown-soft">' + specs[i][0] + '</th><td class="py-2.5 text-brown">' + esc(specs[i][1]) + "</td></tr>";
  }

  var thumbsHtml = "";
  if (gallery.length > 1) {
    thumbsHtml += '<div class="detail-thumbs">';
    for (var j = 0; j < gallery.length; j++) {
      thumbsHtml += '<img class="detail-thumb ' + (j === 0 ? "active" : "") + '" src="' + gallery[j] + '" alt="Foto ' + (j + 1) + '">';
    }
    thumbsHtml += "</div>";
  }

  var sliderBtns = gallery.length > 1
    ? '<button type="button" id="prevImgBtn" class="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-cream/90 hover:bg-white text-brown border border-beige shadow-md flex items-center justify-center cursor-pointer">&#10094;</button>' +
      '<button type="button" id="nextImgBtn" class="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-cream/90 hover:bg-white text-brown border border-beige shadow-md flex items-center justify-center cursor-pointer">&#10095;</button>'
    : "";

  var qtyHtml = p.stock > 1
    ? '<div class="mb-4 flex items-center gap-3"><label for="qtyInput" class="text-sm font-medium text-brown">Jumlah</label><input id="qtyInput" type="number" class="w-24 rounded border border-beige bg-white px-3 py-1.5 text-brown" min="1" max="' + p.stock + '" value="1"></div>'
    : "";

  box.innerHTML =
    '<div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">' +
      "<div>" +
        '<div class="relative">' +
          '<img id="mainDetailImg" class="w-full rounded-md border border-beige bg-beige ' + (soldOut ? "grayscale opacity-60" : "") + '" src="' + gallery[0] + '" alt="' + esc(p.name) + '">' +
          sliderBtns +
          (soldOut ? '<span class="absolute top-3 left-3 bg-brown text-white text-xs font-medium uppercase tracking-wider px-3 py-1.5 rounded">Sold Out</span>' : "") +
        "</div>" +
        thumbsHtml +
      "</div>" +
      "<div>" +
        '<h1 class="text-3xl font-semibold text-brown">' + esc(p.name) + "</h1>" +
        '<p class="text-2xl font-bold text-brown my-4">' + formatRupiah(p.price) + "</p>" +
        '<table class="w-full text-sm mb-6 border-collapse"><tbody>' + specRows + "</tbody></table>" +
        qtyHtml +
        '<div class="grid gap-2.5">' +
          '<button id="addCartBtn" class="w-full py-3 px-4 rounded-md bg-white border-[1.5px] border-brown text-brown text-lg font-medium hover:bg-brown hover:text-white transition-colors disabled:opacity-50" ' + (soldOut ? "disabled" : "") + ">" + (soldOut ? "Sold Out" : "Add to Cart") + "</button>" +
          '<button id="buyNowBtn" class="w-full py-3 px-4 rounded-md bg-brown border-[1.5px] border-brown text-white text-lg font-medium hover:bg-accent transition-colors disabled:opacity-50" ' + (soldOut ? "disabled" : "") + ">Buy It Now</button>" +
        "</div>" +
      "</div>" +
    "</div>";

  var imgIdx = 0;
  var thumbs = box.querySelectorAll(".detail-thumb");
  function setImage(idx) {
    imgIdx = (idx + gallery.length) % gallery.length;
    document.getElementById("mainDetailImg").src = gallery[imgIdx];
    for (var t = 0; t < thumbs.length; t++) {
      thumbs[t].classList.toggle("active", t === imgIdx);
    }
  }

  for (var tIdx = 0; tIdx < thumbs.length; tIdx++) {
    (function (index) {
      thumbs[index].addEventListener("click", function () { setImage(index); });
    })(tIdx);
  }

  var prevBtn = document.getElementById("prevImgBtn");
  var nextBtn = document.getElementById("nextImgBtn");
  if (prevBtn) prevBtn.addEventListener("click", function () { setImage(imgIdx - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { setImage(imgIdx + 1); });

  function getQty() {
    var input = document.getElementById("qtyInput");
    return Math.max(1, parseInt(input ? input.value : "1", 10) || 1);
  }

  document.getElementById("addCartBtn").addEventListener("click", function () {
    var res = addToCart(p.id, getQty());
    showToast(res.msg, res.ok ? "success" : "danger");
  });

  document.getElementById("buyNowBtn").addEventListener("click", function () {
    var res = addToCart(p.id, getQty());
    if (!res.ok) return showToast(res.msg, "danger");
    location.href = getSession() ? "checkout.html" : "login.html?redirect=checkout.html";
  });

  var others = [];
  for (var m = 0; m < products.length; m++) {
    if (products[m].id !== p.id && products[m].stock > 0) others.push(products[m]);
  }
  others.sort(function (a, b) {
    return (b.category === p.category) - (a.category === p.category);
  });

  if (others.length > 0) {
    renderProductGrid(others.slice(0, 4), "relatedProducts");
  } else {
    related.classList.add("hidden");
  }
}

function initLogin() {
  var alertBox = document.getElementById("loginAlert");
  if (new URLSearchParams(location.search).get("redirect") === "checkout.html") {
    alertBox.innerHTML = '<div class="bg-amber-50 border border-amber-300 text-amber-900 px-4 py-3 rounded-md mb-4 text-sm">Silakan login terlebih dahulu untuk melanjutkan checkout.</div>';
  }

  var googleBtn = document.getElementById("googleBtn");
  if (googleBtn) {
    googleBtn.addEventListener("click", function () {
      var note = document.getElementById("googleNote");
      if (note) note.classList.remove("hidden");
    });
  }

  var form = document.getElementById("loginForm");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.classList.add("was-validated");
    if (!form.checkValidity()) return;

    var email = form.email.value.trim().toLowerCase();
    var users = getUsers();
    var found = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === email) found = users[i];
    }

    if (!found) {
      alertBox.innerHTML = '<div class="bg-red-50 border border-red-300 text-red-800 px-4 py-3 rounded-md mb-4 text-sm">Akun belum terdaftar. Silakan <a href="register.html" class="underline font-medium">Register</a> terlebih dahulu.</div>';
      return;
    }

    setSession(found);
    redirectAfterLogin();
  });
}

function initRegister() {
  var form = document.getElementById("registerForm");
  var alertBox = document.getElementById("registerAlert");

  function checkMatch() {
    form.confirm.setCustomValidity(form.confirm.value === form.password.value ? "" : "Password tidak sama");
  }

  form.password.addEventListener("input", checkMatch);
  form.confirm.addEventListener("input", checkMatch);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    checkMatch();
    form.classList.add("was-validated");
    if (!form.checkValidity()) return;

    var email = form.email.value.trim().toLowerCase();
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === email) {
        alertBox.innerHTML = '<div class="bg-red-50 border border-red-300 text-red-800 px-4 py-3 rounded-md mb-4 text-sm">Email sudah terdaftar. Silakan <a href="login.html" class="underline font-medium">Login</a>.</div>';
        return;
      }
    }

    var user = { name: form.fullname.value.trim(), email: email };
    users.push(user);
    saveData(KEYS.users, users);
    setSession(user);
    redirectAfterLogin();
  });
}

function initAccount() {
  if (!requireLogin("account.html")) return;
  var s = getSession();

  document.getElementById("accAvatar").textContent = s.name.charAt(0).toUpperCase();
  document.getElementById("accName").textContent = s.name;
  document.getElementById("accEmail").textContent = s.email;
  document.getElementById("profileEmail").value = s.email;
  document.getElementById("profileName").value = s.name;

  var tabBtns = document.querySelectorAll("[data-tab-target]");
  for (var i = 0; i < tabBtns.length; i++) {
    tabBtns[i].addEventListener("click", function () {
      for (var j = 0; j < tabBtns.length; j++) {
        tabBtns[j].classList.remove("bg-brown", "text-white");
        tabBtns[j].classList.add("text-brown");
      }
      this.classList.add("bg-brown", "text-white");
      var panes = document.querySelectorAll(".tab-pane");
      for (var k = 0; k < panes.length; k++) panes[k].classList.add("hidden");
      var target = document.querySelector(this.dataset.tabTarget);
      if (target) target.classList.remove("hidden");
    });
  }

  document.getElementById("profileForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("profileName").value.trim();
    if (!name) return;

    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === s.email) users[i].name = name;
    }
    saveData(KEYS.users, users);
    setSession({ name: name, email: s.email });

    document.getElementById("accName").textContent = name;
    document.getElementById("accAvatar").textContent = name.charAt(0).toUpperCase();
    showToast("Profil berhasil diperbarui.");
  });

  document.getElementById("logoutBtn").addEventListener("click", function () {
    localStorage.removeItem(KEYS.session);
    location.href = "index.html";
  });

  var orders = getUserOrders(s.email).slice(0, 3);
  var accOrdersBox = document.getElementById("accOrders");
  if (orders.length > 0) {
    var html = "";
    for (var m = 0; m < orders.length; m++) html += orderCardHtml(orders[m], false);
    accOrdersBox.innerHTML = html;
  } else {
    accOrdersBox.innerHTML = '<p class="text-brown-soft text-sm">Belum ada pesanan.</p>';
  }
}

function initCart() {
  var itemsBox = document.getElementById("cartItems");
  var sumBox = document.getElementById("cartSummary");

  function renderCart() {
    var items = getCartDetailed();
    if (items.length === 0) {
      itemsBox.className = "lg:col-span-12";
      sumBox.className = "hidden";
      itemsBox.innerHTML =
        '<div class="text-center py-12">' +
          '<h2 class="text-2xl font-semibold text-brown mt-4 mb-2">Keranjang kamu masih kosong</h2>' +
          '<p class="text-brown-soft mb-5">Belum ada produk di keranjang.</p>' +
          '<a href="products.html" class="inline-block px-6 py-2.5 rounded-md bg-brown text-white font-medium hover:bg-accent transition-colors">Continue Shopping</a>' +
        "</div>";
      return;
    }

    itemsBox.className = "lg:col-span-8";
    sumBox.className = "lg:col-span-4";

    var total = 0;
    var selectedQty = 0;
    var availableCount = 0;
    var checkedCount = 0;
    var cardsHtml = "";

    for (var i = 0; i < items.length; i++) {
      var p = items[i].product;
      var sub = p.price * items[i].qty;
      var soldOut = p.stock <= 0;
      var checked = items[i].selected && !soldOut;

      if (!soldOut) availableCount++;
      if (checked) {
        checkedCount++;
        total += sub;
        selectedQty += items[i].qty;
      }

      cardsHtml +=
        '<div class="bg-white border border-beige rounded-md mb-4 p-4">' +
          '<div class="grid grid-cols-12 gap-4 items-center">' +
            '<div class="col-span-3 md:col-span-2 relative">' +
              '<input class="absolute top-1.5 left-1.5 z-10 w-5 h-5 accent-brown rounded cursor-pointer" type="checkbox" data-select="' + p.id + '" ' + (checked ? "checked" : "") + " " + (soldOut ? "disabled" : "") + ">" +
              '<img class="w-full aspect-[4/5] object-cover rounded" src="' + p.image + '" alt="' + esc(p.name) + '">' +
            "</div>" +
            '<div class="col-span-9 md:col-span-5">' +
              '<a class="font-bold text-brown hover:text-accent" href="product-detail.html?id=' + p.id + '">' + esc(p.name) + "</a>" +
              '<div class="text-xs text-brown-soft mt-0.5">' + esc(p.category || "") + "</div>" +
              '<div class="text-sm mt-1">' + formatRupiah(p.price) + "</div>" +
              (soldOut ? '<span class="inline-block mt-1 px-2 py-0.5 rounded bg-red-100 text-red-700 text-xs font-medium">Habis - hapus dari keranjang</span>' : "") +
            "</div>" +
            '<div class="col-span-7 md:col-span-3">' +
              '<div class="inline-flex items-center border border-beige rounded">' +
                '<button type="button" class="w-8 h-8 text-brown hover:bg-cream cursor-pointer" data-action="dec" data-id="' + p.id + '">-</button>' +
                '<span class="min-w-[30px] text-center text-sm">' + items[i].qty + "</span>" +
                '<button type="button" class="w-8 h-8 text-brown hover:bg-cream cursor-pointer" data-action="inc" data-id="' + p.id + '">+</button>' +
              "</div>" +
            "</div>" +
            '<div class="col-span-5 md:col-span-2 text-right">' +
              '<div class="font-bold text-brown">' + formatRupiah(sub) + "</div>" +
              '<button type="button" class="text-xs text-red-600 hover:text-red-800 mt-1 cursor-pointer" data-action="remove" data-id="' + p.id + '">Hapus</button>' +
            "</div>" +
          "</div>" +
        "</div>";
    }

    var allChecked = availableCount > 0 && availableCount === checkedCount;
    itemsBox.innerHTML =
      '<label class="inline-flex items-center gap-2 mb-4 cursor-pointer text-sm text-brown">' +
        '<input class="w-4 h-4 accent-brown rounded" type="checkbox" id="selectAll" ' + (allChecked ? "checked" : "") + " " + (availableCount > 0 ? "" : "disabled") + ">" +
        "<span>Pilih semua</span>" +
      "</label>" +
      cardsHtml;

    sumBox.innerHTML =
      '<div class="bg-white border border-beige rounded-md p-6 lg:sticky lg:top-[90px]">' +
        '<h2 class="text-xl font-semibold text-brown mb-4">Order Total</h2>' +
        '<div class="flex justify-between text-sm mb-2"><span>Produk dipilih</span><strong>' + selectedQty + " pcs</strong></div>" +
        '<div class="flex justify-between text-sm mb-2"><span>Total belanja</span><strong>' + formatRupiah(total) + "</strong></div>" +
        (selectedQty === 0 ? '<div class="bg-amber-50 border border-amber-300 text-amber-900 px-3 py-2 rounded text-xs mb-3">Pilih minimal satu produk untuk checkout.</div>' : "") +
        '<button id="checkoutBtn" class="w-full py-2.5 px-4 rounded-md bg-brown text-white font-medium hover:bg-accent transition-colors disabled:opacity-50" ' + (selectedQty === 0 ? "disabled" : "") + ">Proceed to Checkout</button>" +
        '<a href="products.html" class="block text-center w-full mt-2.5 py-2.5 px-4 rounded-md bg-white border-[1.5px] border-brown text-brown font-medium hover:bg-brown hover:text-white transition-colors">Continue Shopping</a>' +
      "</div>";
  }

  itemsBox.addEventListener("change", function (e) {
    var cart = getCart();
    if (e.target.id === "selectAll") {
      for (var i = 0; i < cart.length; i++) {
        var prod = getProduct(cart[i].id);
        if (prod && prod.stock > 0) cart[i].selected = e.target.checked;
      }
    } else if (e.target.dataset.select) {
      var targetId = Number(e.target.dataset.select);
      for (var j = 0; j < cart.length; j++) {
        if (cart[j].id === targetId) cart[j].selected = e.target.checked;
      }
    }
    saveCart(cart);
    renderCart();
  });

  itemsBox.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    var id = Number(btn.dataset.id);
    var cart = getCart();
    var idx = -1;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === id) idx = i;
    }
    var p = getProduct(id);
    if (idx === -1 || !p) return;

    if (btn.dataset.action === "inc") {
      if (cart[idx].qty < p.stock) cart[idx].qty++;
      else showToast("Stok hanya tersedia " + p.stock + " pcs.", "danger");
    } else if (btn.dataset.action === "dec" && cart[idx].qty > 1) {
      cart[idx].qty--;
    } else if (btn.dataset.action === "remove") {
      cart.splice(idx, 1);
    }

    saveCart(cart);
    renderCart();
  });

  sumBox.addEventListener("click", function (e) {
    if (e.target.id === "checkoutBtn") {
      location.href = getSession() ? "checkout.html" : "login.html?redirect=checkout.html";
    }
  });

  renderCart();
}

function initCheckout() {
  if (!requireLogin("checkout.html")) return;

  var allCart = getCartDetailed();
  var items = [];
  for (var i = 0; i < allCart.length; i++) {
    if (allCart[i].product.stock > 0 && allCart[i].selected) items.push(allCart[i]);
  }

  var form = document.getElementById("checkoutForm");
  if (items.length === 0) {
    form.classList.add("hidden");
    document.getElementById("checkoutEmpty").classList.remove("hidden");
    return;
  }

  var session = getSession();
  document.getElementById("recName").value = session.name;

  var provOptions = '<option value="">Pilih provinsi</option>';
  for (var p = 0; p < PROVINCES.length; p++) {
    provOptions += "<option>" + PROVINCES[p] + "</option>";
  }
  document.getElementById("province").innerHTML = provOptions;

  var subtotal = 0;
  for (var s = 0; s < items.length; s++) {
    subtotal += items[s].product.price * items[s].qty;
  }

  function getRadioValue(name) {
    var radio = form.querySelector('input[name="' + name + '"]:checked');
    return radio ? radio.value : "";
  }

  function renderSummary() {
    var shipCost = SHIPPING[getRadioValue("shipping")] || 0;
    var rows = "";
    for (var j = 0; j < items.length; j++) {
      rows += '<div class="flex justify-between text-sm mb-2"><span>' + esc(items[j].product.name) + " x" + items[j].qty + "</span><span>" + formatRupiah(items[j].product.price * items[j].qty) + "</span></div>";
    }
    document.getElementById("orderSummary").innerHTML =
      rows +
      '<hr class="border-beige my-3">' +
      '<div class="flex justify-between text-sm mb-1.5"><span>Subtotal</span><span>' + formatRupiah(subtotal) + "</span></div>" +
      '<div class="flex justify-between text-sm mb-1.5"><span>Ongkos kirim</span><span>' + (shipCost ? formatRupiah(shipCost) : "-") + "</span></div>" +
      '<div class="flex justify-between font-bold text-lg mt-3"><span>Total</span><span>' + formatRupiah(subtotal + shipCost) + "</span></div>";
  }

  var shipRadios = form.querySelectorAll('input[name="shipping"]');
  for (var r1 = 0; r1 < shipRadios.length; r1++) {
    shipRadios[r1].addEventListener("change", function () {
      renderSummary();
      document.getElementById("shipError").classList.add("hidden");
    });
  }

  var payRadios = form.querySelectorAll('input[name="payment"]');
  for (var r2 = 0; r2 < payRadios.length; r2++) {
    payRadios[r2].addEventListener("change", function () {
      var pay = getRadioValue("payment");
      document.getElementById("ewalletBox").classList.toggle("hidden", pay !== "E-Wallet");
      document.getElementById("ewalletSelect").required = (pay === "E-Wallet");
      document.getElementById("qrisBox").classList.toggle("hidden", pay !== "QRIS");
      document.getElementById("payError").classList.add("hidden");
    });
  }

  document.getElementById("ewalletSelect").addEventListener("change", function (e) {
    var w = e.target.value;
    document.getElementById("ewalletInfo").innerHTML = w
      ? "Transfer ke <strong>" + esc(w) + " " + esc(EWALLETS[w]) + "</strong> a.n. " + esc(EWALLET_OWNER) + ". Simpan bukti pembayaran."
      : "";
  });

  renderSummary();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.classList.add("was-validated");
    var ship = getRadioValue("shipping");
    var pay = getRadioValue("payment");
    document.getElementById("shipError").classList.toggle("hidden", Boolean(ship));
    document.getElementById("payError").classList.toggle("hidden", Boolean(pay));

    if (!form.checkValidity() || !ship || !pay) {
      var invalid = form.querySelector(":invalid");
      if (invalid) invalid.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    var now = new Date();
    var bulan = String(now.getMonth() + 1).padStart(2, "0");
    var tanggal = String(now.getDate()).padStart(2, "0");
    var orderId = "EOE-" + now.getFullYear() + bulan + tanggal + "-" + Math.floor(1000 + Math.random() * 9000);
    var shipCost = SHIPPING[ship];

    var orderItems = [];
    for (var k = 0; k < items.length; k++) {
      orderItems.push({
        id: items[k].product.id,
        name: items[k].product.name,
        price: items[k].product.price,
        qty: items[k].qty,
        size: items[k].product.size
      });
    }

    var order = {
      id: orderId,
      date: now.toISOString(),
      email: session.email,
      items: orderItems,
      subtotal: subtotal,
      shipping: ship,
      shippingCost: shipCost,
      total: subtotal + shipCost,
      payment: pay === "E-Wallet" ? "E-Wallet - " + document.getElementById("ewalletSelect").value : pay,
      recipient: {
        name: form.recName.value.trim(),
        phone: form.phone.value.trim(),
        address: form.address.value.trim(),
        province: form.province.value,
        city: form.city.value.trim(),
        district: form.district.value.trim(),
        postal: form.postal.value.trim()
      },
      status: STATUSES[0]
    };

    var allOrders = getAllOrders();
    allOrders.push(order);
    saveData(KEYS.orders, allOrders);

    var soldMap = loadData(KEYS.stock, {});
    var boughtIds = [];
    for (var m = 0; m < items.length; m++) {
      var prod = getProduct(items[m].product.id);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - items[m].qty);
        soldMap[prod.id] = prod.stock;
        boughtIds.push(prod.id);
      }
    }
    saveData(KEYS.stock, soldMap);

    var oldCart = getCart();
    var remainingCart = [];
    for (var c = 0; c < oldCart.length; c++) {
      if (boughtIds.indexOf(oldCart[c].id) === -1) remainingCart.push(oldCart[c]);
    }
    saveCart(remainingCart);

    location.href = "orders.html?new=" + encodeURIComponent(orderId);
  });
}

function orderCardHtml(o, withActions) {
  var idx = Math.max(0, STATUSES.indexOf(o.status));
  var itemsHtml = "";
  for (var i = 0; i < o.items.length; i++) {
    itemsHtml += "<li>" + esc(o.items[i].name) + " x" + o.items[i].qty + "</li>";
  }

  var actionsHtml = "";
  if (withActions) {
    var detailBtnClass = idx === 0
      ? "bg-brown border-[1.5px] border-brown text-white hover:bg-accent"
      : "bg-white border-[1.5px] border-brown text-brown hover:bg-brown hover:text-white";
    var nextBtnHtml = idx < STATUSES.length - 1
      ? '<button type="button" data-next="' + esc(o.id) + '" class="px-3.5 py-1.5 rounded text-xs font-medium bg-white border-[1.5px] border-accent text-accent hover:bg-accent hover:text-white cursor-pointer transition-colors">Cek Status</button>'
      : "";

    actionsHtml =
      '<div class="flex flex-wrap items-center gap-2">' +
        '<button type="button" data-detail="' + esc(o.id) + '" class="px-3.5 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors ' + detailBtnClass + '">' +
          (idx === 0 ? "Bayar Sekarang" : "View Order Details") +
        "</button>" +
        nextBtnHtml +
      "</div>";
  }

  return (
    '<div class="bg-white border border-beige rounded-md p-5 mb-4">' +
      '<div class="flex flex-wrap justify-between items-start gap-2 mb-2">' +
        '<div><strong class="text-brown">' + esc(o.id) + '</strong><div class="text-xs text-brown-soft">' + formatTanggal(o.date) + "</div></div>" +
        '<span class="px-2.5 py-1 rounded text-xs font-semibold ' + STATUS_BADGES[idx] + '">' + esc(o.status) + "</span>" +
      "</div>" +
      '<ul class="list-disc text-xs pl-5 mb-2 space-y-0.5">' + itemsHtml + "</ul>" +
      '<div class="text-xs text-brown-soft">' + esc(o.payment) + " &middot; " + esc(o.shipping) + "</div>" +
      '<div class="font-bold text-brown mt-1 mb-3">Total: ' + formatRupiah(o.total) + "</div>" +
      actionsHtml +
    "</div>"
  );
}

function initOrders() {
  if (!requireLogin("orders.html")) return;
  var session = getSession();
  var list = document.getElementById("orderList");
  var modal = document.getElementById("orderModal");

  var newId = new URLSearchParams(location.search).get("new");
  if (newId) {
    showToast("Pesanan " + newId + " berhasil dibuat.");
    history.replaceState(null, "", "orders.html");
  }

  function toggleModal(open) {
    if (!modal) return;
    modal.classList.toggle("hidden", !open);
    modal.classList.toggle("flex", open);
    modal.setAttribute("aria-hidden", String(!open));
  }

  if (modal) {
    var closeBtns = modal.querySelectorAll("[data-modal-close]");
    for (var b = 0; b < closeBtns.length; b++) {
      closeBtns[b].addEventListener("click", function () { toggleModal(false); });
    }
    modal.addEventListener("click", function (e) { if (e.target === modal) toggleModal(false); });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggleModal(false); });

  function renderOrders() {
    var orders = getUserOrders(session.email);
    if (orders.length === 0) {
      list.innerHTML = '<div class="text-center py-12"><p class="text-brown-soft mb-4">Kamu belum punya pesanan.</p><a href="products.html" class="inline-block px-6 py-2.5 rounded-md bg-brown text-white font-medium hover:bg-accent transition-colors">Mulai Belanja</a></div>';
      return;
    }
    var html = "";
    for (var i = 0; i < orders.length; i++) html += orderCardHtml(orders[i], true);
    list.innerHTML = html;
  }

  list.addEventListener("click", function (e) {
    var detailBtn = e.target.closest("[data-detail]");
    var nextBtn = e.target.closest("[data-next]");

    if (nextBtn) {
      var all = getAllOrders();
      for (var i = 0; i < all.length; i++) {
        if (all[i].id === nextBtn.dataset.next) {
          var idx = STATUSES.indexOf(all[i].status);
          if (idx >= 0 && idx < STATUSES.length - 1) {
            all[i].status = STATUSES[idx + 1];
            saveData(KEYS.orders, all);
            renderOrders();
          }
        }
      }
    }

    if (detailBtn) {
      var allOrders = getAllOrders();
      var o = null;
      for (var j = 0; j < allOrders.length; j++) {
        if (allOrders[j].id === detailBtn.dataset.detail) o = allOrders[j];
      }
      if (!o) return;

      var r = o.recipient;
      var payGuide = "";
      if (o.status === STATUSES[0]) {
        var guideBody = "";
        if (o.payment.indexOf("QRIS") === 0) {
          guideBody = '<img src="images/qriss.png" class="max-w-[200px] mx-auto border-4 border-white mb-2" alt="QRIS"><p class="text-xs mb-2">Scan dengan aplikasi bank atau e-wallet apa pun.</p>';
        } else {
          var walletName = o.payment.replace("E-Wallet - ", "");
          guideBody = '<p class="text-xs mb-2">Transfer ke <strong>' + esc(walletName) + " " + esc(EWALLETS[walletName] || "-") + "</strong> a.n. " + esc(EWALLET_OWNER) + "</p>";
        }
        payGuide =
          '<div class="bg-cream border border-dashed border-accent rounded-md p-4 text-center mb-4">' +
            '<h6 class="font-semibold text-brown mb-3">Menunggu Pembayaran</h6>' +
            guideBody +
            '<div class="font-bold">Total bayar: ' + formatRupiah(o.total) + "</div>" +
          "</div>";
      }

      var itemRows = "";
      for (var k = 0; k < o.items.length; k++) {
        var it = o.items[k];
        itemRows += "<li>" + esc(it.name) + (it.size ? " (Size " + esc(it.size) + ")" : "") + " x" + it.qty + " - " + formatRupiah(it.price * it.qty) + "</li>";
      }

      document.getElementById("orderModalTitle").textContent = "Order " + o.id;
      document.getElementById("orderModalBody").innerHTML =
        payGuide +
        '<p class="mb-1"><strong>Tanggal:</strong> ' + formatTanggal(o.date) + "</p>" +
        '<p class="mb-3"><strong>Status:</strong> ' + esc(o.status) + "</p>" +
        '<h6 class="font-semibold text-brown mt-3 mb-1">Produk</h6>' +
        '<ul class="list-disc pl-5 mb-3">' + itemRows + "</ul>" +
        '<h6 class="font-semibold text-brown mb-1">Alamat Pengiriman</h6>' +
        '<p class="mb-3">' + esc(r.name) + " (" + esc(r.phone) + ")<br>" + esc(r.address) + "<br>Kec. " + esc(r.district) + ", " + esc(r.city) + ", " + esc(r.province) + " " + esc(r.postal) + "</p>" +
        '<h6 class="font-semibold text-brown mb-1">Pembayaran &amp; Pengiriman</h6>' +
        '<p class="mb-3">' + esc(o.payment) + "<br>" + esc(o.shipping) + " (" + formatRupiah(o.shippingCost) + ")</p>" +
        '<div class="flex justify-between mb-1"><span>Subtotal</span><span>' + formatRupiah(o.subtotal) + "</span></div>" +
        '<div class="flex justify-between mb-1"><span>Ongkos kirim</span><span>' + formatRupiah(o.shippingCost) + "</span></div>" +
        '<div class="flex justify-between font-bold text-lg mt-2 pt-2 border-t border-beige"><span>Total</span><span>' + formatRupiah(o.total) + "</span></div>";
      toggleModal(true);
    }
  });
  renderOrders();
}