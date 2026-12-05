// ===== AQUÍ CAMBIAS TUS DATOS =====
// 1) WhatsApp: código de Chile 56 + tu número, sin espacios ni +
const WA = "https://wa.me/569XXXXXXXX";

// 2) Precio del Pack NFC principal (ej: "$14.990"). Vacío = "Consultar precio"
const PRECIO = "";

// 3) Catálogo de productos: edita precios, fotos o quita los que no uses aún
const PRODUCTOS = [
  {
    id: "placa-mostrador",
    nombre: "Placa NFC Mostrador",
    desc: "Placa impresa en 3D con PLA y chip NTAG215 grabado con tu enlace directo.",
    precio: "Consultar precio",
    foto: "img/placa.jpg",
    estado: "Disponible",
    personalizable: true,
    specs: [
      ["Material", "PLA de origen vegetal, impreso en 3D"],
      ["Chip", "NFC NTAG215 (sin batería)"],
      ["Compatibilidad", "iPhone y Android sin apps"],
      ["Uso recomendado", "Interior / mostrador (evitar sol directo)"],
      ["Fabricación", "Viña del Mar, Chile"]
    ],
    wa: "Hola, quiero cotizar la Placa NFC Mostrador"
  },
  {
    id: "pack-nfc",
    nombre: "Pack NFC · Placa + Página",
    desc: "Placa personalizada + página web lista con carta/servicios, horarios, ubicación y WhatsApp.",
    precio: "Consultar precio",
    foto: "img/color-morado.jpg",
    estado: "Más pedido",
    personalizable: true,
    specs: [
      ["Incluye", "Placa NFC física + Página web a medida"],
      ["Actualizaciones", "Editas precios o links sin cambiar la placa"],
      ["Chip", "NFC NTAG215 grabado y probado"],
      ["Envíos", "Despacho a todo Chile"],
      ["Fabricación", "Viña del Mar, Chile"]
    ],
    wa: "Hola, quiero información sobre el Pack NFC (Placa + Página)"
  },
  {
    id: "stickers-llaveros",
    nombre: "Stickers y Llaveros NFC",
    desc: "Formato compacto para mesas, credenciales o entrega directa a tus clientes.",
    precio: "Próximamente",
    foto: "",
    estado: "Próximamente",
    personalizable: false,
    specs: [
      ["Formato", "Compacto para mesas o llavero"],
      ["Chip", "NFC NTAG215"],
      ["Estado", "En preparación"]
    ],
    wa: "Hola, avísame cuando estén disponibles los Stickers y Llaveros NFC"
  }
];

// 4) Colores disponibles (coinciden con tus fotos en img/ y el diseñador 3D)
const COLORES = [
  ["Negro", "#2d2f31", "img/color-negro.jpg"],
  ["Blanco", "#e7e4df", "img/color-blanco.jpg"],
  ["Morado", "#6c468f", "img/color-morado.jpg"],
  ["Azul", "#2f4b8a", "img/color-azul.jpg"],
  ["Celeste", "#7dafd5", "img/color-celeste.jpg"],
  ["Verde menta", "#94cda6", "img/color-verde-menta.jpg"],
  ["Naranja", "#dc6104", "img/color-naranja.jpg"],
  ["Rojo", "#bf292a", "img/color-rojo.jpg"]
];

// 5) Opciones de grabado para la tapa en el diseñador 3D
const DISENOS_TAPA = [
  { id: "menu", nombre: "Menú", titulo: "MENU", sub: "TAP HERE" },
  { id: "contacto", nombre: "Contacto", titulo: "CONTACTO", sub: "ACERCA TU CELULAR" },
  { id: "wifi", nombre: "WiFi", titulo: "WIFI", sub: "CONÉCTATE AQUÍ" },
  { id: "instagram", nombre: "Instagram", titulo: "INSTAGRAM", sub: "SÍGUENOS" },
  { id: "resenas", nombre: "Reseñas", titulo: "RESEÑAS", sub: "CALIFÍCANOS" },
  { id: "reservas", nombre: "Reservas", titulo: "RESERVAS", sub: "AGENDA AQUÍ" },
  { id: "custom", nombre: "Personalizado", titulo: "TU MARCA", sub: "TAP HERE" }
];
// =========================================

document.querySelectorAll("[data-wa]").forEach(a => {
  a.href = WA + "?text=" + encodeURIComponent(a.dataset.wa);
});

