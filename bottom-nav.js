/* Aaradhya Mart — shared modern navigation + support shortcut */
(function () {
  "use strict";
  if (document.getElementById("amBottomNav")) return;

  const items = [
    { id: "home", label: "Home", icon: "🏠", href: "index.html", pages: ["", "index.html"] },
    { id: "fashion", label: "Fashion", icon: "👕", href: "fashion.html", pages: ["fashion.html"] },
    { id: "kirana", label: "Kirana", icon: "🛒", href: "kirana.html", pages: ["kirana.html"] },
    { id: "print", label: "Print", icon: "🖨️", href: "print.html", pages: ["print.html"] },
    { id: "cart", label: "Cart", icon: "🛍", href: "cart.html", pages: ["cart.html", "checkout.html"] }
  ];

  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const nav = document.createElement("nav");
  nav.className = "am-bottom-nav";
  nav.id = "amBottomNav";
  nav.setAttribute("aria-label", "Main navigation");

  items.forEach(function (item) {
    const a = document.createElement("a");
    a.href = item.href;
    a.dataset.nav = item.id;
    a.innerHTML =
      '<span class="am-nav-icon" aria-hidden="true">' + item.icon + '</span>' +
      '<span>' + item.label +
      (item.id === "cart" ? ' <span class="am-nav-count" id="amBottomCartCount" aria-label="Cart item count">0</span>' : '') +
      '</span>';
    if (item.pages.includes(current)) {
      a.classList.add("is-active");
      a.setAttribute("aria-current", "page");
    }
    nav.appendChild(a);
  });

  function positionIndicator() {
    const active = nav.querySelector("a.is-active");
    if (!active) {
      nav.style.setProperty("--am-indicator-opacity", "0");
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    nav.style.setProperty("--am-indicator-left", (activeRect.left - navRect.left) + "px");
    nav.style.setProperty("--am-indicator-width", activeRect.width + "px");
    nav.style.setProperty("--am-indicator-opacity", "1");
  }

  function updateCartCount() {
    const badge = document.getElementById("amBottomCartCount");
    if (!badge) return;
    try {
      const cart = JSON.parse(localStorage.getItem("aaradhyaMartCart") || "[]");
      const count = Array.isArray(cart) ? cart.reduce(function (total, product) {
        return total + (Number(product && product.qty) || 1);
      }, 0) : 0;
      badge.textContent = String(count);
      badge.style.display = count > 0 ? "inline-flex" : "none";
    } catch (e) {
      badge.textContent = "0";
      badge.style.display = "none";
    }
  }

  const support = document.createElement("div");
  support.className = "am-support-wrap";
  support.id = "amSupportWrap";
  support.innerHTML =
    '<div class="am-support-panel" id="amSupportPanel" role="group" aria-label="Customer support options">' +
      '<p class="am-support-title">Need Help? Contact Us</p>' +
      '<a class="am-support-action" href="tel:+918931911428"><span aria-hidden="true">☎</span> Call Us</a>' +
      '<a class="am-support-action whatsapp" href="https://wa.me/918931911428?text=Hello%20Aaradhya%20Mart%2C%20I%20need%20help." target="_blank" rel="noopener noreferrer"><span aria-hidden="true">●</span> WhatsApp Message</a>' +
    '</div>' +
    '<button class="am-support-toggle" type="button" aria-expanded="false" aria-controls="amSupportPanel" aria-label="Open customer support">?</button>';

  function mount() {
    if (!document.body) return;
    if (!document.getElementById("amBottomNav")) document.body.appendChild(nav);

    // Homepage already has dedicated Track, Call, WhatsApp and Ask Aaradhya
    // controls. Hide the duplicate "Need Help? Contact Us" bubble there.
    const hasHomeAssistant = !!document.getElementById("openAaradhyaAI");
    if (!hasHomeAssistant && !document.getElementById("amSupportWrap")) {
      document.body.appendChild(support);
    }

    updateCartCount();
    positionIndicator();
  }

  // If the assistant exists on a page, opening it closes the support popup.
  document.addEventListener("click", function (event) {
    if (event.target.closest("#openAaradhyaAI")) {
      support.classList.remove("is-open");
      const toggle = support.querySelector(".am-support-toggle");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open customer support");
        toggle.textContent = "?";
      }
    }
  });

  support.addEventListener("click", function (event) {
    const toggle = event.target.closest(".am-support-toggle");
    if (!toggle) return;
    const open = support.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close customer support" : "Open customer support");
    toggle.textContent = open ? "×" : "?";
  });
  document.addEventListener("click", function (event) {
    if (!support.contains(event.target)) {
      support.classList.remove("is-open");
      const toggle = support.querySelector(".am-support-toggle");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open customer support");
        toggle.textContent = "?";
      }
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
  window.addEventListener("resize", positionIndicator);
  window.addEventListener("pageshow", function () { updateCartCount(); positionIndicator(); });
  window.addEventListener("storage", updateCartCount);
  window.addEventListener("focus", updateCartCount);
  window.addEventListener("aaradhya:cart-updated", updateCartCount);
})();
