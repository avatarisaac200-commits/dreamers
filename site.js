const ROOT_PREFIX = (() => {
  const path = window.location.pathname.replace(/\\/g, "/");
  const nested = /\/(facilitators|host|impact-footprints)(\/|\/index\.html)?$/i.test(path);
  return nested ? ".." : ".";
})();

function assetPath(path) {
  if (/^https?:\/\//i.test(path)) return path;
  return `${ROOT_PREFIX}/${String(path).replace(/^\/+/, "")}`;
}

const DREAMERS = {
  whatsappNumber: "2349162057661",
  whatsappGroup: "https://chat.whatsapp.com/Bym2VLFK3P4EwvmInZT6Cf?mode=gi_t",
  flier: "images/flier.jpeg",
  eventStart: "2026-06-19T19:00:00+01:00",
  facilitators: [
    {
      name: "Damilola Mogaji",
      role: "Programs and Ecosystem Manager",
      experience: "7+ years of experience",
      image: "facilitators/mogaji.jpg",
      bio: [
        "Damilola Mogaji is a passionate Programs and Ecosystem Manager with over seven years of experience designing, executing, and evaluating high-impact programs across the tech, startup, entrepreneurship, social impact, and innovation ecosystem in Africa.",
        "He has worked with local and global organizations, leading initiatives that empower young entrepreneurs, catalyze innovation, and foster strong startup communities. His expertise spans program development, stakeholder engagement, event production, partnership building, and startup ecosystem growth."
      ],
      highlights: [
        "Scaling Hult Prize Nigeria from 50 to 110 campuses in four months.",
        "Leading Nigeria Young Founders Week for 2,000+ student entrepreneurs from 15 universities.",
        "Designing the Undergraduate Students Summit in 2022 and 2023 for over 2,000 attendees."
      ],
      galleries: [
        {
          title: "Nigeria Young Founders Week",
          images: [
            "facilitators/Impact-footprints/Damilola/Nigeria Young Founders Week/WhatsApp Image 2026-05-03 at 19.31.31.jpeg",
            "facilitators/Impact-footprints/Damilola/Nigeria Young Founders Week/WhatsApp Image 2026-05-03 at 19.29.58.jpeg",
            "facilitators/Impact-footprints/Damilola/Nigeria Young Founders Week/WhatsApp Image 2026-05-03 at 19.29.57.jpeg",
            "facilitators/Impact-footprints/Damilola/Nigeria Young Founders Week/WhatsApp Image 2026-05-03 at 19.29.57 (1).jpeg",
            "facilitators/Impact-footprints/Damilola/Nigeria Young Founders Week/WhatsApp Image 2026-05-03 at 19.29.56.jpeg",
            "facilitators/Impact-footprints/Damilola/Nigeria Young Founders Week/WhatsApp Image 2026-05-03 at 19.29.56 (1).jpeg"
          ]
        },
        {
          title: "Undergraduate Student Summit",
          images: [
            "facilitators/Impact-footprints/Damilola/Undergraduate student summit/WhatsApp Image 2026-05-03 at 19.35.48.jpeg",
            "facilitators/Impact-footprints/Damilola/Undergraduate student summit/WhatsApp Image 2026-05-03 at 19.34.08.jpeg",
            "facilitators/Impact-footprints/Damilola/Undergraduate student summit/WhatsApp Image 2026-05-03 at 19.34.07.jpeg"
          ]
        }
      ]
    },
    {
      name: "Temitayo Femi Matthew",
      role: "Youth Advocate and Health Leader",
      experience: "6+ years of experience",
      image: "facilitators/matthew.jpg",
      bio: [
        "Temitayo Femi Matthew is a dedicated youth advocate with over six years of experience advancing the health and rights of children, adolescents, and young people. He is the Executive Director of EHPI Nigeria and a medical practitioner trained at Obafemi Awolowo University.",
        "He served as Coordinating Officer and President of the Antimicrobial Resistance Club from 2023 to 2025, President of the Medical Students' Association in 2024, National Public Health Officer in 2022, and Technical Officer on Infectious Diseases in 2021."
      ],
      highlights: [
        "Delegate to IFMSA conferences across three continents.",
        "Led health advocacy and student representation at institutional and national levels.",
        "Built execution experience across public health, policy, and community development."
      ],
      galleries: [
        {
          title: "Federation of African Medical Students 38th General Assembly",
          images: [
            "facilitators/Impact-footprints/Temitayo/Federation of African Medical Students 38th General Assembly/if3.jpeg",
            "facilitators/Impact-footprints/Temitayo/Federation of African Medical Students 38th General Assembly/if2.jpeg",
            "facilitators/Impact-footprints/Temitayo/Federation of African Medical Students 38th General Assembly/if1.jpeg"
          ]
        },
        {
          title: "Osun Health Summit",
          images: [
            "facilitators/Impact-footprints/Temitayo/Osun Health Summit/WhatsApp Image 2026-05-05 at 22.20.40.jpeg",
            "facilitators/Impact-footprints/Temitayo/Osun Health Summit/WhatsApp Image 2026-05-05 at 22.20.40 (1).jpeg",
            "facilitators/Impact-footprints/Temitayo/Osun Health Summit/WhatsApp Image 2026-05-05 at 22.18.22.jpeg",
            "facilitators/Impact-footprints/Temitayo/Osun Health Summit/WhatsApp Image 2026-05-05 at 22.18.22 (3).jpeg",
            "facilitators/Impact-footprints/Temitayo/Osun Health Summit/WhatsApp Image 2026-05-05 at 22.18.22 (2).jpeg",
            "facilitators/Impact-footprints/Temitayo/Osun Health Summit/WhatsApp Image 2026-05-05 at 22.18.22 (1).jpeg"
          ]
        },
        {
          title: "World Antimicrobial Resistance Week 2025 Mega Commemoration",
          images: [
            "facilitators/Impact-footprints/Temitayo/World Antimicrobial Resistance Week 2025 Mega commemoration/WhatsApp Image 2026-05-03 at 19.52.44.jpeg",
            "facilitators/Impact-footprints/Temitayo/World Antimicrobial Resistance Week 2025 Mega commemoration/WhatsApp Image 2026-05-03 at 19.52.44 (2).jpeg",
            "facilitators/Impact-footprints/Temitayo/World Antimicrobial Resistance Week 2025 Mega commemoration/WhatsApp Image 2026-05-03 at 19.52.44 (1).jpeg",
            "facilitators/Impact-footprints/Temitayo/World Antimicrobial Resistance Week 2025 Mega commemoration/if2.jpeg",
            "facilitators/Impact-footprints/Temitayo/World Antimicrobial Resistance Week 2025 Mega commemoration/if1.jpeg"
          ]
        }
      ]
    },
    {
      name: "Olufolake Zion Adegoke",
      role: "Policy Analyst and Programme Manager",
      experience: "5+ years of experience",
      image: "facilitators/olufolake.jpeg",
      bio: [
        "Olufolake Adegoke is a policy analyst and programme manager with over five years of experience at the intersection of governance, youth development, and social impact execution.",
        "She has led and supported programmes from concept to delivery across NGOs, contributed to campaigns that secured over $11,000, and currently leads Policy Foundry Africa."
      ],
      highlights: [
        "Lead Organiser and Partnerships Lead for TEDxOAU.",
        "Experienced in funding realities, partnerships, and stakeholder alignment.",
        "Building resource mobilisation systems for policy-focused work."
      ],
      galleries: [
        {
          title: "TEDx OAU",
          images: [
            "facilitators/Impact-footprints/Olufolake/TedX OAU/WhatsApp Image 2026-05-03 at 19.19.35.jpeg",
            "facilitators/Impact-footprints/Olufolake/TedX OAU/WhatsApp Image 2026-05-03 at 19.19.26.jpeg",
            "facilitators/Impact-footprints/Olufolake/TedX OAU/WhatsApp Image 2026-05-03 at 19.23.37.jpeg",
            "facilitators/Impact-footprints/Olufolake/TedX OAU/WhatsApp Image 2026-05-03 at 19.23.38.jpeg"
          ]
        }
      ]
    },
    {
      name: "Ifeoluwa Adeola Oyewole",
      role: "Doctor in Training and Public Speaker",
      experience: "10+ years of experience",
      image: "facilitators/ifeoluwa.jpeg",
      bio: [
        "Ifeoluwa Adeola Oyewole is a doctor in training at the College of Medicine, University of Lagos, with a strong record across healthcare, leadership, writing, and advocacy.",
        "She founded The Cardio Health, has impacted over 5,000 individuals, and has served across NiMSA, FAMSA, advocacy, media, and student leadership spaces."
      ],
      highlights: [
        "Founder of The Cardio Health.",
        "Recognized speaker on radio and TV health programs.",
        "Essay competition winner and 2nd runner-up in 2022."
      ],
      galleries: []
    }
  ],
  host: {
    name: "Anna Ajibade",
    role: "Senior Project Manager and Strategy and Execution Lead",
    image: "images/amara-4.jpg",
    intro: [
      "Anna Ajibade is a senior-level project manager and strategy execution lead focused on designing, coordinating, and delivering high-impact initiatives across education, youth development, leadership, and social impact spaces.",
      "Her expertise spans project architecture, strategic partnerships, stakeholder coordination, funding mobilisation, and execution systems that transform ideas from concept into measurable results.",
      "Among her notable works is the conceptualisation and successful execution of the Health Storytellers Summit, a landmark event at Obafemi Awolowo University that convened over 1,000 participants and featured Aproko Doctor.",
      "She is also the Founder and Executive Director of Afribloom, a nonprofit operating at the intersection of education and leadership development, with outreach impact on over 3,500 secondary school students and scholarship support for 15 out-of-school children."
    ],
    metrics: [
      ["USD 20,000", "Funding Mobilised"],
      ["3+", "Years Focused Delivery"],
      ["1,000+", "Health Storytellers Summit Participants"],
      ["3,500+", "Afribloom Outreach Beneficiaries"]
    ],
    galleries: [
      {
        title: "Afribloom impact outreaches",
        images: [
          "facilitators/Impact-footprints/Covener/Afribloom impact outreaches/WhatsApp Image 2026-05-05 at 11.43.55.jpeg",
          "facilitators/Impact-footprints/Covener/Afribloom impact outreaches/WhatsApp Image 2026-05-05 at 11.43.56.jpeg",
          "facilitators/Impact-footprints/Covener/Afribloom impact outreaches/WhatsApp Image 2026-05-05 at 11.43.59.jpeg",
          "facilitators/Impact-footprints/Covener/Afribloom impact outreaches/WhatsApp Image 2026-05-05 at 11.44.04.jpeg",
          "facilitators/Impact-footprints/Covener/Afribloom impact outreaches/WhatsApp Image 2026-05-05 at 11.44.01.jpeg",
          "facilitators/Impact-footprints/Covener/Afribloom impact outreaches/WhatsApp Image 2026-05-05 at 11.44.05.jpeg",
          "facilitators/Impact-footprints/Covener/Afribloom impact outreaches/WhatsApp Image 2026-05-05 at 11.44.10.jpeg",
          "facilitators/Impact-footprints/Covener/Afribloom impact outreaches/WhatsApp Image 2026-05-05 at 11.44.12.jpeg",
          "facilitators/Impact-footprints/Covener/Afribloom impact outreaches/WhatsApp Image 2026-05-05 at 11.44.11.jpeg"
        ]
      },
      {
        title: "Health storytellers summit",
        images: [
          "facilitators/Impact-footprints/Covener/Health storytellers summit/WhatsApp Image 2026-05-05 at 11.42.35.jpeg",
          "facilitators/Impact-footprints/Covener/Health storytellers summit/WhatsApp Image 2026-05-05 at 11.42.35 (1).jpeg",
          "facilitators/Impact-footprints/Covener/Health storytellers summit/WhatsApp Image 2026-05-05 at 11.42.34.jpeg",
          "facilitators/Impact-footprints/Covener/Health storytellers summit/WhatsApp Image 2026-05-05 at 11.42.32.jpeg",
          "facilitators/Impact-footprints/Covener/Health storytellers summit/WhatsApp Image 2026-05-05 at 11.42.31.jpeg",
          "facilitators/Impact-footprints/Covener/Health storytellers summit/WhatsApp Image 2026-05-05 at 11.42.30.jpeg",
          "facilitators/Impact-footprints/Covener/Health storytellers summit/WhatsApp Image 2026-05-05 at 11.41.47.jpeg",
          "facilitators/Impact-footprints/Covener/Health storytellers summit/WhatsApp Image 2026-05-05 at 11.41.46.jpeg"
        ]
      },
      {
        title: "Professor Eyitope Ogunbodede Annual Leadership Program",
        images: [
          "facilitators/Impact-footprints/Covener/Professor Eyitope Ogunbodede Annual Leadership Program/WhatsApp Image 2026-05-06 at 12.12.42.jpeg",
          "facilitators/Impact-footprints/Covener/Professor Eyitope Ogunbodede Annual Leadership Program/WhatsApp Image 2026-05-06 at 12.12.42 (1).jpeg",
          "facilitators/Impact-footprints/Covener/Professor Eyitope Ogunbodede Annual Leadership Program/WhatsApp Image 2026-05-06 at 12.10.21.jpeg",
          "facilitators/Impact-footprints/Covener/Professor Eyitope Ogunbodede Annual Leadership Program/WhatsApp Image 2026-05-06 at 12.10.20.jpeg"
        ]
      },
      {
        title: "The occlusion conference",
        images: [
          "facilitators/Impact-footprints/Covener/The occlusion conference/WhatsApp Image 2026-05-06 at 11.49.08.jpeg",
          "facilitators/Impact-footprints/Covener/The occlusion conference/WhatsApp Image 2026-05-06 at 11.49.07.jpeg",
          "facilitators/Impact-footprints/Covener/The occlusion conference/WhatsApp Image 2026-05-06 at 11.49.06.jpeg",
          "facilitators/Impact-footprints/Covener/The occlusion conference/WhatsApp Image 2026-05-06 at 11.49.05.jpeg",
          "facilitators/Impact-footprints/Covener/The occlusion conference/WhatsApp Image 2026-05-06 at 11.49.05 (2).jpeg",
          "facilitators/Impact-footprints/Covener/The occlusion conference/WhatsApp Image 2026-05-06 at 11.49.05 (1).jpeg",
          "facilitators/Impact-footprints/Covener/The occlusion conference/WhatsApp Image 2026-05-06 at 11.49.04.jpeg"
        ]
      }
    ]
  }
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"]/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;"
  }[char]));
}

