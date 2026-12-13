const WA_NUM = "916370906742";
const PACKAGES = [
  {
    id: "deomali",
    tab: "Deomali Peak",
    title: "Deomali Peak Sunrise Tour",
    distance: "~41 km from Semiliguda",
    duration: "Full Day / Sunrise",
    badge: "1,672 m • Highest Peak in Odisha",
    img: "./images/deomali.jpg",
    desc: "Drive up winding Eastern Ghats roads to stand above the morning clouds at Odisha’s highest summit, with stops at scenic viewpoints along the ridge.",
    highlights: [
      "Cloud-bed sunrise viewpoints",
      "Winding ghat road drive",
      "Short hilltop walks",
      "Great for photography",
    ],
  },
  {
    id: "kalyamali",
    tab: "Kalyamali & Kolab",
    title: "Kalyamali Hilltop & Kolab Valley",
    distance: "Koraput Highlands",
    duration: "Full Day",
    badge: "Panoramic Mountain Ridge",
    img: "./images/koraput.jpg",
    desc: "Discover layered green ridges and cool highland breezes at Kalyamali Peak, paired with tranquil views overlooking the Kolab Reservoir.",
    highlights: [
      "Offbeat peaceful ridge",
      "Terraced hill vistas",
      "Cool mountain breeze",
      "Kolab lakeside stop",
    ],
  },
  {
    id: "raniduduma",
    tab: "Rani Duduma",
    title: "Rani Duduma Waterfall Escape",
    distance: "~24 km from Semiliguda",
    duration: "Half / Full Day",
    badge: "8-Tiered Queen Fall",
    img: "./images/trees.webp",
    desc: "Escape into Nandapur’s lush green forest to witness the 8-tiered Rani Duduma cascade and crystal-clear natural pools.",
    highlights: [
      "8-tiered forest waterfall",
      "Natural stream pools",
      "Family picnic friendly",
      "Short forest walk",
    ],
  },
  {
    id: "gupteswar",
    tab: "Gupteswar Cave",
    title: "Gupteswar Cave & Sabari Valley",
    distance: "~99 km from Semiliguda",
    duration: "Full Day Expedition",
    badge: "Sacred Limestone Cave",
    img: "./images/jagannath.jpg",
    desc: "Travel through dense sal forests to the ancient Lord Shiva cave shrine and scenic river valley near the Odisha border.",
    highlights: [
      "Ancient Shiva limestone cave",
      "200 scenic forest steps",
      "Sal tree jungle drive",
      "Sabari river valley views",
    ],
  },
  {
    id: "circuit",
    tab: "Complete Circuit",
    title: "Complete Koraput Explorer (2N/3D)",
    distance: "All Major Destinations",
    duration: "3 Days / 2 Nights",
    badge: "All-in-One Package",
    img: "./images/cars_tree.png",
    desc: "Experience Deomali, Kalyamali, Rani Duduma, Gupteswar, and local Koraput landmarks in one seamless multi-day car tour.",
    highlights: [
      "Covers all 4 top spots",
      "Flexible daily pacing",
      "Hotel / station pickup",
      "Dedicated local driver",
    ],
  },
];

const FLEET = [
  {
    name: "AC Sedan",
    models: "Swift Dzire / Etios",
    seats: "4 Guests",
    note: "Smooth city & hill rides for couples or small families.",
  },
  {
    name: "AC SUV",
    models: "Ertiga / Bolero Neo",
    seats: "6–7 Guests",
    note: "Extra ground clearance & comfort for winding ghats.",
  },
  {
    name: "Innova Crysta",
    models: "Premium Touring MPV",
    seats: "7 Guests",
    note: "Spacious captain seats for multi-day Koraput circuits.",
  },
  {
    name: "Tempo Traveller",
    models: "12–17 Seater AC",
    seats: "12+ Guests",
    note: "Ideal for group picnics, college trips & family tours.",
  },
];

