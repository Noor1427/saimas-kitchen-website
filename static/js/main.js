/* ════════════════════════════════════════════════════════════
   Saima's Kitchen — interactions, order builder & rendering
   ════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  const C = window.KITCHEN || {};
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, m =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  // State management
  let currentTab = "";
  const orderState = {}; // Structure: { itemId: { itemObj, qty } }

  // WhatsApp numbers & messages
  const primaryWa = (C.business?.whatsapp1 || "923336654224").replace(/\D/g, "");
  const waBase = "https://wa.me/" + primaryWa;

  const waLink = (text) => waBase + "?text=" + encodeURIComponent(text);

  const yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  /* ════════ INITIALIZATION ════════ */
  initTabs();
  renderMenu();
  renderFaqs();
  bindCartEvents();
  initFormHandlers();

  /* ════════ TAB MANAGEMENT ════════ */
  function initTabs() {
    const tabsContainer = $("#menuTabs");
    if (!tabsContainer || !C.categories) return;

    // Set first category as active by default
    currentTab = C.categories[0].id;

    // Render tab buttons
    tabsContainer.innerHTML = C.categories.map((cat, i) => `
      <button class="menu-tab-btn ${i === 0 ? "active" : ""}" data-tab="${esc(cat.id)}">
        ${esc(cat.title)}
      </button>
    `).join("");

    // Click handler
    tabsContainer.addEventListener("click", e => {
      const btn = e.target.closest(".menu-tab-btn");
      if (!btn) return;
      const tabId = btn.dataset.tab;
      
      $$(".menu-tab-btn", tabsContainer).forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      $$(".menu-category-panel").forEach(p => p.classList.remove("active"));
      const targetPanel = $(`#panel-${tabId}`);
      if (targetPanel) targetPanel.classList.add("active");

      currentTab = tabId;
    });
  }

  /* ════════ MENU RENDERING ════════ */
  function renderMenu() {
    const panelsContainer = $("#menuPanels");
    if (!panelsContainer || !C.categories) return;

    panelsContainer.innerHTML = C.categories.map((cat, i) => {
      const isRotiParatha = cat.id === "frozen-paratha";
      
      // Render standard items
      const itemsHtml = cat.items.map(item => `
        <article class="food-card" id="card-${esc(item.id)}">
          <div>
            <div class="food-card-top">
              <h4>${esc(item.name)}</h4>
              <span class="food-badge">${esc(item.size)}</span>
            </div>
            <p class="food-desc">Hand-crafted fresh food prepared with extreme hygiene and love.</p>
          </div>
          <div class="food-bottom">
            <div class="food-price-wrap">
              <span class="food-price">${esc(item.price)}<span>/-</span></span>
            </div>
            <div class="order-actions" data-id="${esc(item.id)}" data-type="item">
              <button class="btn btn-primary btn-sm btn-add-cart"><i class="fa-solid fa-cart-plus"></i> Add</button>
            </div>
          </div>
        </article>
      `).join("");

      // Render deals if present
      let dealsHtml = "";
      if (isRotiParatha && cat.deals) {
        dealsHtml = `
          <div class="deals-container">
            <h3 class="deals-title"><i class="fa-solid fa-gifts"></i> Saima's Kitchen Special Combo Deals</h3>
            <div class="deals-grid">
              ${cat.deals.map(deal => `
                <article class="deal-card" id="card-${esc(deal.id)}">
                  <div>
                    <span class="deal-tag">Value Deal</span>
                    <h4>${esc(deal.name)}</h4>
                    <p class="deal-desc">${esc(deal.description)}</p>
                  </div>
                  <div class="food-bottom">
                    <div class="food-price-wrap">
                      <span class="food-price">${esc(deal.price)}<span>/-</span></span>
                    </div>
                    <div class="order-actions" data-id="${esc(deal.id)}" data-type="deal">
                      <button class="btn btn-accent btn-sm btn-add-cart"><i class="fa-solid fa-cart-plus"></i> Add Deal</button>
                    </div>
                  </div>
                </article>
              `).join("")}
            </div>
          </div>
        `;
      }

      return `
        <div class="menu-category-panel ${i === 0 ? "active" : ""}" id="panel-${esc(cat.id)}">
          <div class="category-banner">
            <img src="${esc(cat.image)}" alt="${esc(cat.title)}" class="cat-banner-img">
            <div class="cat-banner-info">
              <h3>${esc(cat.title)}</h3>
              <p>${esc(cat.description)}</p>
              <span class="tag" style="margin-bottom:0">${esc(C.business?.deliveryNotice)}</span>
            </div>
          </div>
          <div class="food-grid">
            ${itemsHtml}
          </div>
          ${dealsHtml}
        </div>
      `;
    }).join("");
  }

  /* ════════ FAQS RENDERING ════════ */
  function renderFaqs() {
    const wrap = $("#faqList");
    if (!wrap || !C.faqs) return;
    wrap.innerHTML = C.faqs.map((f, i) => `
      <div class="faq-item">
        <button class="faq-q" aria-expanded="false" aria-controls="faq-a-${i}">
          <span>${esc(f.q)}</span><i class="fa-solid fa-chevron-down"></i>
        </button>
        <div class="faq-a" id="faq-a-${i}"><p>${esc(f.a)}</p></div>
      </div>
    `).join("");

    wrap.addEventListener("click", e => {
      const q = e.target.closest(".faq-q");
      if (!q) return;
      const item = q.parentElement;
      const a = item.querySelector(".faq-a");
      const open = item.classList.toggle("open");
      q.setAttribute("aria-expanded", String(open));
      a.style.maxHeight = open ? a.scrollHeight + "px" : "0";
    });
  }

  /* ════════ ORDER BUILDER / CART STATE ════════ */
  function bindCartEvents() {
    const panels = $("#menuPanels");
    if (!panels) return;

    // Delegate click events on Add/Increment/Decrement buttons
    panels.addEventListener("click", e => {
      const btnAdd = e.target.closest(".btn-add-cart");
      const btnPlus = e.target.closest(".btn-qty-plus");
      const btnMinus = e.target.closest(".btn-qty-minus");
      
      if (btnAdd) {
        const wrap = btnAdd.closest(".order-actions");
        const itemId = wrap.dataset.id;
        const itemType = wrap.dataset.type;
        addToCart(itemId, itemType);
      } else if (btnPlus) {
        const wrap = btnPlus.closest(".order-actions");
        const itemId = wrap.dataset.id;
        changeQty(itemId, 1);
      } else if (btnMinus) {
        const wrap = btnMinus.closest(".order-actions");
        const itemId = wrap.dataset.id;
        changeQty(itemId, -1);
      }
    });

    // Reset button in order tray
    $("#btnResetOrder")?.addEventListener("click", clearCart);

    // Review button
    $("#btnReviewOrder")?.addEventListener("click", openReviewModal);

    // Modal close button
    $("#btnModalClose")?.addEventListener("click", closeReviewModal);
    $("#orderModalOverlay")?.addEventListener("click", e => {
      if (e.target === $("#orderModalOverlay")) closeReviewModal();
    });
  }

  function findItemById(id, type) {
    if (!C.categories) return null;
    for (const cat of C.categories) {
      if (type === "deal" && cat.deals) {
        const deal = cat.deals.find(d => d.id === id);
        if (deal) return { ...deal, size: "Combo Deal" };
      } else {
        const item = cat.items.find(i => i.id === id);
        if (item) return item;
      }
    }
    return null;
  }

  function addToCart(id, type) {
    const item = findItemById(id, type);
    if (!item) return;

    orderState[id] = {
      itemObj: item,
      qty: 1
    };
    updateCartUI();
  }

  function changeQty(id, delta) {
    if (!orderState[id]) return;
    
    orderState[id].qty += delta;
    if (orderState[id].qty <= 0) {
      delete orderState[id];
    }
    updateCartUI();
  }

  function clearCart() {
    // Empty the state
    for (const key in orderState) {
      delete orderState[key];
    }
    updateCartUI();
  }

  function updateCartUI() {
    let totalItems = 0;
    let totalPrice = 0;

    // Update quantity selectors on food cards
    $$(".order-actions").forEach(wrap => {
      const id = wrap.dataset.id;
      const type = wrap.dataset.type;
      const stateItem = orderState[id];

      if (stateItem && stateItem.qty > 0) {
        // Show quantity selector
        wrap.innerHTML = `
          <div class="qty-select">
            <button class="qty-btn btn-qty-minus" aria-label="Decrease quantity">−</button>
            <span class="qty-val">${stateItem.qty}</span>
            <button class="qty-btn btn-qty-plus" aria-label="Increase quantity">+</button>
          </div>
        `;
      } else {
        // Show default Add button
        const label = type === "deal" ? "Add Deal" : "Add";
        const btnClass = type === "deal" ? "btn-accent" : "btn-primary";
        wrap.innerHTML = `
          <button class="btn ${btnClass} btn-sm btn-add-cart"><i class="fa-solid fa-cart-plus"></i> ${label}</button>
        `;
      }
    });

    // Calculate totals
    for (const key in orderState) {
      totalItems += orderState[key].qty;
      totalPrice += orderState[key].itemObj.price * orderState[key].qty;
    }

    // Toggle Order Tray visibility
    const tray = $("#orderTray");
    if (tray) {
      if (totalItems > 0) {
        tray.classList.add("show");
        $("#trayCount").textContent = `${totalItems} item${totalItems > 1 ? "s" : ""} selected`;
        $("#trayTotal").innerHTML = `PKR ${totalPrice.toLocaleString()}<span>/-</span>`;
      } else {
        tray.classList.remove("show");
      }
    }
  }

  /* ════════ ORDER REVIEW MODAL ════════ */
  function openReviewModal() {
    const overlay = $("#orderModalOverlay");
    const listContainer = $("#modalItemsList");
    const totalLabel = $("#modalGrandTotal");
    
    if (!overlay || !listContainer || !totalLabel) return;

    let totalPrice = 0;
    let itemsHtml = "";

    for (const id in orderState) {
      const item = orderState[id].itemObj;
      const qty = orderState[id].qty;
      const subtotal = item.price * qty;
      totalPrice += subtotal;

      itemsHtml += `
        <div class="review-item">
          <div>
            <span class="review-item-name">${esc(item.name)}</span>
            <span style="font-size: 12px; color: var(--muted); margin-left: 6px;">(${esc(item.size)})</span>
            <span style="font-size: 13px; color: var(--text); display: block;">PKR ${item.price} x ${qty}</span>
          </div>
          <span class="review-item-price">PKR ${subtotal.toLocaleString()}/-</span>
        </div>
      `;
    }

    if (itemsHtml === "") {
      listContainer.innerHTML = `<p class="center muted">Your cart is empty.</p>`;
      totalLabel.textContent = "PKR 0/-";
    } else {
      listContainer.innerHTML = itemsHtml;
      totalLabel.textContent = `PKR ${totalPrice.toLocaleString()}/-`;
    }

    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function closeReviewModal() {
    const overlay = $("#orderModalOverlay");
    if (overlay) overlay.classList.remove("show");
    document.body.style.overflow = "";
  }

  /* ════════ FORM HANDLERS ════════ */
  function initFormHandlers() {
    const contactForm = $("#contactForm");
    const orderForm = $("#orderForm");

    // Auto-fill delivery date with minimum 2 days in advance
    const dateInput = $("#o-date");
    if (dateInput) {
      const minDate = new Date();
      minDate.setDate(minDate.getDate() + 2); // 2 days prior
      const yyyy = minDate.getFullYear();
      let mm = minDate.getMonth() + 1;
      let dd = minDate.getDate();
      if (mm < 10) mm = '0' + mm;
      if (dd < 10) dd = '0' + dd;
      dateInput.min = `${yyyy}-${mm}-${dd}`;
      dateInput.value = `${yyyy}-${mm}-${dd}`;
    }

    // Validation markers
    $$("input, textarea").forEach(inp => {
      inp.addEventListener("input", () => {
        inp.closest(".field")?.classList.remove("invalid");
      });
    });

    // Inquiry Form
    contactForm?.addEventListener("submit", e => {
      e.preventDefault();
      const statusEl = $("#contactStatus");
      
      // Honeypot check
      if (contactForm.website.value) {
        showStatus(statusEl, "Message sent successfully!", true);
        contactForm.reset();
        return;
      }

      if (!validateForm(contactForm, ["#c-name", "#c-contact", "#c-msg", '[name="consent"]'])) {
        showStatus(statusEl, "Please complete the highlighted fields.", false);
        return;
      }

      const name = contactForm.name.value.trim();
      const contact = contactForm.contact.value.trim();
      const msg = contactForm.message.value.trim();

      const messageText = `New Inquiry — Saima's Kitchen\n` +
                          `Name: ${name}\n` +
                          `Phone/Contact: ${contact}\n` +
                          `Inquiry Details: ${msg}`;

      window.open(waLink(messageText), "_blank", "noopener");
      showStatus(statusEl, "Your inquiry is ready in WhatsApp — press send, and Saima's Kitchen will respond shortly.", true);
      contactForm.reset();
    });

    // Order Form (Modal)
    orderForm?.addEventListener("submit", e => {
      e.preventDefault();

      if (!validateForm(orderForm, ["#o-name", "#o-address", "#o-date"])) {
        alert("Please complete the required details: Name, Address and Date.");
        return;
      }

      const name = orderForm.name.value.trim();
      const address = orderForm.address.value.trim();
      const date = orderForm.deliveryDate.value;
      const note = orderForm.note.value.trim();

      // Compile items list
      let orderText = `🛒 *New Food Order — Saima's Kitchen*\n\n`;
      orderText += `*Customer Info:*\n`;
      orderText += `• Name: ${name}\n`;
      orderText += `• Address: ${address}\n`;
      orderText += `• Delivery Date: ${date}\n`;
      if (note) orderText += `• Custom Requests: ${note}\n`;
      orderText += `\n*Order Items:*\n`;

      let totalPrice = 0;
      let count = 1;
      for (const id in orderState) {
        const item = orderState[id].itemObj;
        const qty = orderState[id].qty;
        const subtotal = item.price * qty;
        totalPrice += subtotal;

        orderText += `${count}. ${item.name} (${item.size}) — ${item.price} x ${qty} = PKR ${subtotal}\n`;
        count++;
      }

      orderText += `\n*Grand Total: PKR ${totalPrice.toLocaleString()}/-*\n\n`;
      orderText += `_Please confirm my order. Thank you!_`;

      window.open(waLink(orderText), "_blank", "noopener");
      
      // Clean up order state and UI
      clearCart();
      closeReviewModal();
      orderForm.reset();
      
      alert("Order compilation success! Your order details have been forwarded to WhatsApp. Please press send to place your order.");
    });

    // Check Delivery Availability button
    $("#btnCheckDelivery")?.addEventListener("click", () => {
      const msgText = `Hello Saima's Kitchen! I am based in Faisalabad and would like to check if delivery is available for my address: `;
      window.open(waLink(msgText), "_blank", "noopener");
    });
  }

  function validateForm(form, selectors) {
    let ok = true;
    let first = null;

    selectors.forEach(sel => {
      const inp = $(sel, form);
      if (!inp) return;
      
      let invalid = false;
      if (inp.type === "checkbox") {
        invalid = !inp.checked;
      } else {
        invalid = !inp.value.trim();
      }

      const field = inp.closest(".field") || inp.parentElement;
      if (invalid) {
        field.classList.add("invalid");
        if (!first) first = inp;
        ok = false;
      } else {
        field.classList.remove("invalid");
      }
    });

    if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
    return ok;
  }

  function showStatus(el, msg, success) {
    if (!el) return;
    el.textContent = msg;
    el.className = "form-status show " + (success ? "ok" : "bad");
  }

  /* ════════ MOBILE MENU ════════ */
  const navbar = $("#navbar");
  const navLinks = $("#navLinks");
  const burger = $("#hamburger");

  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    burger.classList.toggle("active", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  burger?.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  $$("#navLinks a").forEach(a => a.addEventListener("click", () => setMenu(false)));

  // Esc key closes mobile menu
  window.addEventListener("keydown", e => {
    if (e.key === "Escape") setMenu(false);
  });

  // Scroll visibility
  let lastY = scrollY;
  let navTick = false;
  window.addEventListener("scroll", () => {
    if (navTick) return;
    navTick = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      navbar.classList.toggle("scrolled", y > 16);

      const menuOpen = navLinks.classList.contains("open");
      if (!menuOpen && y > 400 && y > lastY + 6) {
        navbar.classList.add("nav-hidden");
      } else if (y < lastY - 6 || y < 400) {
        navbar.classList.remove("nav-hidden");
      }
      lastY = y;
      navTick = false;
    });
  }, { passive: true });

  /* ════════ FLOATING WHATSAPP LINK BINDING ════════ */
  $$(".wa-link").forEach(a => {
    a.href = waLink("Hello Saima's Kitchen! I would like to make an inquiry.");
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ════════ SCROLL ANIMATION ════════ */
  const reveals = $$(".section-head, .food-card, .pstep, .panel, .about-content, .about-img-frame");
  reveals.forEach(el => el.classList.add("reveal"));

  let revealTick = false;
  function checkReveal() {
    if (revealTick) return;
    revealTick = true;
    requestAnimationFrame(() => {
      const h = window.innerHeight;
      reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < h - 40) {
          el.classList.add("visible");
        }
      });
      revealTick = false;
    });
  }
  window.addEventListener("scroll", checkReveal, { passive: true });
  checkReveal(); // Trigger once on load
})();