function registrationMessage(data) {
  return [
    "Hello Dreamers to Doers Team,",
    "",
    "I just registered for the Pan African Project and Event Management Masterclass.",
    `First Name: ${data.firstName}`,
    `Last Name: ${data.lastName || "-"}`,
    `Email Address: ${data.email}`,
    `WhatsApp Number: ${data.phone || "-"}`,
    `Category: ${data.category}`,
    `Country: ${data.country || "-"}`,
    "",
    "Please add me to the Dreamers to Doers WhatsApp community."
  ].join("\n");
}

function buildWhatsappLink(data) {
  return `https://wa.me/${DREAMERS.whatsappNumber}?text=${encodeURIComponent(registrationMessage(data))}`;
}

function initCountdown() {
  const nodes = {
    days: document.querySelector("[data-countdown-days]"),
    hours: document.querySelector("[data-countdown-hours]"),
    mins: document.querySelector("[data-countdown-mins]"),
    secs: document.querySelector("[data-countdown-secs]")
  };

  if (!nodes.days) return;

  const target = new Date(DREAMERS.eventStart).getTime();
  const update = () => {
    let diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / 86400000);
    diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000);
    diff -= hours * 3600000;
    const mins = Math.floor(diff / 60000);
    diff -= mins * 60000;
    const secs = Math.floor(diff / 1000);
    nodes.days.textContent = String(days).padStart(2, "0");
    nodes.hours.textContent = String(hours).padStart(2, "0");
    nodes.mins.textContent = String(mins).padStart(2, "0");
    nodes.secs.textContent = String(secs).padStart(2, "0");
  };

  update();
  setInterval(update, 1000);
}

