/* ========================================
   Relax Products - Interactive Website Script
   Filters static product cards by category
   ======================================== */

"use strict";

var activeCategory = "all";

// ---------- Helpers ----------
function $el(id) { return document.getElementById(id); }

function showToast(message) {
  try {
    var toast = $el("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(function() { toast.classList.remove("show"); }, 3000);
  } catch (e) { /* ignore */ }
}

// ---------- Category Filter ----------
function initTabs() {
  try {
    var tabs = document.querySelectorAll(".tab");
    var cards = document.querySelectorAll(".product-card");
    var productCount = $el("product-count");

    tabs.forEach(function(tab) {
      tab.addEventListener("click", function() {
        // Update active tab
        tabs.forEach(function(t) { t.classList.remove("active"); });
        tab.classList.add("active");
        activeCategory = tab.getAttribute("data-category");

        // Filter cards
        var visible = 0;
        cards.forEach(function(card) {
          var cat = card.getAttribute("data-category");
          if (activeCategory === "all" || cat === activeCategory) {
            card.classList.remove("hidden");
            visible++;
          } else {
            card.classList.add("hidden");
          }
        });

        if (productCount) {
          productCount.textContent = 'Showing ' + visible + ' product' + (visible !== 1 ? 's' : '');
        }
        showToast('Filtered by ' + tab.textContent.trim());
      });
    });
  } catch (e) { console.error("Tabs error:", e); }
}

// ---------- Count-up (runs on load) ----------
function initCountUp() {
  try {
    var els = document.querySelectorAll(".count-up");
    els.forEach(function(el) {
      var target = parseFloat(el.getAttribute("data-target")) || 0;
      var suffix = el.getAttribute("data-suffix") || "";
      var current = 0;
      var increment = target / 50;
      var timer = setInterval(function() {
        current += increment;
        if (current >= target) {
          el.textContent = target + suffix;
          clearInterval(timer);
        } else {
          el.textContent = current.toFixed(1) + suffix;
        }
      }, 20);
    });
  } catch (e) { console.error("Count-up error:", e); }
}

// ---------- Modal ----------
function initModal() {
  try {
    var modal = $el("product-modal");
    var modalClose = $el("modal-close");
    var modalImg = $el("modal-img");
    var modalTitle = $el("modal-title");
    var modalCategory = $el("modal-category");
    var modalPrice = $el("modal-price");
    var modalDesc = $el("modal-desc");
    var modalSpecs = $el("modal-specs");
    var modalWa = $el("modal-wa");

    // Product specs data (matching static HTML cards)
    var productSpecs = {
      1:  { Material: "Acrylic & Aluminum", Shape: "Rectangular", Size: "8x4 Inch", Mount: "Wall Mounted", Brand: "Relax" },
      2:  { Material: "Acrylic", Color: "Black", Mount: "Wall Mounted", Brand: "Relax" },
      3:  { Material: "Acrylic", Size: "10 inch", Shape: "Rectangular", Brand: "Relax" },
      4:  { Material: "Wood", Application: "Bathroom", Brand: "Relax" },
      5:  { Material: "Acrylic", Tiers: "3", Mount: "Wall Mounted", Brand: "Relax" },
      6:  { Material: "Stainless Steel", Mount: "Wall Mounted", Brand: "Relax" },
      7:  { Material: "Stainless Steel", Brand: "Relax" },
      8:  { Material: "Stainless Steel & Glass", Brand: "Relax" },
      9:  { Material: "Stainless Steel", Mount: "Wall Fixed", Brand: "Relax" },
      10: { Material: "Stainless Steel", Type: "Double Side", Brand: "Relax" },
      11: { Material: "Premium Acrylic", MOQ: "200 Packs", Brand: "Relax" },
      12: { Material: "Acrylic & Stainless Steel", Size: "4x11 Inch", Mount: "Wall Mount", Brand: "Relax" },
      13: { Material: "Acrylic & Glass", Mount: "Wall Mounted", Brand: "Relax" },
      14: { Material: "Acrylic", Application: "Bathroom", Brand: "Relax" },
      15: { Material: "Stainless Steel", Application: "Bathroom", Brand: "Relax" },
      16: { Mount: "Wall Fixed", Application: "Bathroom", Brand: "Relax" },
      17: { Material: "Acrylic", Size: "10 Inch", Type: "Corner Shelf", Brand: "Relax" },
      18: { Material: "Acrylic", Tiers: "3", Type: "Corner Shelf", Brand: "Relax" },
      19: { Material: "Acrylic", Shape: "Triangle", Color: "Black", Brand: "Relax" },
      20: { Material: "Acrylic", Type: "Corner Shelf", Brand: "Relax" },
      21: { Material: "Wood", Type: "Corner Shelf", Brand: "Relax" },
      22: { Material: "Stainless Steel", Mount: "Wall Mount", Brand: "Relax" },
      23: { Material: "Acrylic", Mount: "Wall Fixed", Brand: "Relax" },
      24: { Material: "Acrylic & SS", Hooks: "5", Shape: "Round", Size: "12 inch", Product Code: "R-714", Brand: "Relax" },
      25: { Material: "Stainless Steel", Size: "12 inch", Mount: "Wall Mounted", Brand: "Relax" },
      26: { Material: "Stainless Steel", Application: "Bathroom", Brand: "Relax" },
      27: { Application: "Bathroom", Brand: "Relax" },
      28: { Material: "ABS", Application: "Bathroom", Brand: "Relax" },
      29: { Material: "Aluminium & Acrylic", Size: "16 inch", Finish: "Polished", Mount: "Wall Mounted", Brand: "Relax" },
      30: { Material: "Stainless Steel", Shape: "Round", Brand: "Relax" },
      31: { Material: "Stainless Steel", Shape: "Round", Brand: "Relax" },
      32: { Type: "Retractable", Lines: "5", Brand: "Relax" },
      33: { Type: "Retractable", Lines: "2 in 1", Brand: "Relax" },
      34: { Type: "Retractable", Lines: "Single", Brand: "Relax" },
      35: { Type: "Retractable", Lines: "4", Brand: "Relax" },
      36: { Material: "Stainless Steel", Size: "6x7 inch", MOQ: "200 Piece", Mount: "Wall Mounted", Brand: "Relax" },
    };

    var productPrices = {
      1:  "₹ 3,196 /Piece",
      2:  "₹ 2,632 /Piece",
      3:  "₹ 1,616 /Piece",
      4:  "₹ 6,044 /Piece",
      5:  "₹ 9,424 /Piece",
      6:  "₹ 3,736 /Piece",
      7:  "₹ 3,684 /Piece",
      8:  "₹ 3,684 /Piece",
      9:  "₹ 1,708 /Piece",
      10: "₹ 3,492 /Piece",
      11: "₹ 50 /Pack",
      12: "Price on Request",
      13: "₹ 1,872 /Piece",
      14: "₹ 1,648 /Piece",
      15: "Price on Request",
      16: "₹ 2,676 /Piece",
      17: "₹ 2,196 /Piece",
      18: "₹ 10,092 /Piece",
      19: "₹ 2,796 /Piece",
      20: "₹ 4,100 /Piece",
      21: "₹ 5,684 /Piece",
      22: "₹ 1,544 /Piece",
      23: "₹ 1,644 /Piece",
      24: "₹ 780 /Piece",
      25: "₹ 2,396 /Piece",
      26: "₹ 2,836 /Piece",
      27: "₹ 1,596 /Piece",
      28: "₹ 3,812 /Piece",
      29: "₹ 1,696 /Piece",
      30: "Price on Request",
      31: "₹ 1,844 /Piece",
      32: "Price on Request",
      33: "Price on Request",
      34: "Price on Request",
      35: "Price on Request",
      36: "₹ 3,016 /Piece",
    };

    function openProduct(id) {
      try {
        // Find the card containing the clicked button
        var btn = document.querySelector('.view-detail[data-id="' + id + '"]');
        if (!btn) return;
        var card = btn.closest('.product-card');
        if (!card) return;

        var titleEl = card.querySelector('.product-title');
        var name = titleEl ? titleEl.textContent : 'Product';

        var imgEl = card.querySelector('img');
        if (modalImg && imgEl) { modalImg.src = imgEl.src; modalImg.alt = name; }
        if (modalTitle) modalTitle.textContent = name;
        if (modalCategory) {
          var catEl = card.querySelector('.product-category');
          modalCategory.textContent = catEl ? catEl.textContent : '';
        }
        if (modalPrice) modalPrice.innerHTML = productPrices[id] || '';
        if (modalDesc) {
          var descMap = {
            1: "Rectangular acrylic wall mount shelf ideal for bathrooms. Premium finish, easy installation.",
            2: "Sleek black acrylic wall mounted shelf for modern bathrooms.",
            3: "Compact 10 inch rectangle acrylic wall shelf.",
            4: "Premium wooden bathroom shelf for storage and display.",
            5: "3-tier acrylic wall shelf for extra storage space.",
            6: "Stainless steel wall mounted soap dish for bathrooms.",
            7: "Stainless steel soap bar dish, durable and rust resistant.",
            8: "Stainless steel and glass soap dish combo.",
            9: "Wall fixed stainless steel soap dish.",
            10: "Double side stainless steel soap dish.",
            11: "Premium grade acrylic single soap dish with moisture-free design. MOQ: 200 packs.",
            12: "Stainless steel acrylic soap dish, 4x11 inch, square shape, wall mount.",
            13: "Wall fixed toothbrush holder for bathrooms.",
            14: "Bathroom acrylic toothbrush holder.",
            15: "Stainless steel bathroom toothbrush holder.",
            16: "Wall fixed tooth brush holder for bathroom.",
            17: "10 inch acrylic corner shelves for bathroom corners.",
            18: "3 tier acrylic corner shelf for maximum corner storage.",
            19: "Black triangle shaped acrylic corner shelf.",
            20: "Acrylic corner shelf for bathrooms.",
            21: "Wooden corner shelf for bathroom and home.",
            22: "Stainless steel wall mount hook hanger.",
            23: "Wall fixed acrylic hanger for cloth hanging.",
            24: "Relax acrylic key stand for cloth hanger, round shape, 5 hooks, 12 inch size.",
            25: "12 inch stainless steel wall towel holder.",
            26: "Stainless steel bathroom towel holder.",
            27: "Bathroom towel holder.",
            28: "ABS bathroom towel bar.",
            29: "Black white aluminium acrylic bathroom towel holder, 16 inch, polished finish.",
            30: "Round stainless steel towel ring.",
            31: "Round stainless steel towel ring for bathrooms.",
            32: "Five line retractable cloth line for laundry drying.",
            33: "2 in 1 line retractable cloth line.",
            34: "Single line retractable cloth line.",
            35: "Four line retractable cloth line with hook.",
            36: "Silver SS bathroom toilet paper holder, 6x7 inch, plain pattern.",
          };
          modalDesc.textContent = descMap[id] || '';
        }

        if (modalSpecs) {
          var specs = productSpecs[id] || {};
          var specsHtml = Object.entries(specs).map(function(entry) {
            var k = entry[0], v = entry[1];
            return '<div style="display:flex;justify-content:space-between;padding:0.5rem 0;border-bottom:1px solid var(--border);"><span style="color:var(--gray);font-size:0.9rem;">' + k + '</span><span style="font-weight:500;font-size:0.9rem;">' + v + '</span></div>';
          }).join("");
          modalSpecs.innerHTML = specsHtml;
        }

        if (modalWa) {
          var waText = 'Hi Relax Products, I am interested in ' + encodeURIComponent(name) + ' - ' + encodeURIComponent(productPrices[id] || '');
          modalWa.href = 'https://wa.me/918043854192?text=' + waText;
        }

        if (modal) { modal.style.display = "flex"; }
        if (document.body) { document.body.style.overflow = "hidden"; }
        showToast('Opening details for ' + name);
      } catch (e) { console.error("Open product error:", e); }
    }

    function closeModal() {
      try {
        if (modal) { modal.style.display = "none"; }
        if (document.body) { document.body.style.overflow = ""; }
      } catch (e) { /* ignore */ }
    }

    // Click on any "View Detail" or "Details" button inside product grid
    var grid = $el("product-grid");
    if (grid) {
      grid.addEventListener("click", function(e) {
        try {
          var btn = e.target.closest(".view-detail");
          if (!btn) return;
          var id = parseInt(btn.getAttribute("data-id"));
          openProduct(id);
        } catch (e) { console.error("Grid click error:", e); }
      });
    }

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", function(e) {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape") closeModal();
    });
  } catch (e) { console.error("Modal error:", e); }
}

