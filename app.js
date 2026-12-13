const SIZE_LABELS = {
  kucuk: "Küçük (26 cm)",
  buyuk: "Büyük (32 cm)",
  jumbo: "Jumbo (40 cm)",
};

const MENU_ITEMS = [
  {
    id: "antep-peynirli",
    name: "Antep Peynirli Pizza",
    category: "imza",
    tag: "Şefin İmzası",
    image: "assets/images/hero-antep-pizza.jpg",
    desc: "Özel taş fırın domates sosu, taze eriyen Antep peyniri, mozzarella ve taze fesleğen yaprakları.",
    prices: { kucuk: 210, buyuk: 290, jumbo: 380 },
  },
  {
    id: "uc-peynirli",
    name: "3 Peynirli Taş Fırın",
    category: "imza",
    tag: "En Çok Tercih Edilen",
    image: "assets/images/hero-antep-pizza.jpg",
    desc: "Mozzarella, yöresel Antep peyniri ve eski kaşar uyumuyla altın kızarmış taş fırın lezzeti.",
    prices: { kucuk: 205, buyuk: 285, jumbo: 370 },
  },
  {
    id: "feslegen-pesto",
    name: "Fesleğen Pesto & Mozzarella",
    category: "imza",
    tag: "Özel Sos",
    image: "assets/images/pizza-pesto.jpg",
    desc: "Taze fesleğen pesto sosu, suda mozzarella topları, kurutulmuş domates ve kavrulmuş çam fıstığı.",
    prices: { kucuk: 215, buyuk: 295, jumbo: 385 },
  },
  {
    id: "kurutulmus-domates",
    name: "Kurutulmuş Domatesli Özel",
    category: "imza",
    tag: "Akdeniz",
    image: "assets/images/pizza-pesto.jpg",
    desc: "Güneşte kurutulmuş domates dilimleri, zeytinyağlı kekik sosu, taze mozzarella ve roka dokunuşu.",
    prices: { kucuk: 210, buyuk: 290, jumbo: 380 },
  },
  {
    id: "bol-sucuklu",
    name: "Bol Sucuklu Klasik",
    category: "klasik",
    tag: "Taş Fırın Klasiği",
    image: "assets/images/pizza-sucuklu.jpg",
    desc: "Özel baharatlı dana sucuk dilimleri, bol mozzarella peyniri ve taş fırında çıtır kenar.",
    prices: { kucuk: 220, buyuk: 305, jumbo: 395 },
  },
  {
    id: "karisik-pizzagram",
    name: "Karışık Pizzagram",
    category: "klasik",
    tag: "Favori",
    image: "assets/images/pizza-karisik.jpg",
    desc: "Dana sucuk, taze mantar, yeşil biber, siyah zeytin, tane mısır ve erimiş mozzarella.",
    prices: { kucuk: 225, buyuk: 310, jumbo: 405 },
  },
  {
    id: "veggie",
    name: "Veggie (Biber & Mantarlı)",
    category: "klasik",
    tag: "Vejetaryen",
    image: "assets/images/pizza-karisik.jpg",
    desc: "Fırınlanmış kapya ve yeşil biber, taze kültür mantarı, siyah zeytin, mısır ve fesleğen.",
    prices: { kucuk: 195, buyuk: 270, jumbo: 355 },
  },
  {
    id: "bol-sosisli",
    name: "Bol Sosisli",
    category: "klasik",
    tag: "Gençlerin Favorisi",
    image: "assets/images/pizza-sucuklu.jpg",
    desc: "Dana sosis dilimleri, ev yapımı domates sosu, bol mozzarella ve tane mısır.",
    prices: { kucuk: 205, buyuk: 285, jumbo: 370 },
  },
  {
    id: "ikili-buyuk-menu",
    name: "2'li Büyük Ekonomik Menü",
    category: "ekonomik",
    tag: "Avantaj Paket",
    image: "assets/images/combo-jumbo.jpg",
    desc: "Seçeceğiniz 2 adet Büyük (32 cm) pizza + büyük boy çıtır patates + 1L içecek.",
    fixedPrice: 560,
    fixedLabel: "2 Büyük + Patates + 1L İçecek",
  },
  {
    id: "jumbo-aile-menusu",
    name: "Jumbo Aile Menüsü",
    category: "ekonomik",
    tag: "Aile Boyu",
    image: "assets/images/combo-jumbo.jpg",
    desc: "1 adet Jumbo (40 cm) pizza + çıtır patates + 8'li soğan halkası + 1L içecek.",
    fixedPrice: 495,
    fixedLabel: "Jumbo + Patates + Soğan Halkası + 1L",
  },
  {
    id: "citir-atistirmalik",
    name: "Çıtır Patates & Soğan Halkası",
    category: "yan",
    tag: "Sıcak Servis",
    image: "assets/images/combo-jumbo.jpg",
    desc: "Baharatlı büyük boy çıtır patates kızartması ve 6'lı soğan halkası, sarımsaklı mayonez ve ketçap ile.",
    fixedPrice: 120,
    fixedLabel: "Büyük Porsiyon · 2 Soslu",
  },
  {
    id: "icecek-uclusu",
    name: "Soğuk İçecek (Ayran / Kola / Şalgam)",
    category: "yan",
    tag: "Buz Gibi",
    image: "assets/images/combo-jumbo.jpg",
    desc: "Tercihinize göre kutu kola, yayık ayran veya Gaziantep şalgam suyu (sipariş notunda belirtebilirsiniz).",
    fixedPrice: 45,
    fixedLabel: "330 ml Kutu",
  },
];

