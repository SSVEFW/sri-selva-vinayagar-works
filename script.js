// =========================================
// 1. Fabrication Services Catalog
// =========================================
const services = [
  {
    id: 7,
    name: "Pedestrian Walkway Safety Railings",
    category: "civic",
    categoryLabel: "Govt Contract Works",
    material: "Heavy MS Pipe & Guardrail",
    image: "images/pedestrian-sidewalk.jpg",
    description:
      "Roadside footpath safety barriers and pedestrian guardrails undertaken on government contract for public road safety in Chennai."
  },
  {
    id: 1,
    name: "MS Main Grill Gate",
    category: "gates",
    categoryLabel: "Gates & Grills",
    material: "Mild Steel (MS)",
    image: "images/grill-gate.jpg",
    description:
      "Heavy-duty swing or sliding main gates built with strong frames, designer bars, and primer finish."
  },
  {
    id: 3,
    name: "Roofing Shed & Truss Work",
    category: "roofing",
    categoryLabel: "Roofing & Sheds",
    material: "MS Truss & GI Sheet",
    image: "images/roofing-shed.jpg",
    description:
      "Durable terrace sheds, parking shelters, and godown roofing structures engineered for weather resistance."
  },
  {
    id: 8,
    name: "Riverbank, Canal & Bridge Guardrails",
    category: "civic",
    categoryLabel: "Govt Contract Works",
    material: "Anti-Rust Coated MS / GI",
    image: "images/riverbank-guardrail.jpg",
    description:
      "Heavy-duty protective steel railings executed under government contract along rivers, canals, culverts, and bridges in Chennai."
  },
  {
    id: 2,
    name: "Window & Balcony Safety Grills",
    category: "gates",
    categoryLabel: "Gates & Grills",
    material: "MS Square / Round Bar",
    image: "images/window-grills.jpg",
    description:
      "Custom-fitted safety grills for windows, ventilators, and balconies with clean welding."
  },
  {
    id: 4,
    name: "Staircase & Hand Railings",
    category: "railings",
    categoryLabel: "Railings & Stairs",
    material: "SS 304 / Mild Steel",
    image: "images/staircase-railing.jpg",
    description:
      "Smooth-finished stainless steel and mild steel spiral stairs, straight staircases, and handrails."
  },
  {
    id: 5,
    name: "Rolling Shutters & Collapsible Gates",
    category: "gates",
    categoryLabel: "Gates & Grills",
    material: "Heavy Gauge GI / MS",
    image: "images/rolling-shutter.jpg",
    description:
      "Secure shop shutters and collapsible channel gates with smooth operation and locking."
  },
  {
    id: 9,
    name: "Civic & Government Contract Works",
    category: "civic",
    categoryLabel: "Govt Contract Works",
    material: "Structural MS / GI",
    image: "images/civic-steel-works.jpg",
    description:
      "Public bus shelter frames, park fencing, stormwater drain gratings, and road safety steel structures undertaken on contract in Chennai."
  },
  {
    id: 10,
    name: "MS Collapsible Channel Gate",
    category: "gates",
    categoryLabel: "Gates & Grills",
    material: "Heavy MS Channel & Patti",
    image: "images/collapsible-gate.jpg",
    description:
      "Smooth-sliding folding collapsible channel gates with heavy-duty rollers and central lock for shops, homes, and lifts."
  },
  {
    id: 11,
    name: "Inside-Frame Window Safety Grill",
    category: "gates",
    categoryLabel: "Gates & Grills",
    material: "MS Solid Square Bar",
    image: "images/window-inside-grill.jpg",
    description:
      "Precision-fitted safety window grills mounted neatly inside window frames with custom diamond and straight-bar designs."
  },
  {
    id: 6,
    name: "Industrial Steel & Custom Welding",
    category: "industrial",
    categoryLabel: "Industrial & Welding",
    material: "Structural MS / Arc & MIG",
    image: "images/industrial-welding.jpg",
    description:
      "Machine frames, mezzanine racks, compound gates, and custom engineering fabrication on order."
  }
];

const machines = [
  {
    id: 101,
    name: "Hydraulic Metal Sheet Folding Machine",
    categoryLabel: "Sheet Bending & Folding",
    material: "CNC / Hydraulic Press Brake",
    image: "images/machine-folding.jpg",
    description:
      "High-precision hydraulic sheet bending for MS channels, shutter boxes, door frames, angles, and custom metal profiles."
  },
  {
    id: 102,
    name: "25mm Sheet Metal Cutting Machine",
    categoryLabel: "Heavy Plate Shearing",
    material: "Up to 25mm Thick Sheet/Plate",
    image: "images/machine-cutting.jpg",
    description:
      "Heavy-duty hydraulic guillotine shearing machine delivering clean, accurate cuts on MS plates and sheets up to 25mm thickness."
  },
  {
    id: 103,
    name: "Mini Ironworker Combined Shearing & Punching Machine",
    categoryLabel: "Multi-Station Ironworker",
    material: "Punching • Shearing • Notching",
    image: "images/machine-ironworker.jpg",
    description:
      "Model-8B mechanical ironworker for fast hole punching, angle/flat bar shearing, and notching on structural fabrication jobs."
  },
  {
    id: 104,
    name: "3-Roller Pipe Folding & Bending Machine",
    categoryLabel: "Tube & Pipe Rolling",
    material: "MS & SS Round / Square Pipes",
    image: "images/machine-pipe-bending.jpg",
    description:
      "Heavy-duty 3-roller pipe bending and arc-folding machine for smooth curves on stainless steel handrails, gate arches, and shed trusses."
  }
];