// ---------- Contact Form ----------
function initContactForm() {
  try {
    var form = $el("enquiry-form");
    var success = $el("form-success");
    if (!form) return;
    form.addEventListener("submit", function(e) {
      try {
        e.preventDefault();
        var btn = form.querySelector('button[type="submit"]');
        var originalText = btn.textContent;
        btn.textContent = "Sending...";
        btn.disabled = true;

        var formData = new FormData(form);
        var waText = 'New Enquiry from Relax Products Website%nName: ' + formData.get("name") + '%nPhone: ' + formData.get("phone") + '%nEmail: ' + formData.get("email") + '%nProduct: ' + formData.get("product") + '%nMessage: ' + formData.get("message");
        var waLink = 'https://wa.me/918043854192?text=' + encodeURIComponent(waText);

        setTimeout(function() {
          window.open(waLink, "_blank");
          form.reset();
          if (form.style) form.style.display = "none";
          if (success) { success.style.display = "block"; }
          btn.textContent = originalText;
          btn.disabled = false;
          showToast('Enquiry sent successfully via WhatsApp!');
        }, 800);
      } catch (e) { console.error("Form error:", e); }
    });
  } catch (e) { console.error("Contact form error:", e); }
}

// ---------- Mobile Nav ----------
function initMobileNav() {
  try {
    var navToggle = $el("nav-toggle");
    var navLinks = document.querySelector(".nav-links");
    if (!navToggle || !navLinks) return;
    navToggle.addEventListener("click", function() {
      var isActive = navLinks.classList.toggle("active");
      navToggle.setAttribute("aria-expanded", isActive);
    });
    document.querySelectorAll(".nav-links a").forEach(function(a) {
      a.addEventListener("click", function() { navLinks.classList.remove("active"); });
    });
  } catch (e) { console.error("Mobile nav error:", e); }
}

// ---------- Header Scroll ----------
function initHeaderScroll() {
  try {
    window.addEventListener("scroll", function() {
      var header = $el("header");
      if (window.scrollY > 50) { header.classList.add("scrolled"); }
      else { header.classList.remove("scrolled"); }
    });
  } catch (e) { /* ignore */ }
}

// ---------- Initialize Everything ----------
try {
  initCountUp();
  initTabs();
  initModal();
  initContactForm();
  initMobileNav();
  initHeaderScroll();
} catch (e) {
  console.error("Init error:", e);
}