let activeCategory = "all";
let globalSize = "buyuk";
const cardSizes = new Map();
const cart = [];

const menuGrid = document.getElementById("menuGrid");
const categoryTabs = document.getElementById("categoryTabs");
const globalSizePills = document.getElementById("globalSizePills");
const headerCartCount = document.getElementById("headerCartCount");
const mobileCartBar = document.getElementById("mobileCartBar");
const mobileCartCount = document.getElementById("mobileCartCount");
const mobileCartTotal = document.getElementById("mobileCartTotal");
const cartDialog = document.getElementById("cartDialog");
const qrDialog = document.getElementById("qrDialog");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartTotalAmount = document.getElementById("cartTotalAmount");
const checkoutForm = document.getElementById("checkoutForm");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[ch]);
}

function formatTL(amount) {
  return `${amount.toLocaleString("tr-TR")} ₺`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2200);
}

function getCardSize(itemId) {
  return cardSizes.get(itemId) || globalSize;
}

function renderMenu() {
  const filtered =
    activeCategory === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  menuGrid.innerHTML = filtered
    .map((item) => {
      const hasSizes = Boolean(item.prices);
      const selectedSize = hasSizes ? getCardSize(item.id) : null;
      const price = hasSizes ? item.prices[selectedSize] : item.fixedPrice;

      const sizeSelectorHtml = hasSizes
        ? `
          <div class="card-size-row" role="group" aria-label="${item.name} boyut seçimi">
            ${["kucuk", "buyuk", "jumbo"]
              .map(
                (sz) => `
                  <button
                    type="button"
                    class="mini-size-btn ${selectedSize === sz ? "is-active" : ""}"
                    data-card-size="${item.id}:${sz}"
                  >
                    ${sz === "kucuk" ? "Küçük" : sz === "buyuk" ? "Büyük" : "Jumbo"}
                  </button>
                `
              )
              .join("")}
          </div>
        `
        : `<div class="card-size-row"><span class="fixed-portion-pill">${item.fixedLabel}</span></div>`;

      return `
        <article class="menu-card" data-card-id="${escapeHtml(item.id)}">
          <div class="menu-card-media">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async" width="600" height="450" />
            <span class="card-tag">${escapeHtml(item.tag)}</span>
          </div>
          <div class="menu-card-body">
            <div class="menu-card-top">
              <h3 class="menu-card-title">${escapeHtml(item.name)}</h3>
              <span class="menu-card-price">${formatTL(price)}</span>
            </div>
            <p class="menu-card-desc">${escapeHtml(item.desc)}</p>
            ${sizeSelectorHtml}
            <button type="button" class="add-cart-btn" data-add-id="${escapeHtml(item.id)}">
              Sepete Ekle · ${formatTL(price)}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function addToCart(itemId) {
  const item = MENU_ITEMS.find((x) => x.id === itemId);
  if (!item) return;

  const hasSizes = Boolean(item.prices);
  const sizeKey = hasSizes ? getCardSize(item.id) : "tek";
  const unitPrice = hasSizes ? item.prices[sizeKey] : item.fixedPrice;
  const variantLabel = hasSizes ? SIZE_LABELS[sizeKey] : item.fixedLabel;

  const existing = cart.find((c) => c.id === item.id && c.sizeKey === sizeKey);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      sizeKey,
      variantLabel,
      unitPrice,
      qty: 1,
    });
  }

  updateCartUI();
  showToast(`${item.name} sepete eklendi`);
}

function updateQty(index, delta) {
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, x) => sum + x.qty, 0);
  const totalPrice = cart.reduce((sum, x) => sum + x.qty * x.unitPrice, 0);

  headerCartCount.textContent = String(totalCount);
  cartTotalAmount.textContent = formatTL(totalPrice);
  mobileCartCount.textContent = `${totalCount} ürün`;
  mobileCartTotal.textContent = formatTL(totalPrice);
  mobileCartBar.hidden = totalCount === 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        Sepetiniz henüz boş. Taş fırın menümüzden dilediğiniz pizzayı veya ekonomik menüyü ekleyebilirsiniz.
      </div>
    `;
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div>
          <p class="cart-item-title">${escapeHtml(item.name)}</p>
          <span class="cart-item-meta">${escapeHtml(item.variantLabel)} · ${formatTL(item.unitPrice)}</span>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="-1" aria-label="${escapeHtml(item.name)} adetini azalt">−</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-btn" data-qty-idx="${idx}" data-delta="1" aria-label="${escapeHtml(item.name)} adetini artır">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function generateTableQr() {
  const wrap = document.getElementById("qrCodeCanvasWrap");
  const targetUrl = `${window.location.origin}${window.location.pathname}#menu`;

  if (typeof window.qrcode === "function") {
    const qr = window.qrcode(0, "M");
    qr.addData(targetUrl);
    qr.make();
    wrap.innerHTML = qr.createSvgTag({ scalable: true, margin: 0 });
  } else {
    wrap.innerHTML = `<p style="font-size:12px;color:#635850;">${targetUrl}</p>`;
  }
}

/* Event Listeners */
categoryTabs.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-category]");
  if (!btn) return;
  activeCategory = btn.dataset.category;
  categoryTabs.querySelectorAll(".cat-pill").forEach((pill) => {
    const isSel = pill === btn;
    pill.classList.toggle("is-active", isSel);
    pill.setAttribute("aria-pressed", String(isSel));
  });
  renderMenu();
});