let quoteList = [];

// =========================================
// 2. DOM Elements
// =========================================
const servicesGrid = document.getElementById("servicesGrid");
const machineryGrid = document.getElementById("machineryGrid");
const carouselViewport = document.getElementById("carouselViewport");
const carouselCounter = document.getElementById("carouselCounter");
const carouselDots = document.getElementById("carouselDots");
const prevSlideBtn = document.getElementById("prevSlideBtn");
const nextSlideBtn = document.getElementById("nextSlideBtn");
const carouselAutoBtn = document.getElementById("carouselAutoBtn");
const filterButtons = document.querySelectorAll(".filter-btn");
const quoteBadge = document.getElementById("quoteBadge");
const quoteItemsContainer = document.getElementById("quoteItems");
const quoteCountSummary = document.getElementById("quoteCountSummary");
const quoteDrawer = document.getElementById("quoteDrawer");
const quoteOverlay = document.getElementById("quoteOverlay");
const openQuoteBtn = document.getElementById("openQuoteBtn");
const closeQuoteBtn = document.getElementById("closeQuoteBtn");
const sendToFormBtn = document.getElementById("sendToFormBtn");
const quoteMessage = document.getElementById("quoteMessage");
const contactForm = document.getElementById("contactForm");
const customerNameInput = document.getElementById("customerName");
const customerPhoneInput = document.getElementById("customerPhone");
const customerWorkInput = document.getElementById("customerWork");
const mailtoSendBtn = document.getElementById("mailtoSendBtn");
const gmailSendBtn = document.getElementById("gmailSendBtn");
const whatsappSendBtn = document.getElementById("whatsappSendBtn");
const copyInquiryBtn = document.getElementById("copyInquiryBtn");
const sendHint = document.getElementById("sendHint");
const formStatus = document.getElementById("formStatus");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const toast = document.getElementById("toast");