function initRegistration() {
  const form = document.querySelector("[data-registration-form]");
  const overlay = document.getElementById("success-overlay");
  const manualLink = document.querySelector("[data-manual-group-link]");
  if (!form || !overlay || !manualLink) return;

  manualLink.href = DREAMERS.whatsappGroup;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const firstName = form.querySelector("[name='firstName']").value.trim();
    const lastName = form.querySelector("[name='lastName']").value.trim();
    const email = form.querySelector("[name='email']").value.trim();
    const phone = form.querySelector("[name='phone']").value.trim();
    const category = form.querySelector("[name='category']").value;
    const country = form.querySelector("[name='country']").value.trim();

    if (!firstName || !email || !category) {
      window.alert("Please fill in First Name, Email Address, and Category.");
      return;
    }

    overlay.classList.add("active");
    document.body.style.overflow = "hidden";

    const handoffUrl = buildWhatsappLink({ firstName, lastName, email, phone, category, country });
    setTimeout(() => {
      window.location.href = handoffUrl;
    }, 1500);
  });
}

function facilitatorCard(person) {
  const hasGallery = person.galleries.length > 0;
  const preview = hasGallery
    ? person.galleries.map((group) => `
      <div class="gallery-stack facilitator-project">
        <h4>${escapeHtml(group.title)}</h4>
        <div class="gallery-grid gallery-grid-large">
          ${group.images.map((src) => `<button class="gallery-thumb" type="button" data-lightbox-src="${escapeHtml(assetPath(src))}"><img src="${escapeHtml(assetPath(src))}" alt="${escapeHtml(group.title)} image"></button>`).join("")}
        </div>
      </div>
    `).join("")
    : `<p class="empty-state">Impact images for this facilitator will appear here soon.</p>`;

  return `
    <article class="bio-card facilitator-card">
      <div class="facilitator-overview">
        <div class="facilitator-media">
          <img src="${escapeHtml(assetPath(person.image))}" alt="${escapeHtml(person.name)}">
        </div>
        <div class="facilitator-copy">
          <div class="tag">Facilitator Profile</div>
          <h3>${escapeHtml(person.name)}</h3>
          <p class="muted-label">${escapeHtml(person.role)}</p>
          <p class="mono-text">${escapeHtml(person.experience)}</p>
          <button class="button is-secondary details-toggle" type="button" data-bio-toggle>
            <span data-bio-label>BIO</span>
          </button>
          <div class="bio-body" hidden>
            ${person.bio.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
            <ul>${person.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
          </div>
        </div>
      </div>
      <div class="bio-body facilitator-impact" style="display:block">
        <h4>Selected Work</h4>
        ${preview}
      </div>
    </article>
  `;
}