document.querySelectorAll("[data-precio]").forEach(el => {
  if (PRECIO) el.textContent = PRECIO;
});

// ===== NAVEGACIÓN POR VISTAS CON TRANSICIÓN TIPO TUK =====
const vistas = {
  inicio: document.getElementById("vista-inicio"),
  catalogo: document.getElementById("vista-catalogo"),
  detalle: document.getElementById("vista-detalle"),
  disena: document.getElementById("vista-disena")
};

function cambiarVista(nombre, ancla) {
  if (!vistas[nombre]) return;
  Object.entries(vistas).forEach(([k, el]) => {
    el.classList.toggle("activa", k === nombre);
  });

  const vistaMenu = nombre === "detalle" ? "catalogo" : nombre;
  document.querySelectorAll("[data-vista]").forEach(el => {
    const esAncla = Boolean(el.dataset.ancla);
    el.classList.toggle("activo", !esAncla && el.dataset.vista === vistaMenu);
  });

  if (ancla) {
    requestAnimationFrame(() => {
      const target = document.querySelector(ancla);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (nombre === "disena") {
    requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
  }
}

document.addEventListener("click", e => {
  const trigger = e.target.closest("[data-vista]");
  if (!trigger) return;
  e.preventDefault();
  cambiarVista(trigger.dataset.vista, trigger.dataset.ancla || "");
});

// ===== RENDER DEL CATÁLOGO Y DETALLE DE PRODUCTO =====
const gridCat = document.getElementById("catalogoGrid");
const detalleCont = document.getElementById("detalleContenido");
const btnVolver = document.getElementById("btnVolverCatalogo");

function abrirDetalle(prod) {
  if (!detalleCont) return;
  const imgHtml = prod.foto
    ? `<img src="${prod.foto}" alt="${prod.nombre}" onerror="this.remove()">`
    : `<span style="color:var(--suave);font-weight:800;letter-spacing:2px;">NOTNAME NFC</span>`;
  const specsHtml = (prod.specs || [])
    .map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`)
    .join("");
  const btnDisena = prod.personalizable
    ? `<button class="btn ghost" type="button" data-vista="disena">Elegir colores en 3D</button>`
    : "";

  detalleCont.innerHTML = `
    <div class="detalle-foto">${imgHtml}</div>
    <div class="detalle-info">
      <span class="kicker">${prod.estado}</span>
      <h1>${prod.nombre}</h1>
      <p class="detalle-desc">${prod.desc}</p>
      <div class="detalle-precio">${prod.precio}</div>
      <ul class="specs">${specsHtml}</ul>
      <div class="acciones">
        <a class="btn" href="${WA}?text=${encodeURIComponent(prod.wa)}">${prod.estado === "Próximamente" ? "Avísame por WhatsApp" : "Pedir por WhatsApp"}</a>
        ${btnDisena}
      </div>
      <p class="nota">Coordinamos el link a grabar, pago y envío a todo Chile por WhatsApp.</p>
    </div>`;
  cambiarVista("detalle");
}

if (btnVolver) {
  btnVolver.addEventListener("click", () => cambiarVista("catalogo"));
}

if (gridCat) {
  PRODUCTOS.forEach(p => {
    const card = document.createElement("article");
    card.className = "prod-card";
    const imgHtml = p.foto
      ? `<img src="${p.foto}" alt="${p.nombre}" onerror="this.remove()">`
      : `<span style="color:var(--suave);font-weight:700;letter-spacing:2px;font-size:.82rem;">NOTNAME NFC</span>`;
    card.innerHTML = `
      <div class="prod-media">
        ${p.estado ? `<span class="prod-badge">${p.estado}</span>` : ""}
        ${imgHtml}
      </div>
      <div class="prod-body">
        <h3>${p.nombre}</h3>
        <p>${p.desc}</p>
        <div class="prod-precio">${p.precio}</div>
        <div class="prod-acciones">
          <button class="btn small" type="button" data-detalle="${p.id}">Ver detalles</button>
          <a class="btn ghost small" href="${WA}?text=${encodeURIComponent(p.wa)}">${p.estado === "Próximamente" ? "Avísame" : "Pedir"}</a>
        </div>
      </div>`;

    card.querySelector(".prod-media").addEventListener("click", () => abrirDetalle(p));
    card.querySelector("[data-detalle]").addEventListener("click", () => abrirDetalle(p));
    gridCat.append(card);
  });
}

const galColores = document.getElementById("galeriaColores");
if (galColores) {
  COLORES.forEach(([nombre, hex, foto]) => {
    const fig = document.createElement("figure");
    fig.className = "color-item";
    fig.innerHTML = `
      <img src="${foto}" alt="Placa NFC ${nombre}" onerror="this.parentElement.remove()">
      <figcaption><span>${nombre}</span><span class="color-dot" style="background:${hex}"></span></figcaption>`;
    galColores.append(fig);
  });
}

// ===== ANIMACIÓN SCROLL HERO MÁS LENTA Y CONTROLADA =====
(function () {
  const wrap = document.getElementById("heroScroll");
  const phone = document.getElementById("iphoneHero");
  const placa = document.getElementById("placaHero");
  if (!wrap || !phone || !placa) return;

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function actualizarHero() {
    const rect = wrap.getBoundingClientRect();
    const total = Math.max(1, rect.height - window.innerHeight);
    const p = clamp(-rect.top / total, 0, 1);

    // Empieza a subir después de bajar un tramo (p > 0.14) y recorre despacio hasta p = 0.90
    const t = clamp((p - 0.14) / 0.76, 0, 1);
    const ease = t * t * (3 - 2 * t);

    const tx = 48 - 26 * ease;
    const ty = 220 - 185 * ease;
    const rot = -15 + 7 * ease;
    const sc = 0.88 + 0.12 * ease;

    phone.style.opacity = clamp(ease * 1.15, 0, 1).toFixed(3);
    phone.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${rot.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
    // El aviso NFC aparece recién cuando el celular ya llegó arriba junto a la placa
    phone.classList.toggle("notified", ease > 0.84);

    placa.style.transform = `scale(${(1 - 0.05 * ease).toFixed(3)}) translateY(${(-8 * ease).toFixed(1)}px)`;
  }

  window.addEventListener("scroll", actualizarHero, { passive: true });
  window.addEventListener("resize", actualizarHero);
  actualizarHero();
})();

// ===== DISEÑADOR 3D =====
(function () {
  const cv = document.getElementById("visor");
  if (!cv || !cv.getContext || !COLORES.length) return;
  const ctx = cv.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rgbDe = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));

  let iBase = 0, iTapa = Math.min(2, COLORES.length - 1), iDiseno = 0;
  let textoPersonalizado = "";
  let yaw = -0.55, pitch = 0.9;
  let cierre = 0, objetivo = 0;
  let auto = !reduce, arrastrando = false, visible = true, raf = 0, last = 0;
  let W = 0, H = 0, dpr = 1;
  const col = { base: rgbDe(COLORES[iBase][1]), tapa: rgbDe(COLORES[iTapa][1]) };

  const N = 6, S = 2.0, R = 0.30, RIM = 0.08, FLOOR = 0.10, TOP = 0.22, LID = 1.80, LR = 0.24, LT = 0.09;

  function rr(w, r, n) {
    const h = w / 2, pts = [];
    [[h - r, h - r, 0], [-h + r, h - r, 90], [-h + r, -h + r, 180], [h - r, -h + r, 270]].forEach(([cx, cy, a0]) => {
      for (let i = 0; i <= n; i++) {
        const a = (a0 + 90 * i / n) * Math.PI / 180;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
    });
    return pts;
  }

  function paredes(poly, z0, z1, signo, tag) {
    return poly.map((a, i) => {
      const b = poly[(i + 1) % poly.length], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
      return { tag, p: [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], n: [signo * dy / l, -signo * dx / l, 0] };
    });
  }

  const P = rr(S, R, N), Q = rr(S - 2 * RIM, R - RIM, N), L = rr(LID, LR, N);
  const piso = { tag: "base", p: Q.map(q => [q[0], q[1], FLOOR]), n: [0, 0, 1] };
  const tapaTop = { tag: "tapa", p: L.map(q => [q[0], q[1], LT]), n: [0, 0, 1] };
  const bandeja = [...paredes(P, 0, TOP, 1, "base"), ...paredes(Q, FLOOR, TOP, -1, "base"), piso];

  P.forEach((a, i) => {
    const j = (i + 1) % P.length, b = P[j], c = Q[j], d = Q[i];
    bandeja.push({ tag: "base", p: [[a[0], a[1], TOP], [b[0], b[1], TOP], [c[0], c[1], TOP], [d[0], d[1], TOP]], n: [0, 0, 1] });
  });

  const tapa = [...paredes(L, 0, LT, 1, "tapa"), tapaTop];
  const trazar = pts => { ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); };

  piso.decal = (to, ppu) => {
    const cx = -0.12, cy = -0.22, z = FLOOR + 0.004;
    const circ = (r, n) => Array.from({ length: n }, (_, i) => { const a = i * 2 * Math.PI / n; return to(cx + r * Math.cos(a), cy + r * Math.sin(a), z); });
    trazar(circ(0.31, 40)); ctx.closePath(); ctx.fillStyle = "#dedcd8"; ctx.fill();
    ctx.strokeStyle = "#8f8d89"; ctx.lineWidth = Math.max(0.6, ppu * 0.009);
    [0.25, 0.20, 0.15, 0.10].forEach(r => { trazar(circ(r, 40)); ctx.closePath(); ctx.stroke(); });
    trazar([[-0.035, -0.035], [0.035, -0.035], [0.035, 0.035], [-0.035, 0.035]].map(([dx, dy]) => to(cx + dx, cy + dy, z)));
    ctx.closePath(); ctx.fillStyle = "#4a4845"; ctx.fill();
  };

  tapaTop.decal = (to, ppu) => {
    const z = LT + 0.003, c = col.tapa, oscuro = (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) < 120;
    const tinta = oscuro ? "rgba(255,255,255,.78)" : "rgba(15,15,15,.72)";
    const tintaSuave = oscuro ? "rgba(255,255,255,.45)" : "rgba(15,15,15,.45)";
    ctx.strokeStyle = tintaSuave;
    ctx.lineWidth = Math.max(0.8, ppu * 0.02); ctx.lineCap = "round"; ctx.lineJoin = "round";

    const ov = Array.from({ length: 40 }, (_, i) => { const a = i * 2 * Math.PI / 40; return to(0.18 + 0.42 * Math.cos(a), -0.44 + 0.24 * Math.sin(a), z); });
    trazar(ov); ctx.closePath(); ctx.stroke();
    [0.09, 0.16, 0.23].forEach(r => {
      trazar(Array.from({ length: 9 }, (_, i) => { const a = (-45 + 90 * i / 8) * Math.PI / 180; return to(-0.04 + r * Math.cos(a), -0.44 + r * Math.sin(a), z); }));
      ctx.stroke();
    });

    const dis = DISENOS_TAPA[iDiseno] || DISENOS_TAPA[0];
    const titulo = dis.id === "custom" ? (textoPersonalizado.trim().toUpperCase() || "TU MARCA") : dis.titulo;
    const o = to(0, 0.22, z), vx = to(0.5, 0.22, z), vy = to(0, 0.72, z);
    const ux = [(vx[0] - o[0]) / 0.5, (vx[1] - o[1]) / 0.5];
    const uy = [(vy[0] - o[0]) / 0.5, (vy[1] - o[1]) / 0.5];

    ctx.save();
    ctx.transform(ux[0], ux[1], -uy[0], -uy[1], o[0], o[1]);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = tinta;
    const size = titulo.length > 9 ? 0.22 : (titulo.length > 6 ? 0.27 : 0.34);
    ctx.font = `800 ${size}px system-ui, -apple-system, sans-serif`;
    ctx.fillText(titulo, 0, -0.02, 1.45);

    ctx.fillStyle = tintaSuave;
    ctx.font = "700 0.085px system-ui, -apple-system, sans-serif";
    ctx.fillText(dis.sub, 0, 0.22, 1.45);
    ctx.restore();
  };

  const norm = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
  const LUZ1 = norm([-0.5, -0.35, 0.8]), LUZ2 = norm([0.6, 0.5, 0.2]);
  const tono = (rgb, k) => "rgb(" + rgb.map(c => clamp(Math.round(c * k + 8), 0, 255)).join(",") + ")";

  function dibujar() {
    if (!W) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const e = cierre * cierre * (3 - 2 * cierre);
    const cs = Math.cos(yaw), sn = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const cxw = lerp(1.05, 0, e), cyw = lerp(0.18, 0, e), D = 16;
    const ppu = Math.min(W, H * 1.3) / lerp(5.8, 4.4, e);
    const proj = (x, y, z) => {
      x -= cxw; y -= cyw;
      const xr = x * cs - y * sn, yr = x * sn + y * cs;
      const X = xr, Y = yr * sp + z * cp, Z = -yr * cp + z * sp, s = D / (D - Z);
      return [W / 2 + X * s * ppu, H * 0.56 - Y * s * ppu, X, Y, Z];
    };

    const arcoZ = Math.sin(Math.PI * e) * 0.85;
    const objetos = [
      { caras: bandeja, ox: 0, oy: 0, oz: 0, a: 0, poly: P },
      {
        caras: tapa,
        ox: lerp(2.25, 0, e),
        oy: lerp(0.35, 0, e),
        oz: lerp(0, FLOOR, e) + arcoZ,
        a: lerp(0.38, 0, e),
        poly: L
      }
    ];

    const BIG = 5000;
    ctx.save();
    ctx.shadowColor = "rgba(40,32,24,.5)"; ctx.shadowBlur = Math.max(10, ppu * 0.16) * dpr; ctx.shadowOffsetX = BIG * dpr;
    ctx.fillStyle = "#000"; ctx.beginPath();
    objetos.forEach(o => {
      const ca = Math.cos(o.a), sa = Math.sin(o.a);
      o.poly.forEach((v, i) => {
        const q = proj(v[0] * ca - v[1] * sa + o.ox + 0.14, v[0] * sa + v[1] * ca + o.oy + 0.10, 0);
        i ? ctx.lineTo(q[0] - BIG, q[1]) : ctx.moveTo(q[0] - BIG, q[1]);
      });
      ctx.closePath();
    });
    ctx.fill(); ctx.restore();

    const lista = [];
    objetos.forEach(o => {
      const ca = Math.cos(o.a), sa = Math.sin(o.a);
      const to = (lx, ly, lz) => proj(lx * ca - ly * sa + o.ox, lx * sa + ly * ca + o.oy, lz + o.oz);
      o.caras.forEach(f => {
        const pts = f.p.map(v => to(v[0], v[1], v[2]));
        const nx = f.n[0] * ca - f.n[1] * sa, ny = f.n[0] * sa + f.n[1] * ca, nz = f.n[2];
        const nyr = nx * sn + ny * cs, NX = nx * cs - ny * sn, NY = nyr * sp + nz * cp, NZ = -nyr * cp + nz * sp;
        const v0 = pts[0];
        if (NX * -v0[2] + NY * -v0[3] + NZ * (D - v0[4]) <= 0) return;
        const k = 0.5 + 0.5 * Math.max(0, nx * LUZ1[0] + ny * LUZ1[1] + nz * LUZ1[2]) + 0.15 * Math.max(0, nx * LUZ2[0] + ny * LUZ2[1] + nz * LUZ2[2]);
        const biasZ = (o.oz > TOP && f.tag === "tapa") ? 0.35 : 0;
        lista.push({ z: (pts.reduce((t, q) => t + q[4], 0) / pts.length) + biasZ, pts, c: tono(col[f.tag], k), f, to });
      });
    });
    lista.sort((a, b) => a.z - b.z);
    ctx.lineJoin = "round";
    lista.forEach(it => {
      trazar(it.pts); ctx.closePath();
      ctx.fillStyle = it.c; ctx.strokeStyle = it.c; ctx.lineWidth = 0.8; ctx.fill(); ctx.stroke();
      if (it.f.decal) it.f.decal(it.to, ppu);
    });
  }

  function pedir() { if (!raf && visible) raf = requestAnimationFrame(tick); }
  function tick(ts) {
    raf = 0;
    const dt = Math.min(0.05, last ? (ts - last) / 1000 : 0.016); last = ts;
    if (auto && !arrastrando) yaw += dt * 0.3;
    const d = objetivo - cierre;
    if (Math.abs(d) > 0.0001) {
      cierre = (reduce || Math.abs(d) < 0.002) ? objetivo : cierre + Math.sign(d) * Math.min(Math.abs(d), dt / 0.85);
    }
    dibujar();
    if (visible && (auto || Math.abs(objetivo - cierre) > 0.0001)) {
      raf = requestAnimationFrame(tick);
    } else {
      last = 0;
    }
  }

  function medir() {
    const r = cv.getBoundingClientRect();
    if (!r.width || !r.height) return;
    visible = true;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.round(r.width); H = Math.round(r.height);
    cv.width = W * dpr; cv.height = H * dpr;
    dibujar(); pedir();
  }

  if ("ResizeObserver" in window) new ResizeObserver(medir).observe(cv);
  window.addEventListener("resize", medir);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) pedir(); }).observe(cv);
  }
  medir();

  let px = 0, py = 0;
  cv.addEventListener("pointerdown", e => { arrastrando = true; auto = false; px = e.clientX; py = e.clientY; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", e => {
    if (!arrastrando) return;
    yaw += (e.clientX - px) * 0.012;
    if (e.pointerType === "mouse") pitch = clamp(pitch + (e.clientY - py) * 0.008, 0.35, 1.45);
    px = e.clientX; py = e.clientY; dibujar();
  });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(ev => cv.addEventListener(ev, () => { arrastrando = false; }));
  cv.addEventListener("keydown", e => {
    const m = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, -0.08], ArrowDown: [0, 0.08] }[e.key];
    if (!m) return;
    e.preventDefault(); auto = false; yaw += m[0]; pitch = clamp(pitch + m[1], 0.35, 1.45); dibujar();
  });

  const chipsDiseno = document.getElementById("chipsDiseno");
  const inputCustom = document.getElementById("textoCustom");
  if (chipsDiseno) {
    DISENOS_TAPA.forEach((d, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = d.nombre;
      b.addEventListener("click", () => {
        iDiseno = i;
        if (inputCustom) {
          inputCustom.hidden = d.id !== "custom";
          if (d.id === "custom") inputCustom.focus();
        }
        actualizar();
      });
      chipsDiseno.append(b);
    });
  }
  if (inputCustom) {
    inputCustom.addEventListener("input", () => {
      textoPersonalizado = inputCustom.value;
      actualizar();
    });
  }

  const swBase = document.getElementById("swBase"), swTapa = document.getElementById("swTapa");
  function crear(cont, cual) {
    COLORES.forEach(([nombre, hex], i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "sw"; b.style.background = hex; b.title = nombre; b.setAttribute("aria-label", nombre);
      b.addEventListener("click", () => { if (cual === "base") iBase = i; else iTapa = i; actualizar(); });
      cont.append(b);
    });
  }

  function actualizar() {
    col.base = rgbDe(COLORES[iBase][1]); col.tapa = rgbDe(COLORES[iTapa][1]);
    [...swBase.children].forEach((b, i) => b.setAttribute("aria-pressed", i === iBase));
    [...swTapa.children].forEach((b, i) => b.setAttribute("aria-pressed", i === iTapa));
    if (chipsDiseno) {
      [...chipsDiseno.children].forEach((b, i) => b.setAttribute("aria-pressed", i === iDiseno));
    }

    const nb = COLORES[iBase][0], nt = COLORES[iTapa][0];
    const dis = DISENOS_TAPA[iDiseno] || DISENOS_TAPA[0];
    const textoDis = dis.id === "custom"
      ? (textoPersonalizado.trim() ? `Personalizado ("${textoPersonalizado.trim()}")` : "Personalizado")
      : dis.nombre;

    const negrita = t => Object.assign(document.createElement("b"), { textContent: t });
    document.getElementById("resumen").replaceChildren("Diseño ", negrita(textoDis), " · Base ", negrita(nb), " · Tapa ", negrita(nt));

    const msg = nb === nt
      ? `Hola, quiero cotizar una placa NFC (${textoDis}) en color ${nb}.`
      : `Hola, quiero cotizar una placa NFC (${textoDis}) con base ${nb} y tapa ${nt}.`;
    document.getElementById("btnCotizar").href = WA + "?text=" + encodeURIComponent(msg);
    cv.setAttribute("aria-label", `Vista 3D de la placa ${textoDis}: base ${nb}, tapa ${nt}`);
    dibujar(); pedir();
  }

  crear(swBase, "base"); crear(swTapa, "tapa");
  document.getElementById("btnSwap").addEventListener("click", () => { [iBase, iTapa] = [iTapa, iBase]; actualizar(); });
  const btnTapa = document.getElementById("btnTapa");
  btnTapa.addEventListener("click", () => {
    visible = true;
    objetivo = objetivo ? 0 : 1;
    btnTapa.textContent = objetivo ? "Abrir placa" : "Cerrar placa";
    pedir();
  });
  actualizar();
})();

// ===== APARECER AL HACER SCROLL =====
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll(".rev").forEach(el => io.observe(el));