// =========================================
// 3. 3D Animated Metal Structure & Welding Background
// =========================================
(function init3DMetalBackground() {
  const canvas = document.getElementById("weldingCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  let width = 0;
  let height = 0;
  let mouseX = 0;
  let mouseY = 0;
  let camX = 0;
  let camY = 0;

  const FOV = 540;
  const TUNNEL_DEPTH = 1500;
  const FRAME_COUNT = 7;
  const FRAME_SPACING = TUNNEL_DEPTH / FRAME_COUNT;
  let scrollZ = 0;

  const sparks3D = [];
  const arcFlashes = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function project(x, y, z) {
    const safeZ = Math.max(z, 35);
    const scale = FOV / safeZ;
    return {
      x: width * 0.5 + (x - camX) * scale,
      y: height * 0.5 + (y - camY) * scale,
      scale
    };
  }

  function draw3DLine(p1, p2, color, baseWidth) {
    if (p1.z <= 35 && p2.z <= 35) return;
    const a = project(p1.x, p1.y, p1.z);
    const b = project(p2.x, p2.y, p2.z);
    const avgScale = (a.scale + b.scale) * 0.5;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(0.7, baseWidth * avgScale);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  function spawn3DWeldBurst() {
    const side = Math.random() > 0.5 ? 1 : -1;
    const bx = side * (220 + Math.random() * 140);
    const by = -90 + Math.random() * 180;
    const bz = 260 + Math.random() * 680;

    arcFlashes.push({ x: bx, y: by, z: bz, life: 1 });

    const count = 18 + Math.floor(Math.random() * 14);
    for (let i = 0; i < count; i++) {
      sparks3D.push({
        x: bx,
        y: by,
        z: bz,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.7) * 7,
        vz: (Math.random() - 0.5) * 6,
        life: 1,
        decay: 0.014 + Math.random() * 0.02
      });
    }
  }

  let tick = 0;
  function animate() {
    ctx.clearRect(0, 0, width, height);

    camX += (mouseX * 90 - camX) * 0.05;
    camY += (mouseY * 55 - camY) * 0.05;
    scrollZ = (scrollZ + 2.2) % FRAME_SPACING;

    const halfW = 360;
    const floorY = 185;
    const eaveY = -125;
    const ridgeY = -230;

    let prevNodes = null;
    for (let i = FRAME_COUNT; i >= 0; i--) {
      const z = i * FRAME_SPACING + (FRAME_SPACING - scrollZ) + 40;
      const depthFade = Math.max(0.08, Math.min(0.42, 1 - z / (TUNNEL_DEPTH + 120)));
      const steelColor = `rgba(148, 163, 184, ${depthFade})`;
      const arcBeamColor = `rgba(56, 189, 248, ${depthFade * 0.85})`;

      const nodes = {
        bl: { x: -halfW, y: floorY, z },
        br: { x: halfW, y: floorY, z },
        el: { x: -halfW, y: eaveY, z },
        er: { x: halfW, y: eaveY, z },
        top: { x: 0, y: ridgeY, z },
        tieMid: { x: 0, y: eaveY, z }
      };

      draw3DLine(nodes.bl, nodes.el, steelColor, 3);
      draw3DLine(nodes.br, nodes.er, steelColor, 3);
      draw3DLine(nodes.el, nodes.top, arcBeamColor, 2.6);
      draw3DLine(nodes.er, nodes.top, arcBeamColor, 2.6);
      draw3DLine(nodes.el, nodes.er, steelColor, 2);
      draw3DLine(nodes.tieMid, nodes.top, steelColor, 1.8);
      draw3DLine(nodes.bl, nodes.br, `rgba(148, 163, 184, ${depthFade * 0.45})`, 1.4);

      if (prevNodes) {
        draw3DLine(nodes.el, prevNodes.el, steelColor, 2.2);
        draw3DLine(nodes.er, prevNodes.er, steelColor, 2.2);
        draw3DLine(nodes.top, prevNodes.top, arcBeamColor, 2.5);
        draw3DLine(nodes.bl, prevNodes.bl, steelColor, 1.8);
        draw3DLine(nodes.br, prevNodes.br, steelColor, 1.8);
      }
      prevNodes = nodes;
    }

    tick += 1;
    if (tick % 85 === 0) {
      spawn3DWeldBurst();
    }

    for (let i = arcFlashes.length - 1; i >= 0; i--) {
      const f = arcFlashes[i];
      const p = project(f.x, f.y, f.z);
      const radius = Math.max(25, 160 * p.scale);
      const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, radius);
      grad.addColorStop(0, `rgba(224, 242, 254, ${f.life * 0.75})`);
      grad.addColorStop(0.3, `rgba(56, 189, 248, ${f.life * 0.45})`);
      grad.addColorStop(0.65, `rgba(249, 115, 22, ${f.life * 0.25})`);
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();

      f.life *= 0.88;
      if (f.life < 0.02) arcFlashes.splice(i, 1);
    }

    for (let i = sparks3D.length - 1; i >= 0; i--) {
      const s = sparks3D[i];
      const prev = project(s.x, s.y, s.z);
      s.x += s.vx;
      s.y += s.vy;
      s.z += s.vz;
      s.vy += 0.18;
      s.life -= s.decay;

      if (s.life <= 0 || s.z < 40) {
        sparks3D.splice(i, 1);
        continue;
      }

      const curr = project(s.x, s.y, s.z);
      ctx.strokeStyle =
        s.life > 0.55
          ? `rgba(251, 191, 36, ${s.life})`
          : `rgba(249, 115, 22, ${s.life})`;
      ctx.lineWidth = Math.max(1, 3.2 * curr.scale);
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(curr.x, curr.y);
      ctx.stroke();
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener("pointermove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  resize();
  window.addEventListener("resize", resize);
  spawn3DWeldBurst();
  animate();
})();

// =========================================
// 4. Render Fabrication Carousel & Controls
// =========================================
let visibleServices = [...services];
let activeSlideIndex = 0;
let autoSlideEnabled = true;
let autoSlideTimer = null;

function getCardsPerView() {
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 960) return 2;
  return 3;
}

function getCardStepWidth() {
  const firstCard = servicesGrid.querySelector(".product-card");
  if (!firstCard) return 0;
  const styles = window.getComputedStyle(servicesGrid);
  const gap = parseFloat(styles.columnGap || styles.gap || "22");
  return firstCard.getBoundingClientRect().width + gap;
}

function updateCarouselIndicators() {
  const total = visibleServices.length;
  const perView = Math.min(getCardsPerView(), total);
  const maxIndex = Math.max(0, total - perView);
  activeSlideIndex = Math.min(activeSlideIndex, maxIndex);

  const startNum = total === 0 ? 0 : activeSlideIndex + 1;
  const endNum = Math.min(total, activeSlideIndex + perView);
  carouselCounter.textContent = `Showing ${startNum}–${endNum} of ${total}`;

  carouselDots.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === activeSlideIndex);
  });
}

function renderDots() {
  const total = visibleServices.length;
  const perView = Math.min(getCardsPerView(), total);
  const stopCount = Math.max(1, total - perView + 1);

  carouselDots.innerHTML = Array.from({ length: stopCount })
    .map(
      (_, idx) =>
        `<button type="button" class="carousel-dot ${idx === activeSlideIndex ? "active" : ""}" aria-label="Go to slide ${idx + 1}" data-index="${idx}"></button>`
    )
    .join("");

  carouselDots.querySelectorAll(".carousel-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      goToSlide(Number(dot.dataset.index));
    });
  });
}