function initBioToggles(scope = document) {
  scope.querySelectorAll("[data-bio-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".bio-card");
      const bio = card.querySelector(".bio-body");
      const label = button.querySelector("[data-bio-label]");
      const isOpen = !bio.hasAttribute("hidden");
      if (isOpen) {
        bio.setAttribute("hidden", "");
        label.textContent = "BIO";
      } else {
        bio.removeAttribute("hidden");
        label.textContent = "HIDE BIO";
      }
    });
  });
}

function renderFacilitatorsPage() {
  const grid = document.querySelector("[data-facilitators-grid]");
  if (!grid) return;
  grid.innerHTML = DREAMERS.facilitators.map(facilitatorCard).join("");
  initBioToggles(grid);
}

function renderHostPage() {
  const container = document.querySelector("[data-host-content]");
  const gallery = document.querySelector("[data-host-galleries]");
  if (!container || !gallery) return;

  container.innerHTML = `
    <div class="content-card">
      <div class="tag">Pan African Project and Event Management Masterclass</div>
      <h2>Meet the Host.</h2>
      <p class="muted-label">${escapeHtml(DREAMERS.host.role)}</p>
      ${DREAMERS.host.intro.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
    </div>
    <div class="portrait"><img src="${escapeHtml(assetPath(DREAMERS.host.image))}" alt="${escapeHtml(DREAMERS.host.name)}"></div>
  `;

  gallery.innerHTML = DREAMERS.host.galleries.map((group) => `
    <article class="impact-group">
      <h3>${escapeHtml(group.title)}</h3>
      <p>Explore Anna's impact footprints.</p>
      <div class="gallery-grid">
        ${group.images.map((src) => `<button class="gallery-thumb" type="button" data-lightbox-src="${escapeHtml(assetPath(src))}"><img src="${escapeHtml(assetPath(src))}" alt="${escapeHtml(group.title)}"></button>`).join("")}
      </div>
    </article>
  `).join("");
}

function initLightbox() {
  const lightbox = document.getElementById("image-lightbox");
  const image = document.getElementById("lightbox-image");
  const close = document.getElementById("lightbox-close");
  if (!lightbox || !image || !close) return;

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-lightbox-src]");
    if (trigger) {
      image.src = trigger.getAttribute("data-lightbox-src");
      lightbox.classList.add("active");
      return;
    }
    if (event.target === lightbox || event.target === close) {
      lightbox.classList.remove("active");
      image.src = "";
    }
  });
}

function initMenu() {
  const nav = document.querySelector(".site-nav");
  const toggle = document.querySelector("[data-menu-toggle]");
  if (!nav || !toggle) return;
  toggle.addEventListener("click", () => {
    nav.classList.toggle("is-open");
    document.body.classList.toggle("menu-open");
  });
}

function initScrollProgress() {
  const bar = document.querySelector("[data-scroll-progress]");
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY || window.pageYOffset;
    const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollTop / scrollable));
    bar.style.transform = `scaleX(${progress})`;
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

document.addEventListener("DOMContentLoaded", () => {
  initMenu();
  initScrollProgress();
  initCountdown();
  initRegistration();
  renderFacilitatorsPage();
  renderHostPage();
  initLightbox();
});
