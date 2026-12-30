/* ==========================================================================
   Benakashetti Pooja — Resume Interactive Behavior
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const DEFAULT_TITLE = document.title;
  const PDF_TITLE = "Benakashetti_Pooja_Resume";

  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Toast Helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  // 4. Print & Download Resume as PDF
  function ensureSgpaBarsFilled() {
    document.querySelectorAll(".sgpa-bar-fill").forEach((bar) => {
      const targetWidth = bar.getAttribute("data-width");
      if (targetWidth) {
        bar.style.width = `${targetWidth}%`;
      }
    });
  }

  function triggerPrint(isPdfDownload) {
    ensureSgpaBarsFilled();
    document.title = PDF_TITLE;
    if (isPdfDownload) {
      showToast('Select "Save as PDF" in the print dialog to download your A4 resume.');
    }
    window.print();
    setTimeout(() => {
      document.title = DEFAULT_TITLE;
    }, 500);
  }

  const downloadPdfBtn = document.getElementById("downloadPdfBtn");
  const printResumeBtn = document.getElementById("printResumeBtn");

  if (downloadPdfBtn) {
    downloadPdfBtn.addEventListener("click", () => triggerPrint(true));
  }

  if (printResumeBtn) {
    printResumeBtn.addEventListener("click", () => triggerPrint(false));
  }

  // 5. Copy Contact Info
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied "${value}" to clipboard.`);
      } catch {
        showToast(`Copy manually: ${value}`);
      }
    });
  });

  // 6. Scroll Reveal & SGPA Bar Animation
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.id === "performance") {
              ensureSgpaBarsFilled();
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    ensureSgpaBarsFilled();
  }

  // 7. Active Navigation Link Highlighting
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("active", isMatch);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  // 8. Certificate Preview Modal
  const certModal = document.getElementById("certModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalIssuer = document.getElementById("modalIssuer");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalBackdrop = document.getElementById("modalBackdrop");

  function closeCertModal() {
    if (!certModal) return;
    certModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".cert-visual-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!certModal || !modalTitle || !modalIssuer || !modalBody) return;
      modalTitle.textContent = btn.getAttribute("data-cert-title") || "Certificate";
      modalIssuer.textContent = btn.getAttribute("data-cert-issuer") || "";
      modalBody.innerHTML = "";
      const visual = btn.querySelector("img, svg");
      if (visual) {
        modalBody.appendChild(visual.cloneNode(true));
      }
      certModal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeCertModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeCertModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && certModal && !certModal.hidden) {
      closeCertModal();
    }
  });
});