function goToSlide(index) {
  const total = visibleServices.length;
  const perView = Math.min(getCardsPerView(), total);
  const maxIndex = Math.max(0, total - perView);

  if (index > maxIndex) {
    activeSlideIndex = 0;
  } else if (index < 0) {
    activeSlideIndex = maxIndex;
  } else {
    activeSlideIndex = index;
  }

  const step = getCardStepWidth();
  servicesGrid.scrollTo({ left: activeSlideIndex * step, behavior: "smooth" });
  updateCarouselIndicators();
}

function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  if (!autoSlideEnabled) return;
  autoSlideTimer = setInterval(() => {
    goToSlide(activeSlideIndex + 1);
  }, 4200);
}

function renderServices(selectedCategory = "all") {
  visibleServices =
    selectedCategory === "all"
      ? [...services]
      : services.filter((item) => item.category === selectedCategory);

  servicesGrid.innerHTML = visibleServices
    .map(
      (service) => `
      <article class="product-card">
        <div>
          <div class="product-visual" onclick="openLightbox(${service.id})" role="button" tabindex="0" aria-label="View larger photo of ${service.name}">
            <img src="${service.image}" alt="${service.name}" class="product-photo" loading="lazy" />
          </div>
          <span class="product-category">${service.categoryLabel}</span>
          <h3>${service.name}</h3>
          <p>${service.description}</p>
        </div>
        <div class="product-bottom">
          <span class="product-material">${service.material}</span>
          <button class="add-btn" onclick="addToQuote(${service.id})">Add to Quote</button>
        </div>
      </article>
    `
    )
    .join("");

  activeSlideIndex = 0;
  servicesGrid.scrollTo({ left: 0, behavior: "auto" });
  renderDots();
  updateCarouselIndicators();
  resetAutoSlide();
}

prevSlideBtn.addEventListener("click", () => {
  goToSlide(activeSlideIndex - 1);
  resetAutoSlide();
});

nextSlideBtn.addEventListener("click", () => {
  goToSlide(activeSlideIndex + 1);
  resetAutoSlide();
});

carouselAutoBtn.addEventListener("click", () => {
  autoSlideEnabled = !autoSlideEnabled;
  carouselAutoBtn.textContent = autoSlideEnabled ? "Auto-Slide: On" : "Auto-Slide: Off";
  carouselAutoBtn.setAttribute("aria-pressed", String(autoSlideEnabled));
  resetAutoSlide();
});

if (carouselViewport) {
  carouselViewport.addEventListener("mouseenter", () => clearInterval(autoSlideTimer));
  carouselViewport.addEventListener("mouseleave", resetAutoSlide);
}

let scrollSyncTimer;
servicesGrid.addEventListener("scroll", () => {
  clearTimeout(scrollSyncTimer);
  scrollSyncTimer = setTimeout(() => {
    const step = getCardStepWidth();
    if (step > 0) {
      activeSlideIndex = Math.round(servicesGrid.scrollLeft / step);
      updateCarouselIndicators();
    }
  }, 80);
});

window.addEventListener("resize", () => {
  renderDots();
  updateCarouselIndicators();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    renderServices(button.dataset.category);
  });
});

// =========================================
// 6. Quote List Drawer Logic
// =========================================
function findCatalogItem(itemId) {
  return [...services, ...machines].find((item) => item.id === itemId);
}

function addToQuote(serviceId) {
  const service = findCatalogItem(serviceId);
  if (!service) return;

  const existing = quoteList.find((item) => item.id === serviceId);
  if (existing) {
    existing.quantity += 1;
  } else {
    quoteList.push({ ...service, quantity: 1 });
  }

  quoteMessage.textContent = "";
  updateQuoteUI();
  showToast(`${service.name} added to quote list`);
}

function changeQuantity(serviceId, delta) {
  const item = quoteList.find((entry) => entry.id === serviceId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    quoteList = quoteList.filter((entry) => entry.id !== serviceId);
  }

  updateQuoteUI();
}

function updateQuoteUI() {
  const totalCount = quoteList.reduce((sum, item) => sum + item.quantity, 0);
  quoteBadge.textContent = totalCount;
  quoteCountSummary.textContent = `${totalCount} ${totalCount === 1 ? "item" : "items"}`;

  if (quoteList.length === 0) {
    quoteItemsContainer.innerHTML =
      '<p class="empty-cart">Your quote list is empty. Select any fabrication work to request an estimate.</p>';
  } else {
    quoteItemsContainer.innerHTML = quoteList
      .map(
        (item) => `
        <div class="cart-item">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <span>${item.material}</span>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" aria-label="Decrease quantity" onclick="changeQuantity(${item.id}, -1)">-</button>
            <span>${item.quantity}</span>
            <button class="qty-btn" aria-label="Increase quantity" onclick="changeQuantity(${item.id}, 1)">+</button>
          </div>
        </div>
      `
      )
      .join("");
  }
}