const GALLERY = [
  {
    category: "peaks",
    title: "Deomali Peak Above the Clouds",
    img: "./images/deomali.jpg",
  },
  {
    category: "waterfalls",
    title: "Rani Duduma 8-Tiered Waterfall",
    img: "./images/koraput.jpg",
  },
  {
    category: "valleys",
    title: "Gupteswar Sacred Forest & Cave",
    img: "./images/sunabeda.webp",
  },
  {
    category: "peaks",
    title: "Kalyamali & Kolab Terraced Hills",
    img: "./images/trees.webp",
  },
  {
    category: "peaks",
    title: "Eastern Ghats Highway Cruise",
    img: "./images/cars_street.png",
  },
  {
    category: "valleys",
    title: "Morning Mist in Koraput Jagannath Temple",
    img: "./images/jagannath.jpg",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "“Our 5 AM pickup from Semiliguda for Deomali sunrise was punctual and smooth. Our driver knew every viewpoint above the clouds.”",
    author: "Ananya Patnaik",
    trip: "Deomali & Rani Duduma",
  },
  {
    quote:
      "“Booked a 3-day Innova for Kalyamali, Gupteswar, and Kolab. Polite driver, clean car, and super easy WhatsApp coordination.”",
    author: "Subham Panda",
    trip: "Complete Koraput Circuit",
  },
  {
    quote:
      "“Very safe ghat driving for our family trip to Gupteswar Cave and Rani Duduma. Highly recommend SKN Travel in Semiliguda.”",
    author: "Meera & Debasis Rao",
    trip: "Gupteswar & Falls",
  },
];

let activePkgIdx = 0;
let activeGal = "all";
let filteredGal = [...GALLERY];
let lbIdx = 0;

