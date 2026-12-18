
// ================================
// SAFE NAVIGATION INITIALIZATION
// ================================

const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const year = document.getElementById("year");

if (toggle && nav) {
    toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");

            nav.querySelectorAll("a").forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");
        });
    });
}

if (year) {
    year.textContent = new Date().getFullYear();
}



/* ==========================================
   GLOBAL SCROLL & NAVIGATION ANIMATIONS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const sections = document.querySelectorAll("main section[id]");

  const navLinks = document.querySelectorAll(
    'header nav a[href^="#"]'
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  // 1. PREPARE SECTIONS FOR ANIMATION

  sections.forEach(section => {
    section.classList.add("section-reveal");
  });


  // 2. REVEAL SECTIONS WHILE SCROLLING

  if ("IntersectionObserver" in window && !reduceMotion) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    sections.forEach(section => {
      revealObserver.observe(section);
    });

  } else {

    sections.forEach(section => {
      section.classList.add("is-visible");
    });

  }


  // 3. NAVIGATION CLICK ANIMATION

  navLinks.forEach(link => {

    link.addEventListener("click", () => {

      const targetId = link.getAttribute("href");

      const targetSection = document.querySelector(targetId);

      if (targetSection) {

        // Make the clicked section visible immediately
        targetSection.classList.add("is-visible");

      }

    });

  });


  // 4. ACTIVE NAVIGATION ON SCROLL

  if ("IntersectionObserver" in window) {

    const activeObserver = new IntersectionObserver(
      (entries) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            const currentId = entry.target.id;

            navLinks.forEach(link => {

              const linkTarget = link.getAttribute("href");

              link.classList.toggle(
                "active",
                linkTarget === `#${currentId}`
              );

            });

          }

        });

      },
      {
        threshold: 0,
        rootMargin: "-25% 0px -65% 0px"
      }
    );

    sections.forEach(section => {
      activeObserver.observe(section);
    });

  }

});


/* ==========================================
   INTERACTIVE SKILLS FILTER
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const filterButtons = document.querySelectorAll(
    ".skill-filter"
  );

  const skillCards = document.querySelectorAll(
    ".skill-card"
  );

  if (!filterButtons.length || !skillCards.length) return;


  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      const selectedCategory = button.dataset.filter;


      // Update active filter

      filterButtons.forEach(filter => {
        filter.classList.remove("active");
      });

      button.classList.add("active");


      // Filter technology cards

      skillCards.forEach(card => {

        const cardCategory = card.dataset.category;

        const shouldShow =
          selectedCategory === "all" ||
          cardCategory === selectedCategory;

        if (shouldShow) {

          card.classList.remove("skill-hidden");

          // Restart card animation
          card.classList.remove("skill-show");

          void card.offsetWidth;

          card.classList.add("skill-show");

        } else {

          card.classList.remove("skill-show");
          card.classList.add("skill-hidden");

        }

      });

    });

  });

});


// ================================
// PROJECT CATEGORY FILTER
// ================================

document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll(".project-filter");
  const projectCards = document.querySelectorAll(".project-card");

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      // Update active filter button
      filterButtons.forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      // Filter project cards
      projectCards.forEach((card) => {
        const shouldShow =
          selectedCategory === "all" ||
          card.dataset.category === selectedCategory;

        if (shouldShow) {
          card.classList.remove("project-hidden");
          card.classList.remove("project-show");

          // Restart the reveal animation
          void card.offsetWidth;

          card.classList.add("project-show");
        } else {
          card.classList.remove("project-show");
          card.classList.add("project-hidden");
        }
      });
    });
  });
});


// ================================
// CONTACT FORM - EMAIL DRAFT
// ================================

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const statusMessage = document.getElementById("contactFormStatus");

  if (!contactForm || !statusMessage) return;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !subject || !message) {
      statusMessage.textContent = "Please complete all fields.";
      return;
    }

    const receiverEmail = "suryakumaranm14@gmail.com";

    const emailSubject = encodeURIComponent(subject);
    const emailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    statusMessage.textContent =
      "Opening your email application...";

    window.location.href =
      `mailto:${receiverEmail}?subject=${emailSubject}&body=${emailBody}`;
  });
});


/* ==========================================
   PROFESSIONAL PORTFOLIO INTRO CONTROLLER
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    const screen = document.getElementById("introScreen");
    const video = document.getElementById("introVideo");
    const skipButton = document.getElementById("skipIntro");
    const soundButton = document.getElementById("soundToggle");

    if (!screen || !video || !skipButton || !soundButton) {
        console.error("Intro elements are missing.");
        return;
    }

    let introClosed = false;

    video.muted = true;
    video.volume = 1;

    soundButton.textContent = "🔇 Sound Off";

    document.body.classList.add("intro-active");

    function closeIntro() {
        if (introClosed) return;

        introClosed = true;
        video.pause();

        screen.classList.add("intro-finished");
        document.body.classList.remove("intro-active");

        const portrait = document.querySelector(".home-portrait");

        if (portrait) {
            portrait.classList.add("intro-arrival");
        }

        setTimeout(() => screen.remove(), 850);
    }

    // SKIP INTRO
    skipButton.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        closeIntro();
    });

    // SOUND ON / OFF
    soundButton.addEventListener("click", async (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (introClosed) return;

        if (video.muted) {
            video.muted = false;

            try {
                await video.play();
                soundButton.textContent = "🔊 Sound On";
            } catch (error) {
                video.muted = true;
                soundButton.textContent = "🔇 Sound Off";
                console.error("Sound playback failed:", error);
            }
        } else {
            video.muted = true;
            soundButton.textContent = "🔇 Sound Off";
        }
    });

    video.addEventListener("ended", closeIntro);

    video.addEventListener("error", () => {
        console.error("Video error:", video.error);
    });

    video.play().catch(error => {
        console.warn("Autoplay issue:", error);
    });
});


// ================================
// FOOTER LOADER
// ================================

async function loadFooter() {
    const placeholder = document.getElementById("footer-placeholder");

    if (!placeholder) {
        console.error("Footer placeholder not found in index.html");
        return;
    }

    try {
        const response = await fetch("./footer.html");

        if (!response.ok) {
            throw new Error(`Footer file error: ${response.status}`);
        }

        const footerHTML = await response.text();

        if (!footerHTML.trim()) {
            throw new Error("footer.html is empty");
        }

        placeholder.innerHTML = footerHTML;

        const year = document.getElementById("footerYear");
        if (year) {
            year.textContent = new Date().getFullYear();
        }

        console.log("Footer loaded successfully!");

    } catch (error) {
        console.error("Footer loading failed:", error);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadFooter);
} else {
    loadFooter();
}


/* ==========================================
   INTERACTIVE PROJECT CARD EFFECTS
========================================== */