function openQuoteDrawer() {
  quoteDrawer.classList.add("open");
  quoteOverlay.classList.add("open");
}

function closeQuoteDrawer() {
  quoteDrawer.classList.remove("open");
  quoteOverlay.classList.remove("open");
}

openQuoteBtn.addEventListener("click", openQuoteDrawer);
closeQuoteBtn.addEventListener("click", closeQuoteDrawer);
quoteOverlay.addEventListener("click", closeQuoteDrawer);

sendToFormBtn.addEventListener("click", () => {
  if (quoteList.length === 0) {
    quoteMessage.textContent = "Please add at least one work type first.";
    return;
  }

  const summaryText = quoteList
    .map((item) => `- ${item.name} (${item.material}) x ${item.quantity}`)
    .join("\n");

  customerWorkInput.value = `Please share a quote for:\n${summaryText}\n\nApproximate size / location: `;
  syncSendLinks();

  closeQuoteDrawer();
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  customerWorkInput.focus();
  showToast("Quote list added to inquiry form");
});

// =========================================
// 7. Reliable Multi-Channel Inquiry Sending
// =========================================
function buildInquiryMessage() {
  const name = customerNameInput.value.trim() || "Customer";
  const phone = customerPhoneInput.value.trim() || "Not provided";
  const work = customerWorkInput.value.trim() || "Fabrication quote request";

  return (
    `Hello Sri Selva Vinayagar Engineering & Fabrication Works,\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n\n` +
    `Work Requirements:\n${work}`
  );
}

function syncSendLinks() {
  const message = buildInquiryMessage();
  const subject = encodeURIComponent("Fabrication Quote Request - Sri Selva Vinayagar Works");
  const encodedBody = encodeURIComponent(message);

  mailtoSendBtn.href = `mailto:ssvefw.office@zohomail.in?subject=${subject}&body=${encodedBody}`;
  gmailSendBtn.href = `https://mail.google.com/mail/?view=cm&fs=1&to=ssvefw.office@zohomail.in&su=${subject}&body=${encodedBody}`;
  whatsappSendBtn.href = `https://wa.me/919941538240?text=${encodedBody}`;
}

[customerNameInput, customerPhoneInput, customerWorkInput].forEach((input) => {
  input.addEventListener("input", syncSendLinks);
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  syncSendLinks();

  const name = customerNameInput.value.trim();
  sendHint.textContent = `Ready for ${name}! Click "Send via Gmail", "Send on WhatsApp", or "Email App" below to send immediately:`;
  formStatus.textContent =
    "Inquiry prepared! Note: Static HTML files don't send emails silently without a server—use Gmail, WhatsApp, or Email App below.";

  // Also attempt opening the default mail app when submitted
  window.location.href = mailtoSendBtn.href;
});

copyInquiryBtn.addEventListener("click", async () => {
  const message = buildInquiryMessage();
  try {
    await navigator.clipboard.writeText(message);
    showToast("Inquiry message copied!");
  } catch {
    showToast("Copy failed—select and copy from the box above.");
  }
});

// =========================================
// 8. Full-Screen Photo Lightbox
// =========================================
const photoLightbox = document.getElementById("photoLightbox");
const closeLightboxBtn = document.getElementById("closeLightboxBtn");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDesc = document.getElementById("lightboxDesc");
const lightboxAddQuoteBtn = document.getElementById("lightboxAddQuoteBtn");
const lightboxWhatsappBtn = document.getElementById("lightboxWhatsappBtn");
let activeLightboxServiceId = null;

function openLightbox(serviceId) {
  const service = findCatalogItem(serviceId);
  if (!service || !photoLightbox) return;
  activeLightboxServiceId = serviceId;

  lightboxImg.src = service.image;
  lightboxImg.alt = service.name;
  lightboxCategory.textContent = `${service.categoryLabel} • ${service.material}`;
  lightboxTitle.textContent = service.name;
  lightboxDesc.textContent = service.description;

  const waText = encodeURIComponent(`Hello Sri Selva Vinayagar Works, I am interested in: ${service.name} (${service.material}).`);
  lightboxWhatsappBtn.href = `https://wa.me/919941538240?text=${waText}`;

  photoLightbox.classList.add("open");
  photoLightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  if (!photoLightbox) return;
  photoLightbox.classList.remove("open");
  photoLightbox.setAttribute("aria-hidden", "true");
}

if (closeLightboxBtn) {
  closeLightboxBtn.addEventListener("click", closeLightbox);
}
if (photoLightbox) {
  photoLightbox.addEventListener("click", (e) => {
    if (e.target === photoLightbox) closeLightbox();
  });
}
if (lightboxAddQuoteBtn) {
  lightboxAddQuoteBtn.addEventListener("click", () => {
    if (activeLightboxServiceId !== null) {
      addToQuote(activeLightboxServiceId);
      closeLightbox();
    }
  });
}

