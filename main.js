(() => {
  const products = {
    1: {
      ref: "REF. NX-101",
      title: "NEXORA I — Dress",
      desc: "A 38.5 mm dress watch in brushed 18k gold. Matte black lacquer dial with applied gold baton markers and manual winding.",
      mov: "Caliber NX-01 Manual",
      case: "18k 3N Yellow Gold",
      dim: "38.5 mm × 8.8 mm",
      pr: "72 Hours",
      price: "$43,500 USD",
      img: "images/watch1_detail.jpg",
    },
    2: {
      ref: "REF. NX-204",
      title: "NEXORA II — Chronograph",
      desc: "A single-pusher chronograph in dark treated steel. Three gold-accented subdials and an integrated case profile.",
      mov: "Caliber NX-02 Column Wheel",
      case: "DLC-treated Steel",
      dim: "41 mm × 13.2 mm",
      pr: "55 Hours",
      price: "$62,000 USD",
      img: "images/watch2.jpg",
    },
    3: {
      ref: "REF. NX-309",
      title: "NEXORA III — Automatic",
      desc: "Slim automatic with micro-rotor winding. Designed for continuous wear under a cuff with balanced mass on the wrist.",
      mov: "Caliber NX-03 Micro-Rotor",
      case: "18k Rose Gold",
      dim: "39 mm × 9.4 mm",
      pr: "48 Hours",
      price: "$51,000 USD",
      img: "images/watch3.jpg",
    },
  };

  // Loader
  window.addEventListener("load", () => {
    setTimeout(() => {
      document.getElementById("loader")?.classList.add("hide");
    }, 1600);
  });

  // Nav scroll state
  const nav = document.querySelector(".nav");
  const onScrollNav = () => {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  // Hero disassembly driven by scroll
  const hero = document.getElementById("hero");
  const photo = document.getElementById("heroPhoto");
  const svg = document.querySelector(".watch-svg");
  const heroCopy = document.getElementById("heroCopy");
  const parts = document.querySelectorAll(".watch-svg .part");

  const updateDisassembly = () => {
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const total = hero.offsetHeight - window.innerHeight;
    const scrolled = Math.min(Math.max(-rect.top, 0), total);
    const progress = total > 0 ? scrolled / total : 0;

    // 0–0.18: solid photo
    // 0.18–0.35: crossfade to SVG assembled
    // 0.35–0.95: explode parts
    // 0.95–1: hold

    if (progress < 0.18) {
      photo?.classList.remove("fade");
      svg?.classList.remove("active");
      heroCopy?.classList.remove("dim");
      parts.forEach((p) => {
        p.style.transform = "translate(0px, 0px) rotate(0deg)";
      });
    } else if (progress < 0.35) {
      const t = (progress - 0.18) / 0.17;
      photo?.classList.toggle("fade", t > 0.45);
      svg?.classList.add("active");
      if (svg) svg.style.opacity = String(Math.min(1, t * 1.4));
      heroCopy?.classList.toggle("dim", t > 0.3);
      parts.forEach((p) => {
        p.style.transform = "translate(0px, 0px) rotate(0deg)";
      });
    } else {
      photo?.classList.add("fade");
      svg?.classList.add("active");
      if (svg) svg.style.opacity = "1";
      heroCopy?.classList.add("dim");
      const t = Math.min(1, (progress - 0.35) / 0.6);
      // ease-out
      const e = 1 - Math.pow(1 - t, 2);
      parts.forEach((p) => {
        const dx = parseFloat(p.dataset.dx || "0") * e;
        const dy = parseFloat(p.dataset.dy || "0") * e;
        const rot = parseFloat(p.dataset.rot || "0") * e;
        p.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg)`;
      });
    }
  };

  window.addEventListener("scroll", updateDisassembly, { passive: true });
  window.addEventListener("resize", updateDisassembly);
  updateDisassembly();

  // Modal
  const modal = document.getElementById("productModal");
  const openProduct = (id) => {
    const data = products[id];
    if (!data || !modal) return;
    document.getElementById("modalRef").textContent = data.ref;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalDesc").textContent = data.desc;
    document.getElementById("modalMov").textContent = data.mov;
    document.getElementById("modalCase").textContent = data.case;
    document.getElementById("modalDim").textContent = data.dim;
    document.getElementById("modalPr").textContent = data.pr;
    document.getElementById("modalPrice").textContent = data.price;
    document.getElementById("modalImg").src = data.img;
    document.getElementById("modalImg").alt = data.title;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", () => openProduct(card.dataset.product));
  });

  modal?.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // Book button feedback
  document.getElementById("bookBtn")?.addEventListener("click", (e) => {
    const btn = e.currentTarget;
    const prev = btn.textContent;
    btn.textContent = "REQUEST RECEIVED";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = prev;
      btn.disabled = false;
    }, 2400);
  });
})();