(() => {
  const cards = document.querySelectorAll(".project-card");

  // Enable 3D interaction only on mouse/trackpad devices
  const canHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );

  if (!canHover.matches) return;

  cards.forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-7px)
      `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      card.style.setProperty("--mouse-x", "50%");
      card.style.setProperty("--mouse-y", "50%");
    });
  });
})();


/* ==========================================
   PROJECT QUICK PREVIEW
   Dynamically creates project detail popup
========================================== */

(() => {
  const cards = document.querySelectorAll(".project-card");

  if (!cards.length) return;

  // Create the popup without editing HTML
  const modal = document.createElement("div");
  modal.className = "project-preview-modal";
  modal.id = "projectPreviewModal";

  modal.innerHTML = `
    <div class="project-preview-panel"
         role="dialog"
         aria-modal="true"
         aria-labelledby="projectPreviewTitle">

      <button class="project-preview-close"
              type="button"
              aria-label="Close project preview">
        &times;
      </button>

      <div class="project-preview-top">
        <div class="project-preview-icon"></div>
        <div>
          <span class="project-preview-label"></span>
          <h2 class="project-preview-title"
              id="projectPreviewTitle"></h2>
        </div>
      </div>

      <p class="project-preview-description"></p>

      <div class="project-preview-section">
        <h4>KEY HIGHLIGHTS</h4>
        <div class="project-preview-tags highlights"></div>
      </div>

      <div class="project-preview-section">
        <h4>TECHNOLOGIES USED</h4>
        <div class="project-preview-tags technologies"></div>
      </div>

      <p class="project-preview-note"></p>

      <div class="project-preview-actions"></div>
    </div>
  `;

  document.body.appendChild(modal);

  const panel = modal.querySelector(".project-preview-panel");
  const closeButton = modal.querySelector(".project-preview-close");

  let previousFocus = null;
  let previousOverflow = "";

  // Safely display text
  function setText(selector, value) {
    modal.querySelector(selector).textContent = value || "";
  }

  // Build tags from existing project card content
  function addTags(selector, sourceSelector) {
    const container = modal.querySelector(selector);
    container.innerHTML = "";

    const sourceTags = sourceSelector
      ? [...activeCard.querySelectorAll(sourceSelector)]
      : [];

    sourceTags.forEach((tag) => {
      const item = document.createElement("span");
      item.textContent = tag.textContent.trim();
      container.appendChild(item);
    });
  }

  let activeCard = null;

  function openPreview(card) {
    activeCard = card;
    previousFocus = document.activeElement;
    previousOverflow = document.body.style.overflow;

    const visual = card.querySelector(".project-visual");
    const content = card.querySelector(".project-content");

    if (!content) return;

    const title = content.querySelector("h3")?.textContent.trim();
    const description = content.querySelector("p")?.textContent.trim();
    const icon = visual?.querySelector(".project-visual-icon")?.textContent.trim();
    const label = visual?.querySelector(".project-visual-label")?.textContent.trim();
    const note = content.querySelector(".project-note")?.textContent.trim();

    setText(".project-preview-title", title);
    setText(".project-preview-description", description);
    setText(".project-preview-icon", icon);
    setText(".project-preview-label", label);
    setText(".project-preview-note", note);

    modal.querySelector(".project-preview-note").hidden = !note;

    addTags(".highlights", ".project-highlights span");
    addTags(".technologies", ".project-tech span");

    // Add only links that already exist on the original card
    const actions = modal.querySelector(".project-preview-actions");
    actions.innerHTML = "";

    const existingLink = card.querySelector(".project-link");

    if (existingLink) {
      const link = document.createElement("a");
      link.href = existingLink.href;
      link.target = existingLink.target || "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = existingLink.textContent.trim();
      actions.appendChild(link);
    } else {
      const message = document.createElement("span");
      message.textContent = "Project preview · More details available on request";
      message.style.color = "#9eacc1";
      message.style.fontSize = "12px";
      actions.appendChild(message);
    }

    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";

    closeButton.focus();
  }

  function closePreview() {
    if (!modal.classList.contains("is-open")) return;

    modal.classList.remove("is-open");
    document.body.style.overflow = previousOverflow;

    if (previousFocus && previousFocus.isConnected) {
      previousFocus.focus();
    }
  }

  cards.forEach((card) => {
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-haspopup", "dialog");
    card.setAttribute("aria-label", "Preview project: " +
      (card.querySelector(".project-content h3")?.textContent.trim() || "Project"));

    card.addEventListener("click", (event) => {
      // Preserve the original live website link
      if (event.target.closest("a")) return;

      openPreview(card);
    });

    card.addEventListener("keydown", (event) => {
      // Enter or Space opens the preview when the card itself is focused
      if (
        event.target === card &&
        (event.key === "Enter" || event.key === " ")
      ) {
        event.preventDefault();
        openPreview(card);
      }
    });
  });

  closeButton.addEventListener("click", closePreview);

  // Close when clicking outside the popup
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closePreview();
    }
  });

  // Escape key and basic keyboard focus handling
  modal.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePreview();
      return;
    }

    if (event.key === "Tab") {
      const focusable = [...panel.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      )];

      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();




