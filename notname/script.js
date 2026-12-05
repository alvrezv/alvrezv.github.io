:root {
  --fondo: #0b0b0b;
  --fondo2: #141414;
  --texto: #f2f2f0;
  --suave: #9a9a96;
  --linea: rgba(255, 255, 255, .14);
  --acento: #f2f2f0;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; }
html { scroll-behavior: smooth; }
body { background: var(--fondo); color: var(--texto); font-family: system-ui, -apple-system, sans-serif; line-height: 1.5; overflow-x: hidden; }
.wrap { max-width: 1040px; margin: 0 auto; padding: 0 24px; }

/* NAV */
nav { position: sticky; top: 0; z-index: 30; background: rgba(11, 11, 11, .9); backdrop-filter: blur(8px); border-bottom: 1px solid var(--linea); }
nav .wrap { display: flex; align-items: center; justify-content: space-between; height: 64px; }
.logo { display: flex; align-items: center; text-decoration: none; color: var(--texto); font-weight: 800; letter-spacing: 3px; }
.logo img { height: 28px; width: auto; display: block; }
.logo-txt { display: none; }
nav ul { display: flex; gap: 24px; list-style: none; padding: 0; }
nav ul a { color: var(--suave); text-decoration: none; font-size: .9rem; transition: color .2s; position: relative; padding: 4px 0; }
nav ul a:hover, nav ul a.activo { color: var(--texto); }
nav ul a.activo::after { content: ""; position: absolute; left: 0; right: 0; bottom: -2px; height: 2px; background: var(--texto); border-radius: 2px; }

/* SISTEMA DE VISTAS CON TRANSICIÓN TIPO TUK */
.vista { display: none; opacity: 0; transform: translateY(14px); }
.vista.activa { display: block; animation: entrarVista .38s cubic-bezier(.22, 1, .36, 1) forwards; }
@keyframes entrarVista {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}

.vista-head { display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: flex-end; margin-bottom: 40px; }
.vista-head h1 { font-size: clamp(2.2rem, 6vw, 3.6rem); font-weight: 800; letter-spacing: -1.5px; line-height: 1.05; margin: 6px 0 12px; }
.vista-head .lead { color: var(--suave); max-width: 560px; font-size: 1.05rem; }
.kicker { display: inline-block; font-size: .75rem; font-weight: 800; letter-spacing: 2.5px; color: var(--suave); }

/* BOTONES */
.btn {
  display: inline-block; padding: 14px 26px; border-radius: 999px; font-weight: 700; text-decoration: none; cursor: pointer;
  font-size: 1rem; font-family: inherit; background: var(--acento); color: #0b0b0b; border: 1px solid var(--acento);
  transition: transform .15s, background .2s, color .2s;
}
.btn:hover { background: transparent; color: var(--texto); }
.btn:active { transform: scale(.97); }
.btn.ghost { background: transparent; color: var(--texto); border-color: var(--linea); }
.btn.ghost:hover { border-color: var(--texto); }
.btn.small { padding: 9px 18px; font-size: .85rem; }

/* HERO CON SCROLL TIPO TUK */
.hero-scroll { position: relative; min-height: 165vh; }
.hero-sticky { position: sticky; top: 64px; min-height: calc(100vh - 64px); display: flex; align-items: center; padding: 36px 0; overflow: hidden; }
.hero-sticky .wrap { display: grid; gap: 40px; align-items: center; width: 100%; }
.hero-copy h1 { font-size: clamp(2.6rem, 8vw, 4.8rem); font-weight: 800; line-height: 1; letter-spacing: -2px; }
.hero-copy p { color: var(--suave); font-size: 1.12rem; max-width: 500px; margin: 22px 0 30px; }
.acciones { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; }
.scroll-hint { display: inline-flex; align-items: center; gap: 8px; color: var(--suave); font-size: .85rem; margin-top: 22px; }
.scroll-hint span { display: inline-block; animation: bajar 1.8s ease-in-out infinite; }
@keyframes bajar { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(4px); } }

