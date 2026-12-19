/* ==========================================================================
   PICHWAI ROYALE — MAIN APPLICATION CONTROLLER
   Manages preloader, live wedding countdown, event cards & ICS calendar
   downloads, couple gallery lightbox, travel tabs, RSVP keepsake pass,
   and 3D opening controls.
   ========================================================================== */

(function () {
  "use strict";

  const EVENT_DATA = {
    mehendi: {
      day: "Day I • Friday, 19th February 2027",
      title: "Mehendi & Pichwai High Tea",
      time: "1:00 PM – 5:30 PM IST",
      venue: "The Lotus Courtyard, Pichwai Bagh, Udaipur",
      story:
        "Join Vaidehi’s family under painted cloth canopies and fragrant kadamba trees as master henna artisans from Sojat trace auspicious peacocks and lotuses. Folk singers from Jaisalmer will weave melodies alongside rose-pistachio kulfi, saffron chai, and miniature painting corners.",
      attire: "Emerald Green & Lotus Blossom Pink",
      note: "Valet parking & lotus-petal welcome drinks at Pichwai Bagh Gate",
      icsStart: "20270219T130000",
      icsEnd: "20270219T173000"
    },
    sangeet: {
      day: "Day I • Friday, 19th February 2027",
      title: "Sangeet & Royal Durbar",
      time: "7:30 PM – Midnight IST",
      venue: "Zenana Mahal Moonlit Terrace, City Palace, Udaipur",
      story:
        "Beneath arched sandstone colonnades lit by a thousand brass chandeliers, both families celebrate with traditional Ghoomar, classical Kathak, heartfelt performances, and an evening sitar & symphony collaboration followed by a royal Mewari dinner.",
      attire: "Antique Gold Zari & Deep Velvet Jewels",
      note: "Light pashmina shawls recommended for the evening lake breeze",
      icsStart: "20270219T193000",
      icsEnd: "20270219T235900"
    },
    haldi: {
      day: "Day II • Saturday, 20th February 2027",
      title: "Haldi, Tel-Baan & Choora",
      time: "10:30 AM – 2:00 PM IST",
      venue: "Kesar Haveli Sunlit Verandah, Udaipur",
      story:
        "Morning sunbeams filter through carved jali screens as fragrant turmeric, sandalwood, and rosewater are lovingly applied to the bride and groom amidst playful dholak folk songs, marigold showers, and traditional Rajasthani brunch.",
      attire: "Warm Ivory Cotton/Silk & Marigold Gold",
      note: "Floral-petal showers & traditional chhaach refreshments served",
      icsStart: "20270220T103000",
      icsEnd: "20270220T140000"
    },
    pheras: {
      day: "Day III • Sunday, 21st February 2027",
      title: "Royal Baraat, Varmala & Shubh Pheras",
      time: "Baraat 3:30 PM • Sunset Pheras 4:30 PM • Reception 8:00 PM",
      venue: "Jagmandir Island Palace, Lake Pichola, Udaipur",
      story:
        "Board decorated royal barges from Bansi Ghat Jetty to Jagmandir Island Palace. As golden sun sinks behind the Aravalli hills, Devavrat arrives in royal Baraat before the sacred Varmala exchange, Vedic Seven Pheras around the holy fire, and the grand Reception Banquet under the stars.",
      attire: "Heritage Indian Couture & Regal Pastels",
      note: "Royal boats depart Bansi Ghat every 15 mins starting 2:45 PM",
      icsStart: "20270221T153000",
      icsEnd: "20270221T233000"
    }
  };

  let activeEventKey = "pheras";
  let activeGalleryIndex = 0;

  /* ------------------------------------------------------------------------
     1. LIVE WEDDING COUNTDOWN (21 FEB 2027 16:30 IST)
     ------------------------------------------------------------------------ */
  function initCountdown() {
    const targetMs = new Date("2027-02-21T16:30:00+05:30").getTime();
    const dEl = document.getElementById("cd-days");
    const hEl = document.getElementById("cd-hours");
    const mEl = document.getElementById("cd-minutes");
    const sEl = document.getElementById("cd-seconds");
    const noteEl = document.getElementById("countdown-status-note");

    if (!dEl || !hEl || !mEl || !sEl) return;

    function tick() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        dEl.textContent = "00";
        hEl.textContent = "00";
        mEl.textContent = "00";
        sEl.textContent = "00";
        if (noteEl) {
          noteEl.textContent = "The Sacred Muhurat Has Arrived — Shubh Vivah!";
        }
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      dEl.textContent = String(days).padStart(2, "0");
      hEl.textContent = String(hours).padStart(2, "0");
      mEl.textContent = String(mins).padStart(2, "0");
      sEl.textContent = String(secs).padStart(2, "0");
    }

    tick();
    setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------------
     2. INDIVIDUAL EVENT MODAL & ICS CALENDAR DOWNLOAD
     ------------------------------------------------------------------------ */
  function openEventModal(key) {
    const ev = EVENT_DATA[key];
    const modal = document.getElementById("event-modal");
    if (!ev || !modal) return;

    activeEventKey = key;
    document.getElementById("event-modal-day").textContent = ev.day;
    document.getElementById("event-modal-title").textContent = ev.title;
    document.getElementById("event-modal-time").textContent = ev.time;
    document.getElementById("event-modal-venue").textContent = ev.venue;
    document.getElementById("event-modal-story").textContent = ev.story;
    document.getElementById("event-modal-attire").textContent = ev.attire;
    document.getElementById("event-modal-note").textContent = ev.note;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (window.PichwaiAudio) window.PichwaiAudio.playChime();
  }

  function downloadEventICS(key) {
    const ev = EVENT_DATA[key];
    if (!ev) return;

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//PichwaiRoyale//VaidehiDevavratWedding//EN",
      "BEGIN:VEVENT",
      `UID:${key}-vaidehi-devavrat-2027@pichwairoyale`,
      `DTSTART;TZID=Asia/Kolkata:${ev.icsStart}`,
      `DTEND;TZID=Asia/Kolkata:${ev.icsEnd}`,
      `SUMMARY:${ev.title} — Vaidehi & Devavrat Wedding`,
      `LOCATION:${ev.venue}`,
      `DESCRIPTION:${ev.story} Dress Palette: ${ev.attire}.`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vaidehi-devavrat-${key}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    if (window.PichwaiAudio) window.PichwaiAudio.playChime();
  }

  /* ------------------------------------------------------------------------
     3. COUPLE GALLERY LIGHTBOX
     ------------------------------------------------------------------------ */
  function openGalleryLightbox(index) {
    const plates = window.PichwaiArt ? window.PichwaiArt.GALLERY_PLATES : [];
    const modal = document.getElementById("gallery-modal");
    if (!plates.length || !modal) return;

    activeGalleryIndex = (index + plates.length) % plates.length;
    const plate = plates[activeGalleryIndex];

    document.getElementById("lightbox-art-host").innerHTML = plate.render("lightbox");
    document.getElementById("lightbox-plate-num").textContent = plate.num;
    document.getElementById("lightbox-title").textContent = plate.title;
    document.getElementById("lightbox-caption").textContent = plate.caption;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (window.PichwaiAudio) window.PichwaiAudio.playChime();
  }

  function closeAllModals() {
    document.querySelectorAll(".royal-modal").forEach((m) => {
      m.hidden = true;
    });
    if (!document.body.classList.contains("opening-active")) {
      document.body.style.overflow = "";
    }
  }

  /* ------------------------------------------------------------------------
     4. TRAVEL TABS
     ------------------------------------------------------------------------ */
  function initTravelTabs() {
    const tabs = document.querySelectorAll(".travel-tab");
    const panels = document.querySelectorAll(".travel-panel");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const mode = tab.dataset.travel;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        panels.forEach((p) => {
          const show = p.id === `panel-${mode}`;
          p.hidden = !show;
          p.classList.toggle("active", show);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. GUEST RSVP & DIGITAL KEEPSAKE PASS
     ------------------------------------------------------------------------ */
  function initRSVP() {
    const form = document.getElementById("rsvp-form");
    const confirmation = document.getElementById("rsvp-confirmation");
    const errorBox = document.getElementById("rsvp-error");
    const eventsGroup = document.getElementById("rsvp-events-group");
    const editBtn = document.getElementById("edit-rsvp-btn");
    if (!form || !confirmation) return;

    // Toggle ceremony checklist based on Yes/No attendance
    form.querySelectorAll('input[name="attending"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        const isYes = radio.value === "yes" && radio.checked;
        if (eventsGroup) {
          eventsGroup.style.opacity = isYes ? "1" : "0.42";
          eventsGroup.querySelectorAll("input").forEach((chk) => {
            chk.disabled = !isYes;
          });
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      errorBox.hidden = true;

      const name = document.getElementById("guest-name").value.trim();
      const email = document.getElementById("guest-email").value.trim();
      const count = document.getElementById("guest-count").value;
      const attending = form.querySelector('input[name="attending"]:checked')?.value || "yes";
      const dietary = document.getElementById("dietary-pref").value;

      if (!name) {
        errorBox.textContent = "Kindly share your honoured name or family title to seal the Patrika.";
        errorBox.hidden = false;
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorBox.textContent = "Please provide a valid email address for boat boarding passes.";
        errorBox.hidden = false;
        return;
      }

      const selectedEvents = Array.from(form.querySelectorAll('input[name="events"]:checked')).map((el) => el.value);

      document.getElementById("pass-guest-name").textContent = name;
      const summaryEl = document.getElementById("pass-summary-text");
      if (attending === "yes") {
        const evText = selectedEvents.length
          ? selectedEvents.join(", ")
          : "the celebrations";
        summaryEl.textContent = `Your party of ${count} is lovingly confirmed for ${evText} (${dietary}). Our Bansi Ghat boat concierge will welcome you in Udaipur.`;
      } else {
        summaryEl.textContent = `We deeply cherish your warm blessings from afar. Our families will hold you close in spirit during every phera and song.`;
      }

      const code = "PR-27-" + Math.random().toString(36).substring(2, 6).toUpperCase();
      document.getElementById("pass-ref-code").textContent = code;

      form.hidden = true;
      confirmation.hidden = false;

      if (window.PichwaiScene3D) window.PichwaiScene3D.triggerGoldBurst();
      if (window.PichwaiAudio) window.PichwaiAudio.playChime();
    });

    if (editBtn) {
      editBtn.addEventListener("click", () => {
        confirmation.hidden = true;
        form.hidden = false;
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. MOBILE DRAWER & OPENING REPLAY CONTROLS
     ------------------------------------------------------------------------ */
  function initNavigationAndControls() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");

    function setDrawer(open) {
      if (!drawer || !menuBtn) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      menuBtn.setAttribute("aria-expanded", String(open));
    }

    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const open = !drawer.classList.contains("is-open");
        setDrawer(open);
      });
      drawer.querySelectorAll(".drawer-link").forEach((lnk) => {
        lnk.addEventListener("click", () => {
          setDrawer(false);
          if (window.PichwaiScene3D) window.PichwaiScene3D.skipOpening();
        });
      });
    }

    document.querySelectorAll('.royal-nav a, .hero-cta-row a, .scroll-indicator, .modal-rsvp-jump').forEach((lnk) => {
      lnk.addEventListener("click", () => {
        if (window.PichwaiScene3D) window.PichwaiScene3D.skipOpening();
      });
    });

    // Skip & Replay 3D opening buttons
    const skipBtn = document.getElementById("skip-opening-btn");
    if (skipBtn) {
      skipBtn.addEventListener("click", () => {
        if (window.PichwaiScene3D) window.PichwaiScene3D.skipOpening();
      });
    }

    function replayOpening() {
      setDrawer(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => {
        if (window.PichwaiScene3D) window.PichwaiScene3D.replayOpening();
      }, 280);
    }

    const replayHeroBtn = document.getElementById("replay-opening-btn");
    const replayDrawerBtn = document.getElementById("drawer-replay-btn");
    const backTopBtn = document.getElementById("back-to-top-btn");

    if (replayHeroBtn) replayHeroBtn.addEventListener("click", replayOpening);
    if (replayDrawerBtn) replayDrawerBtn.addEventListener("click", replayOpening);
    if (backTopBtn) backTopBtn.addEventListener("click", replayOpening);

    // Event card buttons
    document.querySelectorAll(".open-event-modal").forEach((btn) => {
      btn.addEventListener("click", () => openEventModal(btn.dataset.event));
    });
    document.querySelectorAll(".add-ics-btn").forEach((btn) => {
      btn.addEventListener("click", () => downloadEventICS(btn.dataset.event));
    });
    const modalIcs = document.getElementById("modal-download-ics");
    if (modalIcs) {
      modalIcs.addEventListener("click", () => downloadEventICS(activeEventKey));
    }

    // Gallery frame clicks & keyboard activation
    document.querySelectorAll(".gallery-frame").forEach((fig) => {
      const idx = Number(fig.dataset.galleryIndex || 0);
      fig.addEventListener("click", () => openGalleryLightbox(idx));
      fig.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openGalleryLightbox(idx);
        }
      });
    });

    const lbPrev = document.getElementById("lb-prev");
    const lbNext = document.getElementById("lb-next");
    if (lbPrev) lbPrev.addEventListener("click", () => openGalleryLightbox(activeGalleryIndex - 1));
    if (lbNext) lbNext.addEventListener("click", () => openGalleryLightbox(activeGalleryIndex + 1));

    // Modal closing
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeAllModals);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllModals();
        setDrawer(false);
      }
      const galleryModal = document.getElementById("gallery-modal");
      if (galleryModal && !galleryModal.hidden) {
        if (e.key === "ArrowLeft") openGalleryLightbox(activeGalleryIndex - 1);
        if (e.key === "ArrowRight") openGalleryLightbox(activeGalleryIndex + 1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. BOOTSTRAP
     ------------------------------------------------------------------------ */
  function dismissPreloader() {
    const pre = document.getElementById("preloader");
    if (pre) pre.classList.add("is-done");
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (window.PichwaiArt) window.PichwaiArt.injectArtworks();
    if (window.PichwaiAudio) window.PichwaiAudio.init();
    if (window.PichwaiScene3D) window.PichwaiScene3D.init();
    if (window.PichwaiAnimations) window.PichwaiAnimations.init();

    initCountdown();
    initTravelTabs();
    initRSVP();
    initNavigationAndControls();

    // Smooth preloader resolution (starts 3D opening cleanly)
    setTimeout(dismissPreloader, 450);
  });

  window.addEventListener("load", () => {
    setTimeout(dismissPreloader, 250);
  });
})();