function buildWaUrl({ name, phone, pkg, vehicle, date, notes }) {
  const lines = [
    "Hello SKN Travel (Semiliguda), I would like to book a trip:",
    pkg ? `• Package: ${pkg}` : null,
    vehicle ? `• Vehicle: ${vehicle}` : null,
    date ? `• Travel Date: ${date}` : null,
    name ? `• Name: ${name}` : null,
    phone ? `• Phone: ${phone}` : null,
    notes ? `• Notes: ${notes}` : null,
  ].filter(Boolean);
  return `https://wa.me/${WA_NUM}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function showToast(msg) {
  const box = document.getElementById("toast-v2");
  document.getElementById("toast-v2-text").textContent = msg;
  box.classList.remove("opacity-0", "pointer-events-none", "translate-y-4");
  box.classList.add("opacity-100", "translate-y-0");
  clearTimeout(window.__v2Toast);
  window.__v2Toast = setTimeout(() => {
    box.classList.add("opacity-0", "pointer-events-none", "translate-y-4");
    box.classList.remove("opacity-100", "translate-y-0");
  }, 2600);
}

function renderSpotlight() {
  const tabs = document.getElementById("v2-pkg-tabs");
  tabs.innerHTML = PACKAGES.map(
    (p, i) => `
        <button type="button" data-idx="${i}" class="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${i === activePkgIdx ? "bg-forest-950 text-saffron-400 shadow-md" : "bg-sand-100 text-forest-950 hover:bg-sand-200"}">
          ${p.tab}
        </button>
      `,
  ).join("");
  tabs.querySelectorAll("button").forEach((b) =>
    b.addEventListener("click", () => {
      activePkgIdx = parseInt(b.dataset.idx, 10);
      renderSpotlight();
    }),
  );

  const p = PACKAGES[activePkgIdx];
  document.getElementById("spot-img").src = p.img;
  document.getElementById("spot-img").alt = p.title;
  document.getElementById("spot-badge").textContent = p.badge;
  document.getElementById("spot-dist").querySelector("span").textContent =
    p.distance;
  document.getElementById("spot-dur").textContent = p.duration;
  document.getElementById("spot-title").textContent = p.title;
  document.getElementById("spot-desc").textContent = p.desc;
  document.getElementById("spot-highlights").innerHTML = p.highlights
    .map(
      (h) => `
        <div class="flex items-center gap-2 text-xs font-semibold text-forest-900 bg-white px-3 py-2 rounded-xl border border-sand-200">
          <i data-lucide="check" class="w-3.5 h-3.5 text-emerald-600 shrink-0"></i>
          <span>${h}</span>
        </div>
      `,
    )
    .join("");
  lucide.createIcons();
}

function renderFleet() {
  document.getElementById("v2-fleet-grid").innerHTML = FLEET.map(
    (c) => `
        <div class="bg-forest-900 border border-white/10 rounded-3xl p-6 flex flex-col justify-between space-y-5">
          <div>
            <span class="inline-block text-[11px] font-bold px-2.5 py-1 rounded-full bg-saffron-500/20 text-saffron-400 mb-3">${c.seats}</span>
            <h3 class="font-editorial text-2xl font-bold">${c.name}</h3>
            <p class="text-xs text-saffron-400 font-semibold mt-0.5">${c.models}</p>
            <p class="text-xs text-slate-300 mt-3 leading-relaxed">${c.note}</p>
          </div>
          <button type="button" data-car="${c.name}" class="v2-car-btn w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors">
            <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
            <span>Book ${c.name}</span>
          </button>
        </div>
      `,
  ).join("");
  lucide.createIcons();
  document.querySelectorAll(".v2-car-btn").forEach((btn) => {
    btn.addEventListener("click", () =>
      openModal("Custom Koraput Tour", btn.dataset.car),
    );
  });
}

function renderGallery() {
  filteredGal =
    activeGal === "all"
      ? GALLERY
      : GALLERY.filter((g) => g.category === activeGal);
  const grid = document.getElementById("v2-gallery-grid");
  grid.innerHTML = filteredGal
    .map(
      (g, i) => `
        <button type="button" data-i="${i}" class="v2-gal-card group relative h-64 rounded-3xl overflow-hidden shadow-md text-left">
          <img src="${g.img}" alt="${g.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-transparent to-transparent"></div>
          <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
            <span class="font-bold text-sm">${g.title}</span>
            <i data-lucide="maximize-2" class="w-4 h-4 text-saffron-400"></i>
          </div>
        </button>
      `,
    )
    .join("");
  lucide.createIcons();
  grid.querySelectorAll(".v2-gal-card").forEach((b) =>
    b.addEventListener("click", () => {
      lbIdx = parseInt(b.dataset.i, 10);
      updateLb();
      document.getElementById("v2-lightbox").classList.add("open");
    }),
  );
}

function updateLb() {
  const item = filteredGal[lbIdx];
  if (!item) return;
  document.getElementById("vlb-img").src = item.img;
  document.getElementById("vlb-img").alt = item.title;
  document.getElementById("vlb-cap").textContent = item.title;
}

function renderTestimonials() {
  document.getElementById("v2-testimonials-grid").innerHTML = TESTIMONIALS.map(
    (t) => `
        <div class="soft-card bg-sand-50 border border-sand-200 rounded-3xl p-6 flex flex-col justify-between space-y-5">
          <div class="flex items-center gap-1 text-saffron-500">
            <i data-lucide="star" class="w-4 h-4 fill-current"></i>
            <i data-lucide="star" class="w-4 h-4 fill-current"></i>
            <i data-lucide="star" class="w-4 h-4 fill-current"></i>
            <i data-lucide="star" class="w-4 h-4 fill-current"></i>
            <i data-lucide="star" class="w-4 h-4 fill-current"></i>
          </div>
          <p class="text-sm text-forest-950 leading-relaxed">${t.quote}</p>
          <div class="pt-4 border-t border-sand-200">
            <p class="font-bold text-sm text-forest-950">${t.author}</p>
            <p class="text-xs text-saffron-600 font-semibold">${t.trip}</p>
          </div>
        </div>
      `,
  ).join("");
  lucide.createIcons();
}

function openModal(pkg, car) {
  document.getElementById("v2-modal-form").classList.remove("hidden");
  document.getElementById("vm-success").classList.add("hidden");
  document.getElementById("vm-err").classList.add("hidden");
  document.getElementById("vm-pkg").value = pkg || "Koraput Tour";
  if (car) {
    const sel = document.getElementById("vm-car");
    if (car.includes("Sedan")) sel.value = "AC Sedan";
    else if (car.includes("Innova")) sel.value = "Innova Crysta";
    else if (car.includes("Tempo")) sel.value = "Tempo Traveller";
    else sel.value = "AC SUV (Ertiga/Bolero)";
  }
  document.getElementById("v2-booking-modal").classList.add("open");
}

function showSuccessModal(waUrl, msg) {
  document.getElementById("vm-wa-link").href = waUrl;
  document.getElementById("vm-success-text").textContent = msg;
  document.getElementById("v2-modal-form").classList.add("hidden");
  document.getElementById("vm-success").classList.remove("hidden");
  document.getElementById("v2-booking-modal").classList.add("open");
  window.open(waUrl, "_blank", "noopener,noreferrer");
  showToast("Redirecting to WhatsApp...");
}

// Constellation Particle Network
function initConstellation(canvasId, count, connectLines) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w = 0,
    h = 0;
  const pts = [];
  function resize() {
    const r = canvas.parentElement.getBoundingClientRect();
    w = canvas.width = r.width;
    h = canvas.height = r.height;
  }
  resize();
  window.addEventListener("resize", resize);
  for (let i = 0; i < count; i++) {
    pts.push({
      x: Math.random() * (w || 1200),
      y: Math.random() * (h || 700),
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1,
    });
  }
  function loop() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(251, 191, 36, 0.75)";
      ctx.fill();
      if (connectLines) {
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(251, 191, 36, ${(1 - d / 120) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }
    requestAnimationFrame(loop);
  }
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) loop();
}

document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  renderSpotlight();
  renderFleet();
  renderGallery();
  renderTestimonials();
  initConstellation("v2-hero-canvas", 38, true);
  initConstellation("v2-mid-canvas", 26, false);

  // Reveal observer
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Parallax
  const hBg = document.getElementById("v2-hero-bg");
  const mBg = document.getElementById("v2-mid-bg");
  const topBtn = document.getElementById("v2-top-btn");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (!reduced) {
        if (hBg)
          hBg.style.transform = `translate3d(0, ${Math.min(y * 0.24, 150)}px, 0)`;
        if (mBg) {
          const r = mBg.parentElement.getBoundingClientRect();
          mBg.style.transform = `translate3d(0, ${Math.max(-85, Math.min(85, -r.top * 0.16))}px, 0)`;
        }
      }
      if (y > 400) {
        topBtn.classList.remove("hidden");
        topBtn.classList.add("flex");
      } else {
        topBtn.classList.add("hidden");
        topBtn.classList.remove("flex");
      }
    },
    { passive: true },
  );
  topBtn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );

  // Mobile Menu
  const mBtn = document.getElementById("v2-menu-btn");
  const mMenu = document.getElementById("v2-mobile-menu");
  mBtn.addEventListener("click", () => {
    const hidden = mMenu.classList.toggle("hidden");
    mBtn.setAttribute("aria-expanded", String(!hidden));
  });
  document
    .querySelectorAll(".v2-mob-link")
    .forEach((l) =>
      l.addEventListener("click", () => mMenu.classList.add("hidden")),
    );

  // Spotlight book button
  document
    .getElementById("spot-book-btn")
    .addEventListener("click", () => openModal(PACKAGES[activePkgIdx].title));

  // Gallery filter
  document.querySelectorAll(".v2-gal-btn").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".v2-gal-btn").forEach((x) => {
        x.classList.remove("bg-forest-950", "text-white", "active");
        x.classList.add(
          "bg-white",
          "border",
          "border-sand-200",
          "text-forest-950",
        );
      });
      b.classList.add("bg-forest-950", "text-white", "active");
      b.classList.remove(
        "bg-white",
        "border",
        "border-sand-200",
        "text-forest-950",
      );
      activeGal = b.dataset.gal;
      renderGallery();
    }),
  );

  // Lightbox
  document
    .getElementById("vlb-close")
    .addEventListener("click", () =>
      document.getElementById("v2-lightbox").classList.remove("open"),
    );
  document.getElementById("v2-lightbox").addEventListener("click", (e) => {
    if (e.target.id === "v2-lightbox")
      document.getElementById("v2-lightbox").classList.remove("open");
  });
  document.getElementById("vlb-prev").addEventListener("click", () => {
    lbIdx = (lbIdx - 1 + filteredGal.length) % filteredGal.length;
    updateLb();
  });
  document.getElementById("vlb-next").addEventListener("click", () => {
    lbIdx = (lbIdx + 1) % filteredGal.length;
    updateLb();
  });

  // Modal close
  document
    .getElementById("v2-close-modal")
    .addEventListener("click", () =>
      document.getElementById("v2-booking-modal").classList.remove("open"),
    );
  document.getElementById("v2-booking-modal").addEventListener("click", (e) => {
    if (e.target.id === "v2-booking-modal")
      document.getElementById("v2-booking-modal").classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.getElementById("v2-lightbox").classList.remove("open");
      document.getElementById("v2-booking-modal").classList.remove("open");
    }
  });

  // Forms -> WhatsApp
  document.getElementById("hero-quick-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const pkg = document.getElementById("hq-dest").value;
    const vehicle = document.getElementById("hq-car").value;
    const date = document.getElementById("hq-date").value;
    const name = document.getElementById("hq-name").value.trim();
    const phone = document.getElementById("hq-phone").value.replace(/\D/g, "");
    const err = document.getElementById("hq-err");
    if (!name || phone.length < 10 || !date) {
      err.textContent =
        "Please enter your name, 10-digit mobile number, and travel date.";
      err.classList.remove("hidden");
      return;
    }
    err.classList.add("hidden");
    const url = buildWaUrl({ name, phone, pkg, vehicle, date });
    showSuccessModal(
      url,
      `Your booking for "${pkg}" (${vehicle} on ${date}) is ready to send on WhatsApp.`,
    );
  });

  document.getElementById("v2-modal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const pkg = document.getElementById("vm-pkg").value;
    const vehicle = document.getElementById("vm-car").value;
    const date = document.getElementById("vm-date").value;
    const name = document.getElementById("vm-name").value.trim();
    const phone = document.getElementById("vm-phone").value.replace(/\D/g, "");
    const err = document.getElementById("vm-err");
    if (!name || phone.length < 10 || !date) {
      err.textContent =
        "Please enter your name, 10-digit mobile number, and travel date.";
      err.classList.remove("hidden");
      return;
    }
    err.classList.add("hidden");
    const url = buildWaUrl({ name, phone, pkg, vehicle, date });
    showSuccessModal(
      url,
      `Your booking for "${pkg}" (${vehicle} on ${date}) is ready on WhatsApp.`,
    );
  });

  document.getElementById("v2-contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("vc-name").value.trim();
    const phone = document.getElementById("vc-phone").value.replace(/\D/g, "");
    const pkg = document.getElementById("vc-pkg").value;
    const date = document.getElementById("vc-date").value;
    const notes = document.getElementById("vc-notes").value.trim();
    const err = document.getElementById("vc-err");
    if (!name || phone.length < 10) {
      err.textContent =
        "Please enter your name and a valid 10-digit phone number.";
      err.classList.remove("hidden");
      return;
    }
    err.classList.add("hidden");
    const url = buildWaUrl({ name, phone, pkg, date, notes });
    showSuccessModal(url, `Your inquiry for "${pkg}" is ready on WhatsApp.`);
    e.target.reset();
  });

  // Copy phone buttons
  document.querySelectorAll(".v2-copy-btn").forEach((b) =>
    b.addEventListener("click", () => {
      const num = b.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(num)
          .then(() => showToast(`Copied ${num}`))
          .catch(() => {});
      } else {
        const ta = document.createElement("textarea");
        ta.value = num;
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast(`Copied ${num}`);
        } catch (err) {}
        document.body.removeChild(ta);
      }
    }),
  );
});