.stage { position: relative; display: flex; justify-content: center; align-items: center; min-height: 390px; }
.placa { width: 290px; height: 290px; transition: transform .12s linear; will-change: transform; }
.onda { transform-box: fill-box; transform-origin: center; animation: onda 2.4s ease-out infinite; opacity: 0; }
.onda:nth-of-type(2) { animation-delay: .8s; }
.onda:nth-of-type(3) { animation-delay: 1.6s; }
@keyframes onda { 0% { transform: scale(.4); opacity: .9; } 100% { transform: scale(3); opacity: 0; } }
.flota { animation: flota 5s ease-in-out infinite; }
@keyframes flota { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }

/* IPHONE CON NOTIFICACIÓN NFC */
.iphone {
  position: absolute;
  width: 226px;
  height: 410px;
  border-radius: 38px;
  background: linear-gradient(155deg, #2d3448 0%, #171923 45%, #0c0d12 100%);
  border: 3px solid #8c92a4;
  box-shadow: 0 28px 65px rgba(0, 0, 0, .78), inset 0 0 0 2px #0b0b0b;
  padding: 12px 11px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  opacity: 0;
  transform: translate(34px, 145px) rotate(-14deg) scale(.92);
  will-change: transform, opacity;
  pointer-events: none;
}
.iphone::before {
  content: "";
  position: absolute;
  inset: 6px;
  border-radius: 30px;
  background: radial-gradient(120% 90% at 25% 15%, #3b4cca 0%, #7d2ae8 38%, #ff4d8d 74%, #ffb86c 100%);
  z-index: 0;
}
.iphone > * { position: relative; z-index: 1; }
.island { width: 72px; height: 18px; background: #09090b; border-radius: 999px; margin: 2px auto 8px; }
.nfc-banner {
  background: rgba(245, 245, 247, .94);
  backdrop-filter: blur(10px);
  color: #111;
  border-radius: 16px;
  padding: 9px 10px;
  display: flex;
  align-items: center;
  gap: 9px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, .28);
  transform: translateY(-8px) scale(.96);
  opacity: 0;
  transition: transform .35s ease, opacity .35s ease;
}
.iphone.notified .nfc-banner { transform: translateY(0) scale(1); opacity: 1; }
.nfc-badge {
  width: 30px; height: 30px; border-radius: 8px; background: #0b0b0b; color: #f2f2f0;
  display: grid; place-items: center; font-weight: 800; font-size: .65rem; letter-spacing: .5px; flex-shrink: 0;
}
.nfc-banner strong { display: block; font-size: .68rem; line-height: 1.2; }
.nfc-banner span { display: block; font-size: .62rem; color: #52525b; }
.ios-widgets { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 8px; }
.ios-w {
  background: rgba(15, 17, 26, .42);
  backdrop-filter: blur(8px);
  border-radius: 14px;
  padding: 9px;
  color: #fff;
  font-size: .62rem;
}
.ios-w b { display: block; font-size: 1.15rem; font-weight: 700; line-height: 1.1; }
.ios-dock {
  margin-top: auto;
  background: rgba(255, 255, 255, .26);
  backdrop-filter: blur(10px);
  border-radius: 18px;
  padding: 7px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
}
.ios-app { aspect-ratio: 1; border-radius: 10px; }
.ios-app:nth-child(1) { background: #34c759; }
.ios-app:nth-child(2) { background: #007aff; }
.ios-app:nth-child(3) { background: #111113; }
.ios-app:nth-child(4) { background: #25d366; }

/* CINTA */
.cinta { overflow: hidden; border-block: 1px solid var(--linea); padding: 16px 0; }
.cinta div { display: flex; width: max-content; animation: mover 26s linear infinite; }
.cinta span { padding: 0 28px; font-weight: 800; letter-spacing: 4px; font-size: .85rem; color: var(--suave); white-space: nowrap; }
@keyframes mover { to { transform: translateX(-50%); } }

/* SECCIONES */
section { padding: 76px 0; }
section.alt { background: var(--fondo2); }
h2 { font-size: clamp(1.8rem, 5vw, 2.8rem); font-weight: 800; letter-spacing: -1px; line-height: 1.1; margin-bottom: 40px; max-width: 640px; }
.tarjetas { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
.card { border: 1px solid var(--linea); border-radius: 20px; padding: 28px; background: var(--fondo); transition: transform .25s, border-color .25s; }
.card:hover { transform: translateY(-6px); border-color: var(--texto); }
.card .problema { color: var(--suave); font-size: .95rem; margin-bottom: 18px; }
.card h3 { font-size: 1.3rem; margin-bottom: 8px; }
.card p { color: var(--suave); }
.ico { width: 44px; height: 44px; fill: none; stroke: var(--texto); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; margin-bottom: 20px; display: block; }
.card:hover .ico { animation: salta .5s ease; }
@keyframes salta { 50% { transform: translateY(-6px) scale(1.08); } }

/* CATÁLOGO */
.catalogo-grid { display: grid; gap: 22px; grid-template-columns: repeat(auto-fit, minmax(275px, 1fr)); }
.prod-card { border: 1px solid var(--linea); border-radius: 22px; overflow: hidden; background: var(--fondo2); display: flex; flex-direction: column; transition: transform .25s, border-color .25s; }
.prod-card:hover { transform: translateY(-5px); border-color: var(--texto); }
.prod-media { aspect-ratio: 4 / 3; background: #1c1c1c; display: grid; place-items: center; overflow: hidden; position: relative; cursor: pointer; }
.prod-media img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .4s; }
.prod-card:hover .prod-media img { transform: scale(1.04); }
.prod-badge { position: absolute; top: 12px; left: 12px; background: rgba(11, 11, 11, .88); border: 1px solid var(--linea); padding: 4px 10px; border-radius: 999px; font-size: .72rem; letter-spacing: 1px; text-transform: uppercase; z-index: 2; }
.prod-body { padding: 22px; display: flex; flex-direction: column; flex: 1; }
.prod-body h3 { font-size: 1.22rem; margin-bottom: 6px; }
.prod-body p { color: var(--suave); font-size: .92rem; margin-bottom: 16px; }
.prod-precio { font-size: 1.35rem; font-weight: 800; margin-top: auto; margin-bottom: 14px; }
.prod-acciones { display: flex; gap: 10px; flex-wrap: wrap; }

/* GALERÍA DE COLORES EN CATÁLOGO */
.galeria-bloque { margin-top: 64px; padding-top: 48px; border-top: 1px solid var(--linea); }
.galeria-grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
.color-item { overflow: hidden; border-radius: 18px; border: 1px solid var(--linea); background: var(--fondo2); }
.color-item img { width: 100%; aspect-ratio: 1 / 1; object-fit: cover; display: block; transition: transform .35s; }
.color-item:hover img { transform: scale(1.04); }
.color-item figcaption { padding: 10px 14px; font-weight: 700; font-size: .9rem; display: flex; justify-content: space-between; align-items: center; }
.color-dot { width: 12px; height: 12px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, .4); }

/* DETALLE DE PRODUCTO */
.volver { margin-bottom: 28px; }
.detalle-grid { display: grid; gap: 40px; align-items: start; }
.detalle-foto { border-radius: 24px; overflow: hidden; border: 1px solid var(--linea); background: var(--fondo2); aspect-ratio: 4 / 3; display: grid; place-items: center; }
.detalle-foto img { width: 100%; height: 100%; object-fit: cover; display: block; }
.detalle-info h1 { font-size: clamp(2rem, 5vw, 3rem); font-weight: 800; line-height: 1.08; margin: 10px 0 14px; }
.detalle-precio { font-size: 2rem; font-weight: 800; margin: 18px 0; }
.detalle-desc { color: var(--suave); font-size: 1.05rem; margin-bottom: 24px; }
.specs { list-style: none; padding: 0; border-top: 1px solid var(--linea); margin-bottom: 26px; }
.specs li { display: flex; justify-content: space-between; gap: 16px; padding: 14px 0; border-bottom: 1px solid var(--linea); }
.specs li span:first-child { color: var(--suave); }
.specs li span:last-child { font-weight: 700; text-align: right; }
.nota { color: var(--suave); font-size: .9rem; margin-top: 16px; }

/* PACK / COMPRA */
.pack .card ul { list-style: none; padding: 0; margin-top: 16px; }
.pack .card li { padding: 10px 0 10px 28px; position: relative; border-bottom: 1px solid var(--linea); color: var(--suave); }
.pack .card li::before { content: "✓"; position: absolute; left: 0; font-weight: 800; color: var(--texto); }
.compra {
  margin-top: 32px; display: flex; flex-wrap: wrap; gap: 24px; align-items: center; justify-content: space-between;
  border: 1px solid var(--texto); border-radius: 24px; padding: 28px; background: var(--fondo2);
}
.compra small { display: block; color: var(--suave); letter-spacing: 2px; font-size: .75rem; margin-bottom: 8px; }
.compra .valor { font-size: clamp(2rem, 7vw, 3rem); font-weight: 800; letter-spacing: -1px; line-height: 1; }
.garantias { list-style: none; padding: 0; margin-top: 20px; display: flex; flex-wrap: wrap; gap: 8px 28px; color: var(--suave); font-size: .95rem; }
.garantias li::before { content: "✓ "; font-weight: 800; color: var(--texto); }
.sub { font-size: 1.3rem; font-weight: 800; margin: 44px 0 20px; }

/* DISEÑADOR 3D */
.disena { display: grid; gap: 28px; align-items: start; }
.visor {
  position: relative; border-radius: 24px; overflow: hidden; aspect-ratio: 4 / 3;
  background: radial-gradient(120% 100% at 50% 35%, #dcd9d3 0%, #bdb9b2 100%);
}
.visor canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: grab; touch-action: pan-y; }
.visor canvas:active { cursor: grabbing; }
.visor canvas:focus-visible { outline: 2px solid #0b0b0b; outline-offset: -4px; }
.pista { position: absolute; left: 16px; bottom: 14px; font-size: .8rem; color: #4a4843; pointer-events: none; }
.visor .btn { position: absolute; right: 14px; bottom: 12px; background: #0b0b0b; color: #f2f2f0; border-color: #0b0b0b; }
.visor .btn:hover { background: transparent; color: #0b0b0b; }
.grupo { margin-bottom: 22px; }
.grupo h3 { font-size: 1rem; margin-bottom: 12px; }
.swatches { display: flex; flex-wrap: wrap; gap: 12px; }
.sw { width: 38px; height: 38px; border-radius: 50%; border: 1px solid rgba(255, 255, 255, .35); cursor: pointer; padding: 0; transition: transform .15s; }
.sw:hover { transform: scale(1.1); }
.sw[aria-pressed="true"] { outline: 2px solid var(--texto); outline-offset: 3px; }
.resumen { color: var(--suave); margin: 4px 0 18px; }
.resumen b { color: var(--texto); }
.panel .fila { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.panel .nota { margin-top: 14px; }

/* LÍNEA DE TIEMPO */
.linea { list-style: none; padding: 0; counter-reset: hito; }
.hito { counter-increment: hito; position: relative; margin-left: 12px; padding: 0 0 32px 44px; border-left: 1px solid var(--linea); }
.hito:last-child { padding-bottom: 0; border-left-color: transparent; }
.hito::before {
  content: counter(hito); position: absolute; left: -13px; top: 0; width: 26px; height: 26px; border-radius: 50%;
  background: var(--fondo); border: 1px solid var(--texto); display: flex; align-items: center; justify-content: center; font-size: .75rem; font-weight: 800;
}
.hito h3 { font-size: 1.1rem; margin-bottom: 4px; }
.hito p { color: var(--suave); font-size: .95rem; }
.destinos { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
.destino { border: 1px solid var(--linea); border-radius: 16px; padding: 18px 20px; background: var(--fondo); }
.destino b { display: block; margin-bottom: 4px; }
.destino span { color: var(--suave); font-size: .9rem; }

/* FAQ */
details { border-bottom: 1px solid var(--linea); padding: 20px 0; max-width: 720px; }
summary { cursor: pointer; font-weight: 700; font-size: 1.05rem; list-style: none; display: flex; justify-content: space-between; gap: 16px; }
summary::-webkit-details-marker { display: none; }
summary::after { content: "+"; font-size: 1.4rem; transition: transform .25s; }
details[open] summary::after { transform: rotate(45deg); }
details p { color: var(--suave); margin-top: 12px; }

/* BOTONES FLOTANTES */
.flotantes { position: fixed; right: 18px; bottom: 18px; z-index: 40; display: flex; flex-direction: column; gap: 10px; }
.fab { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; color: #fff; text-decoration: none; box-shadow: 0 10px 25px rgba(0, 0, 0, .45); transition: transform .2s; }
.fab:hover { transform: scale(1.08); }
.fab.wa { background: #25d366; }
.fab.ig { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285AEB 90%); }
.fab svg { width: 22px; height: 22px; fill: currentColor; }

/* BARRA INFERIOR MÓVIL */
.nav-movil {
  display: none; position: fixed; left: 16px; right: 80px; bottom: 18px; z-index: 35;
  background: rgba(20, 20, 20, .92); backdrop-filter: blur(10px); border: 1px solid var(--linea);
  border-radius: 999px; padding: 4px; gap: 4px;
}
.nav-movil button {
  flex: 1; background: transparent; border: 0; color: var(--suave); font-family: inherit; font-weight: 700;
  font-size: .82rem; padding: 10px 8px; border-radius: 999px; cursor: pointer; transition: background .2s, color .2s;
}
.nav-movil button.activo { background: var(--texto); color: #0b0b0b; }

.cierre { text-align: center; }
.cierre h2 { margin: 0 auto 32px; }
footer { border-top: 1px solid var(--linea); padding: 40px 0 84px; color: var(--suave); font-size: .9rem; }
footer .wrap { display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center; }
footer a { color: var(--suave); text-decoration: none; margin-right: 18px; }
footer a:hover { color: var(--texto); }

/* APARECER AL HACER SCROLL */
.rev { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s ease; }
.rev.in { opacity: 1; transform: none; }

@media (prefers-reduced-motion: reduce) {
  .rev { opacity: 1; transform: none; transition: none; }
  .vista.activa { animation: none; opacity: 1; transform: none; }
  .onda, .flota, .cinta div, .scroll-hint span { animation: none; }
  .hero-scroll { min-height: auto; }
  .hero-sticky { position: static; }
  .iphone { opacity: 1; transform: translate(34px, 30px) rotate(-10deg); }
}

@media (min-width: 820px) {
  .hero-sticky .wrap { grid-template-columns: 1.05fr .95fr; }
  .detalle-grid { grid-template-columns: 1.05fr .95fr; }
  .disena { grid-template-columns: 1.3fr .7fr; }
  .linea { display: grid; grid-template-columns: repeat(5, 1fr); gap: 24px; }
  .hito { margin-left: 0; padding: 44px 0 0; border-left: 0; border-top: 1px solid var(--linea); }
  .hito:last-child { border-top-color: var(--linea); }
  .hito::before { left: 0; top: -13px; }
  .placa { width: 320px; height: 320px; }
  footer { padding-bottom: 40px; }
}

@media (max-width: 640px) {
  nav ul { display: none; }
  .nav-movil { display: flex; }
  .visor { aspect-ratio: 1 / 1; }
  .hero-scroll { min-height: 150vh; }
  .iphone { width: 196px; height: 356px; }
}