globalSizePills.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-size]");
  if (!btn) return;
  globalSize = btn.dataset.size;
  cardSizes.clear();
  globalSizePills.querySelectorAll(".size-pill").forEach((p) => {
    p.classList.toggle("is-active", p === btn);
  });
  renderMenu();
});

menuGrid.addEventListener("click", (e) => {
  const sizeBtn = e.target.closest("[data-card-size]");
  if (sizeBtn) {
    const [id, sz] = sizeBtn.dataset.cardSize.split(":");
    cardSizes.set(id, sz);
    const item = MENU_ITEMS.find((x) => x.id === id);
    const card = sizeBtn.closest(".menu-card");
    if (item && item.prices && card) {
      const nextPrice = item.prices[sz];
      card.querySelectorAll("[data-card-size]").forEach((btn) => {
        btn.classList.toggle("is-active", btn === sizeBtn);
      });
      const priceEl = card.querySelector(".menu-card-price");
      const addEl = card.querySelector(".add-cart-btn");
      if (priceEl) priceEl.textContent = formatTL(nextPrice);
      if (addEl) addEl.textContent = `Sepete Ekle · ${formatTL(nextPrice)}`;
    }
    return;
  }

  const addBtn = e.target.closest("[data-add-id]");
  if (addBtn) {
    addToCart(addBtn.dataset.addId);
  }
});

document.querySelectorAll("[data-jump-category]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.jumpCategory;
    categoryTabs.querySelectorAll(".cat-pill").forEach((pill) => {
      const isSel = pill.dataset.category === activeCategory;
      pill.classList.toggle("is-active", isSel);
      pill.setAttribute("aria-pressed", String(isSel));
    });
    renderMenu();
    document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
  });
});

cartItemsContainer.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-qty-idx]");
  if (!btn) return;
  updateQty(Number(btn.dataset.qtyIdx), Number(btn.dataset.delta));
});

document.getElementById("openCartBtn").addEventListener("click", () => cartDialog.showModal());
document.getElementById("mobileOpenCartBtn").addEventListener("click", () => cartDialog.showModal());

document.getElementById("openQrBtn").addEventListener("click", () => {
  generateTableQr();
  qrDialog.showModal();
});

document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.closeDialog)?.close();
  });
});

[cartDialog, qrDialog].forEach((dlg) => {
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });
});

document.getElementById("printQrBtn").addEventListener("click", () => {
  window.print();
});

document.getElementById("copyMenuLinkBtn").addEventListener("click", async () => {
  const url = `${window.location.origin}${window.location.pathname}#menu`;
  try {
    await navigator.clipboard.writeText(url);
    showToast("Menü linki kopyalandı");
  } catch {
    showToast("Link: " + url);
  }
});

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    showToast("Lütfen önce sepete ürün ekleyin");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const neighborhood = document.getElementById("neighborhood").value;
  const payment = document.getElementById("paymentMethod").value;
  const address = document.getElementById("fullAddress").value.trim();
  const note = document.getElementById("orderNote").value.trim();

  const totalPrice = cart.reduce((sum, x) => sum + x.qty * x.unitPrice, 0);
  const itemLines = cart
    .map((c) => `- ${c.qty}x ${c.name} (${c.variantLabel}) = ${formatTL(c.qty * c.unitPrice)}`)
    .join("\n");

  const lines = [
    "🍕 *PİZZAGRAM YENİ SİPARİŞ*",
    "",
    itemLines,
    "",
    `*Toplam:* ${formatTL(totalPrice)}`,
    `*Ad Soyad:* ${name}`,
    `*Mahalle:* ${neighborhood}`,
    `*Adres:* ${address}`,
    `*Ödeme:* ${payment}`,
  ];

  if (note) {
    lines.push(`*Not:* ${note}`);
  }

  const waUrl = `https://wa.me/905523000520?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
});

renderMenu();
updateCartUI();
