/* ==========================================================
   Portofolio Achmad Haidar Wijaya – interaksi halaman
   ========================================================== */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  const getWrappedOffset = (i, curIdx, total) => {
    let diff = i - curIdx;
    const half = Math.floor(total / 2);
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
  };

  /* ---------- Data project (EDIT DI SINI) ---------- */
  const projects = [
    {
      tag: "Jaringan Komputer",
      title: "Topologi Jaringan Multi-Router & Switch",
      desc: "Simulasi topologi jaringan menggunakan tiga router (Router0, Router1, Router2), switch 2960-24TT, serta perangkat PC0–PC3 untuk menguji konektivitas antar segmen jaringan.",
      tech: ["Cisco Packet Tracer", "Router", "Switch 2960-24TT", "IP Addressing"],
      link: "#",
      img: "assets/img/topologi.jpg",
      a: "#1e3a8a",
      b: "#0ea5e9",
      label: "Simulasi topologi router, switch, dan PC"
    },
    {
      tag: "Aplikasi Web / Kasir",
      title: "Sistem Kasir TokoJayaAbadi",
      desc: "Aplikasi kasir transaksi baru dengan input nama pembeli, pilihan menu makanan dan minuman, kontrol jumlah item, perhitungan subtotal otomatis, indikator diskon, dan pratinjau struk.",
      tech: ["HTML", "CSS", "JavaScript", "POS / Kasir"],
      link: "#",
      img: "assets/img/kasir.jpg",
      a: "#065f46",
      b: "#10b981",
      label: "Antarmuka transaksi kasir dan struk pembayaran"
    },
    {
      tag: "Basis Data",
      title: "Database Rekam Medis Klinik",
      desc: "Perancangan basis data db_rekammedis_klinik di phpMyAdmin yang memuat tabel dokter, obat, pasien, pemeriksaan, resep_item, dan user lengkap dengan tipe data serta indeksnya.",
      tech: ["MySQL / MariaDB", "phpMyAdmin", "Database Design", "SQL"],
      link: "#",
      img: "assets/img/database.jpg",
      a: "#4338ca",
      b: "#6366f1",
      label: "Struktur tabel pemeriksaan pada db_rekammedis_klinik"
    },
    {
      tag: "Web Development",
      title: "Website Portofolio Pribadi",
      desc: "Perancangan antarmuka website portofolio siswa XI TJKT 1 SMKN 1 Blitar dengan navigasi responsif, mode terang/gelap, serta penyajian profil dan daftar karya.",
      tech: ["HTML", "CSS", "JavaScript", "UI Design"],
      link: "#",
      img: "assets/img/portofolio.png",
      a: "#3b82f6",
      b: "#8b5cf6",
      label: "Tampilan halaman utama portofolio Achmad Haidar"
    }
  ];

  /* ---------- Tahun footer ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Tema terang / gelap ---------- */
  const THEME_KEY = "haidar-theme";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) root.dataset.theme = saved;
  } catch (_) { /* penyimpanan tidak tersedia */ }

  $("#themeToggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
  });

  /* ---------- Animasi hujan salju pada latar belakang ---------- */
  const snowCanvas = $("#snowCanvas");
  if (snowCanvas && !reduceMotion) {
    const ctx = snowCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes = [];
    let windOffset = 0;

    const createFlake = (randomY = true) => {
      const size = 1.4 + Math.random() * 3.1;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12 - Math.random() * 30,
        r: size,
        speedY: 0.45 + size * 0.32 + Math.random() * 0.45,
        drift: 0.4 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + Math.random() * 0.55
      };
    };

    const rebuildFlakes = () => {
      const targetCount = Math.min(130, Math.max(40, Math.floor((width * height) / 14000)));
      flakes = Array.from({ length: targetCount }, () => createFlake(true));
    };

    const resizeSnow = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      snowCanvas.width = Math.floor(width * dpr);
      snowCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildFlakes();
    };

    resizeSnow();
    window.addEventListener("resize", resizeSnow, { passive: true });
    window.addEventListener("pointermove", e => {
      windOffset = ((e.clientX / Math.max(width, 1)) - 0.5) * 1.4;
    }, { passive: true });

    const drawSnow = () => {
      ctx.clearRect(0, 0, width, height);
      const isLight = root.dataset.theme === "light";

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.015 * f.drift;
        f.y += f.speedY;
        f.x += Math.sin(f.phase) * f.drift * 0.45 + windOffset * (f.r * 0.14);

        if (f.y > height + 14) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x > width + 14) f.x = -14;
        else if (f.x < -14) f.x = width + 14;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(37, 99, 235, ${(f.alpha * 0.45).toFixed(3)})`
          : `rgba(244, 246, 251, ${f.alpha.toFixed(3)})`;
        ctx.fill();
      }

      requestAnimationFrame(drawSnow);
    };

    requestAnimationFrame(drawSnow);
  }

  /* ---------- Menu mobile ---------- */
  const nav = $("#nav");
  const burger = $("#burger");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  $$("#navLinks a, .btn-hire").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }));

  /* ---------- Menu aktif & scroll reveal ---------- */
  const links = $$("#navLinks a");
  const linkFor = id => links.find(a => a.getAttribute("href") === "#" + id);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const link = linkFor(en.target.id);
      if (!link) return;
      links.forEach(a => a.classList.toggle("active", a === link));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  const revealObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-visible");
      obs.unobserve(en.target);
    });
  }, { threshold: 0.12 });

  $$("main > section").forEach(s => {
    spy.observe(s);
    if (reduceMotion) {
      s.classList.add("is-visible");
    } else {
      revealObs.observe(s);
    }
  });

  /* ---------- Efek parallax kartu teknologi di hero ---------- */
  const hero = $("#home");
  const tiles = $("#tiles");
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    hero.addEventListener("pointermove", e => {
      const r = hero.getBoundingClientRect();
      tiles.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5) * 36);
      tiles.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5) * 26);
    });
    hero.addEventListener("pointerleave", () => {
      tiles.style.setProperty("--px", 0);
      tiles.style.setProperty("--py", 0);
    });
  }

  /* ---------- Reveal foto kedua saat ditekan dan digeser ---------- */
  const heroPhoto = $("#heroPhoto");
  if (heroPhoto) {
    let isDown = false;

    const setPos = (clientX, clientY) => {
      const rect = heroPhoto.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;
      heroPhoto.style.setProperty("--rx", `${Math.max(0, Math.min(100, x)).toFixed(2)}%`);
      heroPhoto.style.setProperty("--ry", `${Math.max(0, Math.min(100, y)).toFixed(2)}%`);
    };

    heroPhoto.addEventListener("pointerdown", e => {
      isDown = true;
      heroPhoto.setPointerCapture(e.pointerId);
      setPos(e.clientX, e.clientY);
      heroPhoto.classList.add("is-pressing");
    });

    heroPhoto.addEventListener("pointermove", e => {
      if (!isDown) return;
      setPos(e.clientX, e.clientY);
    });

    const release = () => {
      if (!isDown) return;
      isDown = false;
      heroPhoto.classList.remove("is-pressing");
    };

    heroPhoto.addEventListener("pointerup", release);
    heroPhoto.addEventListener("pointercancel", release);
  }

  /* ---------- Efek mengetik pada judul ---------- */
  const activeTimers = new WeakMap();
  function typeText(el, onDone) {
    const text = el.dataset.type || "";
    const heading = el.closest("h1, h2, h3");
    if (heading && el.parentElement === heading) {
      heading.setAttribute("aria-label", heading.textContent.trim() || text);
    } else if (el.tagName === "H2") {
      el.setAttribute("aria-label", text);
    }

    $$("[data-type]", el.parentElement).forEach(s => {
      if (s !== el) s.classList.remove("caret");
    });
    el.classList.add("caret");

    const prevTimer = activeTimers.get(el);
    if (prevTimer) clearTimeout(prevTimer);

    if (reduceMotion) {
      el.textContent = text;
      if (typeof onDone === "function") onDone();
      return;
    }

    let i = 0;
    el.textContent = "";
    const tick = () => {
      el.textContent = text.slice(0, ++i);
      if (i < text.length) {
        activeTimers.set(el, setTimeout(tick, 34));
      } else if (typeof onDone === "function") {
        onDone();
      }
    };
    tick();
  }

  const typer = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const target = en.target;
      obs.unobserve(target);

      const parent = target.parentElement;
      const siblings = parent ? $$("[data-type]", parent) : [];
      const idx = siblings.indexOf(target);

      if (idx > 0 && siblings[idx - 1].dataset.queued !== "1") {
        return;
      }

      const customDelay = Number(target.dataset.delay || 0);
      const runChain = () => {
        const nextEl = siblings[idx + 1];
        if (nextEl) {
          nextEl.dataset.queued = "1";
          obs.unobserve(nextEl);
          setTimeout(() => typeText(nextEl, () => {
            if (siblings[idx + 2]) typeText(siblings[idx + 2]);
          }), Math.min(customDelay, 300));
        }
      };

      setTimeout(() => typeText(target, runChain), idx === 0 ? 0 : customDelay);
    });
  }, { threshold: 0.5 });
  $$("[data-type]").forEach(el => typer.observe(el));

  /* ---------- Hitung naik angka statistik ---------- */
  const counter = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      obs.unobserve(en.target);
      const el = en.target, end = Number(el.dataset.count);
      if (reduceMotion) { el.textContent = String(end); return; }
      let n = 0;
      const t = setInterval(() => {
        el.textContent = String(++n);
        if (n >= end) clearInterval(t);
      }, 280);
    });
  }, { threshold: 1 });
  $$("[data-count]").forEach(el => counter.observe(el));

  /* ---------- Carousel project coverflow & modal detail ---------- */
  const stage = $("#stage");
  const card = $("#projCard");
  const dotsBox = $("#pDots");
  const pLink = $("#pLink");
  const projModal = $("#projModal");
  const pmClose = $("#pmClose");
  let cur = 0;
  let lastModalFocus = null;

  stage.innerHTML = projects.map((p, i) => `
    <div class="shot" data-i="${i}">
      <div class="mock-bar"><i></i><i></i><i></i><b>${p.title}</b><em>ACTIVE</em></div>
      <div class="mock-body mock-photo" style="--a:${p.a};--b:${p.b}">
        <img src="${p.img}" alt="${p.label}" loading="lazy" />
        <span class="mock-foot">${p.label}</span>
      </div>
    </div>`).join("");
  const shots = $$(".shot", stage);

  dotsBox.innerHTML = projects.map((_, i) => `<button type="button" aria-label="Buka project ${i + 1}"></button>`).join("");
  const dots = $$("button", dotsBox);

  function render(animate = true) {
    const p = projects[cur];
    shots.forEach((s, i) => {
      const off = getWrappedOffset(i, cur, projects.length);
      s.dataset.offset = String(off);
    });
    dots.forEach((d, i) => d.classList.toggle("on", i === cur));
    $("#pCount").textContent = `${String(cur + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
    $("#pTag").textContent = p.tag;
    $("#pTitle").textContent = p.title;
    $("#pDesc").textContent = p.desc;
    pLink.href = p.link;
    const tech = $("#pTech");
    tech.innerHTML = "";
    p.tech.forEach(t => { const li = document.createElement("li"); li.textContent = t; tech.appendChild(li); });
    if (animate && !reduceMotion) {
      card.classList.remove("swap"); void card.offsetWidth; card.classList.add("swap");
    }
  }
  const go = i => { cur = (i + projects.length) % projects.length; render(); };
  $("#pPrev").addEventListener("click", () => go(cur - 1));
  $("#pNext").addEventListener("click", () => go(cur + 1));
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  shots.forEach((s, i) => s.addEventListener("click", () => {
    if (i === cur) openProjModal();
    else go(i);
  }));

  let startX = null;
  stage.addEventListener("pointerdown", e => { startX = e.clientX; });
  stage.addEventListener("pointerup", e => {
    if (startX === null) return;
    const dx = e.clientX - startX; startX = null;
    if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
  });
  render(false);

  const openProjModal = () => {
    if (!projModal) return;
    const p = projects[cur];
    lastModalFocus = document.activeElement;
    const pmImg = $("#pmImg");
    if (pmImg) {
      pmImg.src = p.img;
      pmImg.alt = p.title;
    }
    $("#pmTag").textContent = p.tag;
    $("#pmTitle").textContent = p.title;
    $("#pmDesc").textContent = p.desc;
    $("#pmLabel").textContent = p.label;
    const pmTech = $("#pmTech");
    pmTech.innerHTML = "";
    p.tech.forEach(t => {
      const li = document.createElement("li");
      li.textContent = t;
      pmTech.appendChild(li);
    });
    projModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (pmClose) pmClose.focus();
  };

  const closeProjModal = () => {
    if (!projModal) return;
    projModal.hidden = true;
    document.body.style.overflow = "";
    if (lastModalFocus) lastModalFocus.focus();
  };

  if (pLink && projModal) {
    pLink.addEventListener("click", e => {
      if (pLink.getAttribute("href") === "#") {
        e.preventDefault();
        openProjModal();
      }
    });
  }
  if (pmClose) pmClose.addEventListener("click", closeProjModal);
  if (projModal) {
    projModal.addEventListener("click", e => {
      if (e.target === projModal) closeProjModal();
    });
  }

  /* ---------- Detail teknologi (What I Can Do) ---------- */
  const info = $("#toolInfo");
  const defaultInfo = info.textContent;
  const showTool = btn => {
    $$(".tool").forEach(t => t.classList.toggle("on", t === btn));
    info.innerHTML = "";
    const b = document.createElement("b"); b.textContent = btn.dataset.name;
    info.append(b, btn.dataset.info);
  };
  $$(".tool").forEach(btn => {
    ["mouseenter", "focus", "click"].forEach(ev => btn.addEventListener(ev, () => showTool(btn)));
  });
  $("#toolGrid").addEventListener("mouseleave", () => {
    $$(".tool").forEach(t => t.classList.remove("on"));
    info.textContent = defaultInfo;
  });

  /* ---------- Lightbox sertifikat ---------- */
  const lb = $("#lightbox"), lbMedia = $("#lbMedia"), lbCap = $("#lbCap");
  let lastFocus = null;
  let activeLbIndex = -1;
  let certsData = [];

  const stepLb = dir => {
    if (!certsData.length) return;
    activeLbIndex = (activeLbIndex + dir + certsData.length) % certsData.length;
    const item = certsData[activeLbIndex];
    lbMedia.innerHTML = `<div class="ph" style="padding-top:0;height:min(70vh,520px);background:#fff"><img src="${item.img}" alt="${item.title}" style="object-fit:contain;background:#fff" /></div>`;
    lbCap.textContent = `${item.title} – ${item.sub}`;
  };

  const closeLb = () => {
    lb.hidden = true;
    activeLbIndex = -1;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };

  $("#lbClose").addEventListener("click", closeLb);
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });

  /* ---------- Carousel tumpukan Achievement & Certificates ---------- */
  const certStack = $("#certStack");
  if (certStack) {
    certsData = [
      {
        tag: "Sertifikat Kompetensi",
        img: "assets/img/sertif-4.jpg",
        title: "Kompeten – KKNI Level II TKJ",
        sub: "Uji Kompetensi Keahlian SMKN 1 Blitar (2026)"
      },
      {
        tag: "Piagam Penghargaan",
        img: "assets/img/sertif-1.jpg",
        title: "Juara III Putra – Siswa Prestasi",
        sub: "KKKS Kec. Wlingi, Kab. Blitar (2021)"
      },
      {
        tag: "Piagam Penghargaan",
        img: "assets/img/sertif-2.jpg",
        title: "Juara I – Cerdas Cermat PAI",
        sub: "KKG PAI Kec. Wlingi, Kab. Blitar (2021)"
      },
      {
        tag: "Piagam Penghargaan",
        img: "assets/img/sertif-3.jpg",
        title: "Juara 3 Putra (Kategori SMP)",
        sub: "PERBASI CUP Kab. Blitar (2023)"
      }
    ];

    let cCur = 0;
    const certCard = $("#certCard");
    const cTag = $("#cTag");
    const cTitle = $("#cTitle");
    const cSub = $("#cSub");

    certStack.innerHTML = certsData.map((c, i) => `
      <button class="cert-slide" type="button" data-i="${i}" aria-label="${c.title} – ${c.sub}">
        <img src="${c.img}" alt="${c.title}" loading="lazy" />
      </button>
    `).join("");

    const cSlides = $$(".cert-slide", certStack);
    const cCount = $("#cCount");

    const renderCerts = (animate = true) => {
      const item = certsData[cCur];
      cSlides.forEach((slide, i) => {
        const off = getWrappedOffset(i, cCur, certsData.length);
        slide.dataset.offset = String(off);
        slide.tabIndex = off === 0 ? 0 : -1;
      });
      if (cCount) {
        cCount.textContent = `${String(cCur + 1).padStart(2, "0")} / ${String(certsData.length).padStart(2, "0")}`;
      }
      if (cTag) cTag.textContent = item.tag;
      if (cTitle) cTitle.textContent = item.title;
      if (cSub) cSub.textContent = item.sub;
      if (animate && !reduceMotion && certCard) {
        certCard.classList.remove("swap");
        void certCard.offsetWidth;
        certCard.classList.add("swap");
      }
    };

    const goCert = i => {
      cCur = (i + certsData.length) % certsData.length;
      renderCerts(true);
    };

    const cPrev = $("#cPrev");
    const cNext = $("#cNext");
    if (cPrev) cPrev.addEventListener("click", () => goCert(cCur - 1));
    if (cNext) cNext.addEventListener("click", () => goCert(cCur + 1));

    cSlides.forEach((slide, i) => {
      slide.addEventListener("click", () => {
        if (i === cCur && lb && lbMedia && lbCap) {
          lastFocus = slide;
          activeLbIndex = i;
          const item = certsData[i];
          lbMedia.innerHTML = `<div class="ph" style="padding-top:0;height:min(70vh,520px);background:#fff"><img src="${item.img}" alt="${item.title}" style="object-fit:contain;background:#fff" /></div>`;
          lbCap.textContent = `${item.title} – ${item.sub}`;
          lb.hidden = false;
          document.body.style.overflow = "hidden";
          $("#lbClose").focus();
        } else {
          goCert(i);
        }
      });
    });

    let cStartX = null;
    certStack.addEventListener("pointerdown", e => {
      cStartX = e.clientX;
    });
    certStack.addEventListener("pointerup", e => {
      if (cStartX === null) return;
      const dx = e.clientX - cStartX;
      cStartX = null;
      if (Math.abs(dx) > 45) goCert(cCur + (dx < 0 ? 1 : -1));
    });

    renderCerts(false);
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (!lb.hidden) closeLb();
      else if (projModal && !projModal.hidden) closeProjModal();
    } else if (!lb.hidden) {
      if (e.key === "ArrowRight") stepLb(1);
      else if (e.key === "ArrowLeft") stepLb(-1);
    }
  });
})();