// =========================================
// 9. Quick Size & Area Estimator
// =========================================
const estWorkType = document.getElementById("estWorkType");
const estWidth = document.getElementById("estWidth");
const estHeight = document.getElementById("estHeight");
const estQty = document.getElementById("estQty");
const estTotalSqft = document.getElementById("estTotalSqft");
const estRunningFt = document.getElementById("estRunningFt");
const applyEstimateBtn = document.getElementById("applyEstimateBtn");

function updateEstimate() {
  if (!estWidth || !estHeight || !estQty) return;
  const w = Math.max(0, parseFloat(estWidth.value) || 0);
  const h = Math.max(0, parseFloat(estHeight.value) || 0);
  const q = Math.max(1, parseInt(estQty.value, 10) || 1);

  const area = w * h * q;
  const perimeter = 2 * (w + h) * q;

  estTotalSqft.textContent = `${area.toFixed(1)} Sq. Ft`;
  estRunningFt.textContent = `${perimeter.toFixed(1)} Ft`;
}

[estWidth, estHeight, estQty].forEach((input) => {
  if (input) input.addEventListener("input", updateEstimate);
});

if (applyEstimateBtn) {
  applyEstimateBtn.addEventListener("click", () => {
    const work = estWorkType.value;
    const w = parseFloat(estWidth.value) || 0;
    const h = parseFloat(estHeight.value) || 0;
    const q = parseInt(estQty.value, 10) || 1;
    const area = (w * h * q).toFixed(1);

    customerWorkInput.value =
      `Size Estimate Request:\n` +
      `- Work Type: ${work}\n` +
      `- Dimensions: ${w} ft x ${h} ft (Qty: ${q})\n` +
      `- Total Area: ${area} Sq. Ft\n\nLocation / Site details: `;

    syncSendLinks();
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    customerWorkInput.focus();
    showToast("Dimensions added to inquiry form");
  });
}

// =========================================
// 10. Customer Feedback & Reach Out
// =========================================
const FEEDBACK_STORAGE_KEY = "ssv_customer_feedback_v1";
const feedbackForm = document.getElementById("feedbackForm");
const feedbackList = document.getElementById("feedbackList");
const feedbackSummary = document.getElementById("feedbackSummary");
const starButtons = document.querySelectorAll("#starPicker .star-btn");
const fbNameInput = document.getElementById("fbName");
const fbPlaceInput = document.getElementById("fbPlace");
const fbMessageInput = document.getElementById("fbMessage");
const fbWhatsappBtn = document.getElementById("fbWhatsappBtn");
const fbEmailBtn = document.getElementById("fbEmailBtn");
const fbStatus = document.getElementById("fbStatus");
let selectedRating = 5;

function loadFeedbackEntries() {
  try {
    const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveFeedbackEntries(entries) {
  try {
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota/privacy mode errors
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderFeedbackList() {
  if (!feedbackList || !feedbackSummary) return;
  const entries = loadFeedbackEntries();

  if (entries.length === 0) {
    feedbackSummary.innerHTML =
      "<strong>Customer Reviews</strong><span>No reviews posted yet — be the first to share your feedback!</span>";
    feedbackList.innerHTML = `
      <div class="feedback-item">
        <div class="feedback-item-top">
          <strong>Your Review Appears Here</strong>
          <span class="feedback-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
        </div>
        <div class="feedback-meta">Ponneri &amp; Chennai Fabrication Works</div>
        <p>Share how your grill gate, roofing shed, or safety railing project went, or reach out using the form on the right.</p>
      </div>
    `;
    return;
  }

  const avg = (
    entries.reduce((sum, item) => sum + Number(item.rating || 5), 0) / entries.length
  ).toFixed(1);
  feedbackSummary.innerHTML = `
    <strong>Average Rating: ${avg} / 5</strong>
    <span>Based on ${entries.length} ${entries.length === 1 ? "review" : "reviews"}</span>
  `;

  feedbackList.innerHTML = entries
    .map((entry) => {
      const stars = "&#9733;".repeat(entry.rating) + "&#9734;".repeat(5 - entry.rating);
      return `
        <article class="feedback-item">
          <div class="feedback-item-top">
            <strong>${escapeHtml(entry.name)}</strong>
            <span class="feedback-stars" aria-label="${entry.rating} out of 5 stars">${stars}</span>
          </div>
          <div class="feedback-meta">${escapeHtml(entry.place)} &bull; ${escapeHtml(entry.date)}</div>
          <p>${escapeHtml(entry.message)}</p>
        </article>
      `;
    })
    .join("");
}

function syncFeedbackLinks() {
  if (!fbNameInput || !fbWhatsappBtn || !fbEmailBtn) return;
  const name = fbNameInput.value.trim() || "Customer";
  const place = fbPlaceInput.value.trim() || "Fabrication Work";
  const msg = fbMessageInput.value.trim() || "Sharing feedback / reaching out.";
  const body =
    `Customer Feedback / Reach Out\n` +
    `Name: ${name}\n` +
    `Location / Work: ${place}\n` +
    `Rating: ${selectedRating}/5 Stars\n\n` +
    `Message:\n${msg}`;

  fbWhatsappBtn.href = `https://wa.me/919941538240?text=${encodeURIComponent(body)}`;
  fbEmailBtn.href = `mailto:ssvefw.office@zohomail.in?subject=${encodeURIComponent("Customer Feedback - " + name)}&body=${encodeURIComponent(body)}`;
}

starButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedRating = Number(btn.dataset.rating);
    starButtons.forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.rating) <= selectedRating);
    });
    syncFeedbackLinks();
  });
});

