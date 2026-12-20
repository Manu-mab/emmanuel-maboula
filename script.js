(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* Sticky header elevation */
  const header = document.querySelector(".site-header");
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 18);
  };
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  /* Mobile menu toggle */
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.getElementById("main-nav");

  const closeMenu = () => {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu de navigation");
    siteNav.classList.remove("open");
  };

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      menuToggle.setAttribute(
        "aria-label",
        expanded ? "Ouvrir le menu de navigation" : "Fermer le menu de navigation"
      );
      siteNav.classList.toggle("open", !expanded);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (
        siteNav.classList.contains("open") &&
        !siteNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  /* Active section link tracking */
  const navLinks = Array.from(document.querySelectorAll(".site-nav a:not(.nav-cta)"));
  const sections = navLinks
    .map((link) => {
      const targetId = link.getAttribute("href");
      return targetId && targetId.startsWith("#") ? document.querySelector(targetId) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* Soft reveal animations */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* Project detail modal */
  const projectDetails = {
    etudiants: {
      category: "Développement · Langage C",
      title: "Gestion des étudiants",
      description:
        "Un projet d’apprentissage conçu pour mettre en pratique la logique algorithmique et la manipulation structurée de données à travers un cas concret et utile.",
      points: [
        "Structurer les informations étudiantes de manière claire et cohérente",
        "Renforcer la rigueur en programmation impérative avec le langage C",
        "Organiser le code pour qu’il reste lisible, modulaire et facile à faire évoluer",
      ],
      tag: "Langage C",
    },
    portfolio: {
      category: "Web · HTML, CSS & JS",
      title: "Mon portfolio personnel",
      description:
        "Un espace évolutif pensé comme une vitrine sobre et chaleureuse de mon identité, de mes valeurs, de mon univers et des projets que je construis progressivement.",
      points: [
        "Travailler la hiérarchie visuelle, la typographie et la douceur de lecture",
        "Assurer une expérience fluide aussi bien sur ordinateur que sur mobile",
        "Mettre à jour régulièrement cette page au rythme de mes nouvelles réalisations",
      ],
      tag: "HTML · CSS · JavaScript",
    },
    initiatives: {
      category: "Entrepreneuriat · Vision",
      title: "Idées & initiatives",
      description:
        "Une démarche continue de réflexion et d’observation visant à repérer des besoins concrets et à imaginer des solutions numériques simples et pertinentes.",
      points: [
        "Observer les usages du quotidien et identifier les opportunités utiles",
        "Structurer des idées claires avant de passer à la réalisation",
        "Développer progressivement une posture autonome, créative et orientée action",
      ],
      tag: "Stratégie & Vision",
    },
  };

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalPoints = document.getElementById("modal-points");
  const modalTag = document.getElementById("modal-tag");
  const modalContactCta = document.getElementById("modal-contact-cta");
  let lastTrigger = null;

  const openModal = (key, trigger) => {
    const data = projectDetails[key];
    if (!modal || !data) return;

    lastTrigger = trigger || null;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDescription.textContent = data.description;
    modalTag.textContent = data.tag;
    modalPoints.innerHTML = "";
    data.points.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      modalPoints.appendChild(li);
    });

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    requestAnimationFrame(() => {
      modal.classList.add("is-open");
      if (modalClose) modalClose.focus();
    });
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    window.setTimeout(() => {
      modal.hidden = true;
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }, 260);
  };

  document.querySelectorAll("[data-open-modal]").forEach((button) => {
    button.addEventListener("click", () => {
      openModal(button.getAttribute("data-open-modal"), button);
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modalContactCta) {
    modalContactCta.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      closeMenu();
    }
  });

  /* Copy WhatsApp phone number */
  const copyButton = document.getElementById("copy-phone");
  const copyFeedback = document.getElementById("copy-feedback");
  let feedbackTimer = null;

  const setFeedback = (message) => {
    if (!copyFeedback) return;
    copyFeedback.textContent = message;
    if (feedbackTimer) window.clearTimeout(feedbackTimer);
    feedbackTimer = window.setTimeout(() => {
      copyFeedback.textContent = "";
    }, 2800);
  };

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const value = copyButton.getAttribute("data-copy") || "";
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const temp = document.createElement("textarea");
          temp.value = value;
          temp.setAttribute("readonly", "");
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        setFeedback("Numéro copié : +242 06 932 77 47");
      } catch {
        setFeedback("Impossible de copier automatiquement.");
      }
    });
  }
})();