[fbNameInput, fbPlaceInput, fbMessageInput].forEach((el) => {
  if (el) el.addEventListener("input", syncFeedbackLinks);
});

if (feedbackForm) {
  feedbackForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = fbNameInput.value.trim();
    const place = fbPlaceInput.value.trim();
    const message = fbMessageInput.value.trim();
    if (!name || !place || !message) return;

    const entries = loadFeedbackEntries();
    entries.unshift({
      name,
      place,
      rating: selectedRating,
      message,
      date: new Date().toLocaleDateString("en-IN")
    });
    saveFeedbackEntries(entries.slice(0, 12));
    renderFeedbackList();
    syncFeedbackLinks();

    fbStatus.textContent =
      `Thank you, ${name}! Your feedback is posted here. Click "Send via WhatsApp" or "Send via Email" above to reach us directly too.`;
    showToast("Feedback posted!");
  });
}

// =========================================
// 11. Tamil / English Language Toggle
// =========================================
const langToggleBtn = document.getElementById("langToggleBtn");
let currentLang = "en";

const translations = {
  en: {
    navHome: "Home",
    navServices: "Services",
    navMachinery: "Machinery",
    navEstimator: "Estimator",
    navFeedback: "Feedback",
    navAbout: "About",
    navContact: "Contact",
    heroTitle: "Precision Metal Fabrication & Structural Steel Works",
    heroBtnExplore: "Explore Fabrication Works",
    heroBtnCall: "Call 99415 38240",
    modesTag: "Flexible Service Options",
    modesTitle: "How We Work With You",
    mode1Title: "Visit Customer Place & On-Site Service",
    mode1Desc: "Our fabrication team visits your home, shop, factory, or road site for accurate measurements, on-site welding repairs, and custom servicing.",
    mode2Title: "Manufacture & Product Handover",
    mode2Desc: "We custom-manufacture gates, grills, channels, and structural parts in our Ponneri workshop and hand over the finished product ready for pickup or delivery.",
    mode3Title: "Supply, Place & Complete Installation",
    mode3Desc: "End-to-end execution where we fabricate, deliver, and securely place and fit your gates, safety grills, sheds, or Chennai road & river guardrails.",
    servicesTag: "Our Fabrication Works",
    servicesTitle: "Services & Custom Metal Products",
    machTag: "In-House Heavy Equipment",
    machTitle: "Advanced Fabrication Machinery",
    machLead: "High-precision hydraulic folding, 25mm heavy plate cutting, and multi-station ironworker punching & shearing performed in our Ponneri workshop.",
    estTag: "Measurement Helper",
    estTitle: "Quick Size & Area Estimator",
    estAreaLabel: "Estimated Area",
    estPerimeterLabel: "Running Length",
    estTypeLabel: "Fabrication Work Type",
    estWidthLabel: "Width / Length (ft)",
    estHeightLabel: "Height / Span (ft)",
    estQtyLabel: "Units / Qty",
    estSendBtn: "Send Dimensions to Inquiry Form",
    contactTag: "Get In Touch",
    contactTitle: "Visit Our Workshop or Request a Free Quote",
    fbTag: "Customer Feedback",
    fbTitle: "Share Your Experience & Reach Out",
    fbFormTitle: "Leave Feedback / Reach Out",
    fbRatingLabel: "Your Rating",
    fbNameLabel: "Your Name",
    fbPlaceLabel: "Location / Work Type",
    fbMsgLabel: "Your Feedback or Reach-Out Message",
    fbSubmitBtn: "Post Feedback & Prepare Reach Out"
  },
  ta: {
    navHome: "முகப்பு",
    navServices: "சேவைகள்",
    navMachinery: "இயந்திரங்கள்",
    navEstimator: "அளவீடு",
    navFeedback: "கருத்துகள்",
    navAbout: "எங்களைப் பற்றி",
    navContact: "தொடர்பு",
    heroTitle: "துல்லியமான மெட்டல் ஃபேப்ரிகேஷன் & ஸ்டீல் ஒர்க்ஸ்",
    heroBtnExplore: "வேலைகளைப் பார்க்க",
    heroBtnCall: "அழைக்க: 99415 38240",
    modesTag: "நெகிழ்வான சேவை முறைகள்",
    modesTitle: "நாங்கள் பணியாற்றும் விதம்",
    mode1Title: "நேரடி தள வருகை & ஆன்-சைட் சேவை",
    mode1Desc: "உங்கள் வீடு, கடை, தொழிற்சாலை அல்லது சாலைப் பணித் தளத்திற்கு நேரடியாக வந்து அளவெடுத்தல், வெல்டிங் மற்றும் பழுதுபார்ப்பு சேவை செய்கிறோம்.",
    mode2Title: "தயாரிப்பு & நேரடி ஒப்படைப்பு",
    mode2Desc: "எங்கள் பொன்னேரி ஒர்க்‌ஷாப்பில் கேட், கிரில், ஷட்டர் மற்றும் ஸ்டீல் பாகங்களைத் தயாரித்து முழுமையாக ஒப்படைக்கிறோம்.",
    mode3Title: "வழங்குதல் & முழுமையான பொருத்துதல்",
    mode3Desc: "தயாரிப்பு முதல் உங்கள் இடத்திற்கு கொண்டு வந்து உறுதியாகப் பொருத்துவது வரை (கேட், ஷெட், சாலை & ஆற்றுப் பாதுகாப்புத் தடுப்புகள்) அனைத்தையும் செய்கிறோம்.",
    servicesTag: "எங்கள் ஃபேப்ரிகேஷன் பணிகள்",
    servicesTitle: "சேவைகள் & தயாரிப்புகள்",
    machTag: "நவீன ஒர்க்‌ஷாப் இயந்திரங்கள்",
    machTitle: "மேம்பட்ட ஃபேப்ரிகேஷன் இயந்திரங்கள்",
    machLead: "எங்கள் பொன்னேரி ஒர்க்‌ஷாப்பில் ஹைட்ராலிக் ஷீட் ஃபோல்டிங், 25mm தகடு வெட்டுதல் மற்றும் அயர்ன்வொர்க்கர் பஞ்சிங் & ஷியரிங் பணிகள் செய்யப்படுகின்றன.",
    estTag: "அளவு கணிப்பான்",
    estTitle: "எளிய அளவு & சதுர அடி கணிப்பான்",
    estAreaLabel: "மொத்த பரப்பளவு",
    estPerimeterLabel: "சுற்றளவு நீளம்",
    estTypeLabel: "வேலை வகை",
    estWidthLabel: "அகலம் / நீளம் (அடி)",
    estHeightLabel: "உயரம் (அடி)",
    estQtyLabel: "எண்ணிக்கை",
    estSendBtn: "அளவை விசாரணைப் படிவத்திற்கு அனுப்பு",
    contactTag: "தொடர்பு கொள்ள",
    contactTitle: "எங்கள் ஒர்க்‌ஷாப் முகவரி & இலவச மதிப்பீடு",
    fbTag: "வாடிக்கையாளர் கருத்துகள்",
    fbTitle: "உங்கள் கருத்தைப் பகிருங்கள் & தொடர்பு கொள்ளுங்கள்",
    fbFormTitle: "கருத்து / தொடர்பு படிவம்",
    fbRatingLabel: "உங்கள் மதிப்பீடு",
    fbNameLabel: "உங்கள் பெயர்",
    fbPlaceLabel: "ஊர் / செய்த வேலை",
    fbMsgLabel: "உங்கள் கருத்து அல்லது செய்தி",
    fbSubmitBtn: "கருத்தைப் பதிவு செய்து அனுப்பவும்"
  }
};

function applyLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
  if (langToggleBtn) {
    langToggleBtn.textContent = lang === "en" ? "தமிழ்" : "English";
  }
}

if (langToggleBtn) {
  langToggleBtn.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "ta" : "en");
  });
}

// =========================================
// 12. Mobile Menu & Toast
// =========================================
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function renderMachines() {
  if (!machineryGrid) return;
  machineryGrid.innerHTML = machines
    .map(
      (machine) => `
      <article class="machine-card metal-panel">
        <div>
          <div class="machine-visual" onclick="openLightbox(${machine.id})" role="button" tabindex="0" aria-label="Zoom photo of ${machine.name}">
            <img src="${machine.image}" alt="${machine.name}" class="machine-photo" loading="lazy" />
          </div>
          <span class="product-category">${machine.categoryLabel}</span>
          <h3>${machine.name}</h3>
          <p>${machine.description}</p>
        </div>
        <div class="product-bottom">
          <span class="product-material">${machine.material}</span>
          <button class="add-btn" onclick="addToQuote(${machine.id})">Book Job Work</button>
        </div>
      </article>
    `
    )
    .join("");
}

// Initialize page
document.getElementById("year").textContent = new Date().getFullYear();
renderServices();
renderMachines();
updateQuoteUI();
syncSendLinks();
updateEstimate();
renderFeedbackList();
syncFeedbackLinks();
