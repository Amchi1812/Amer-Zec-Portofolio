const icon = (name) => {
  const icons = {
    terminal: '<span aria-hidden="true">&gt;_</span>',
    arrow: '<span aria-hidden="true">↗</span>',
    down: '<span aria-hidden="true">↓</span>',
    check: '<span aria-hidden="true">✓</span>',
    menu: '<span aria-hidden="true">☰</span>',
    close: '<span aria-hidden="true">×</span>',
  };
  return icons[name] || "";
};

const todos = [
  { id: 1, label: "Map BookIt role permissions", done: true },
  { id: 2, label: "Model reservation lifecycle", done: false },
  { id: 3, label: "Document API edge cases", done: false },
];

const app = document.querySelector("#app");
app.innerHTML = `
  <div class="noise">
    <div class="grid" aria-hidden="true"></div>
    <header>
      <div class="nav wrap">
        <a class="brand" href="#top" aria-label="Amer Zec home"><span class="terminal">${icon("terminal")}</span><span class="brand-name">AZ / DEV</span></a>
        <nav class="desktop-nav" aria-label="Primary navigation">
          <a href="#about"><span>01</span>ABOUT</a><a href="#work"><span>02</span>WORK</a><a href="#stack"><span>03</span>STACK</a><a href="#contact"><span>04</span>CONTACT</a>
        </nav>
        <a class="header-cta" href="#contact">Start a conversation ${icon("arrow")}</a>
        <button class="mobile-menu" type="button" aria-label="Open navigation" aria-expanded="false">${icon("menu")}</button>
      </div>
    </header>
    <main id="top">
      <section class="hero wrap">
        <div class="stagger">
          <div class="eyebrow">Bosnia and Herzegovina / systems thinking</div>
          <h1>I think in <span class="teal">systems.</span><span class="dim">Then I build them.</span></h1>
          <p class="hero-copy">I’m Amer Zec, a third-year Computer and Information Technology student focused on full-stack development, clear architecture, and the details that make software dependable.</p>
          <div class="actions"><a class="button" href="#work">Explore the work ${icon("arrow")}</a><a class="outline-button" href="#about">The thinking ${icon("down")}</a></div>
          <div class="status"><span>⌁</span> currently iterating on BookIt <span class="pulse"></span></div>
        </div>
        <div class="architecture" aria-label="Abstract diagram of a layered software system">
          <span class="architecture-label">architecture / 01</span>
          <svg viewBox="0 0 500 470" fill="none" aria-hidden="true"><path d="M101 116L250 52L398 128L250 198L101 116Z" stroke="rgba(25,203,184,.55)"/><path d="M101 116V260L250 345V198M398 128V267L250 345" stroke="rgba(25,203,184,.34)"/><path d="M250 52V198" stroke="rgba(244,201,93,.45)" stroke-dasharray="4 7"/><path d="M54 206L250 345L446 238" stroke="rgba(227,233,237,.12)" stroke-dasharray="2 9"/><path d="M55 350L250 460L446 352M250 345V460" stroke="rgba(227,233,237,.1)"/></svg>
          <div class="architecture-node node-auth">◈<strong>AUTH</strong></div><div class="architecture-node node-api">⌘<strong>API / .NET 8</strong></div><div class="architecture-node node-data">▤<strong>DATA / EF CORE</strong></div><div class="architecture-node node-product">▱<strong>PRODUCT / BOOKIT</strong></div>
          <span class="side-label left">request → response</span><span class="side-label right">layers stay legible</span>
        </div>
      </section>
      <div class="scroll-cue wrap">SCROLL TO TRACE THE SYSTEM</div>
      <section id="about" class="band"><div class="section wrap two-col"><div class="reveal"><div class="eyebrow">01 / orientation</div><h2>Curiosity is an engineering tool.</h2></div><div class="reveal"><p class="lead">I’m learning to see the whole shape of a product: the interface someone touches, the API that carries intent, the data model underneath, and the network that keeps everything connected.</p><p class="body-copy">That means asking why before asking how. It means treating authorization, edge cases, and naming as part of the experience. I’m still a student, but I’m serious about the systems I’m learning to build.</p><div class="facts"><div><span class="fact-label">based in</span><span class="fact-value">Bosnia and Herzegovina</span></div><div><span class="fact-label">focus</span><span class="fact-value">Full-stack development</span></div><div><span class="fact-label">currently</span><span class="fact-value">Third-year student</span></div></div></div></div></section>
      <section id="work" class="section wrap"><div class="reveal section-heading"><div><div class="eyebrow">02 / workbench</div><h2>Built to understand.</h2></div><p>Projects are where concepts stop being vocabulary and start having consequences.</p></div>
        <article class="project reveal"><div class="project-visual"><div class="visual-title"><span>system map / bookit</span><span>in progress</span></div><div class="system-map"><div class="map-box main">◈ JWT / ROLES</div><div class="map-row"><div class="map-box">⌘<br>ASP.NET CORE 8<br>WEB API</div><div class="map-box">▤<br>SQL SERVER<br>EF CORE</div></div><div class="map-box flow">⚡ RESERVATION FLOW</div><div class="map-box client">FLUTTER CLIENT</div></div></div><div class="project-content"><div><div class="flag">flagship build</div><h3>BookIt</h3><p>A restaurant reservation system built as a study in roles, flows, and the boundary between a request and a real booking.</p><div class="checks"><p>JWT role authorization keeps permissions explicit.</p><p>EF Core and SQL Server give the data a durable shape.</p><p>Flutter carries the experience beyond the API.</p></div></div><div class="tags"><span class="tag">ASP.NET Core 8</span><span class="tag">JWT</span><span class="tag">EF Core</span><span class="tag">SQL Server</span><span class="tag">Flutter</span></div></div></article>
        <div class="small-grid"><article class="small-card reveal"><div class="eyebrow">small, useful</div><h3>A vanilla To-Do</h3><p>A deliberately simple HTML, CSS, and JavaScript app — the kind of project that teaches you what the browser is actually doing.</p><div class="todo"><div class="todo-head"><span>today / focus</span><span id="todo-count">1/3 done</span></div><div id="todo-list" class="todo-list"></div><form id="todo-form" class="todo-form"><input id="todo-input" placeholder="Add a next step..." aria-label="New to-do"><button aria-label="Add to-do">+</button></form></div></article><article class="small-card reveal"><div class="flag">next layers</div><h3>The map keeps getting wider.</h3><p>Alongside building, I’m growing a practical foundation in REST APIs, PostgreSQL, networking, and AWS / DevOps. Not as a checklist — as connected pieces of how software moves and survives.</p><div class="tags"><span class="tag">REST APIs</span><span class="tag">PostgreSQL</span><span class="tag">Networking</span><span class="tag">AWS / DevOps</span></div></article></div>
      </section>
      <section id="stack" class="band"><div class="section wrap"><div class="reveal two-col"><div><div class="eyebrow">03 / stack trace</div><h2>Tools are choices.</h2></div><p class="lead muted">I reach for tools that make a system easier to reason about. The stack matters, but the decisions between the tools matter more.</p></div><div class="layers reveal"><div class="layer"><span class="layer-number">01</span><h3>Backend</h3><p>ASP.NET Core 8<br>Web API / JWT / role authorization</p></div><div class="layer"><span class="layer-number">02</span><h3>Persistence</h3><p>EF Core + SQL Server<br>Data models / durable state</p></div><div class="layer"><span class="layer-number">03</span><h3>Client</h3><p>Flutter<br>Mobile experience / API consumer</p></div><div class="layer"><span class="layer-number">04</span><h3>Foundations</h3><p>REST / PostgreSQL<br>Networking / AWS and DevOps in progress</p></div></div></div></section>
      <section id="contact" class="section wrap"><div class="contact reveal"><div class="contact-grid"><div><div class="eyebrow">04 / open channel</div><h2>Have a system worth thinking through?</h2></div><div><p>I’m open to thoughtful conversations about software, learning, and the work between an idea and a working product.</p><a class="outline-button" href="mailto:amerzec191@gmail.com?subject=A%20project%20for%20Amer%20Zec" id="mail-link">Open mail client ${icon("arrow")}</a><p id="mail-notice" class="mono" hidden>Your mail client should open.</p></div></div></div></section>
    </main>
    <footer><div class="wrap"><span>AMER ZEC · ENGINEERING IN LAYERS</span><span>© ${new Date().getFullYear()} · <a href="#top">BACK TO TOP ↑</a></span></div></footer>
  </div>`;

const renderTodos = () => {
  const list = document.querySelector("#todo-list");
  const count = document.querySelector("#todo-count");
  const completed = todos.filter((todo) => todo.done).length;
  count.textContent = `${completed}/${todos.length} done`;
  list.innerHTML = todos
    .map(
      (todo) =>
        `<div class="todo-item"><button class="${todo.done ? "done" : ""}" data-toggle="${todo.id}" aria-label="${todo.done ? "Reopen" : "Complete"} ${todo.label}">${todo.done ? "✓" : "○"}</button><span class="label ${todo.done ? "done" : ""}">${todo.label}</span><button class="delete" data-delete="${todo.id}" aria-label="Remove ${todo.label}">×</button></div>`,
    )
    .join("");
  list.querySelectorAll("[data-toggle]").forEach((button) =>
    button.addEventListener("click", () => {
      const item = todos.find(
        (todo) => todo.id === Number(button.dataset.toggle),
      );
      item.done = !item.done;
      renderTodos();
    }),
  );
  list.querySelectorAll("[data-delete]").forEach((button) =>
    button.addEventListener("click", () => {
      const index = todos.findIndex(
        (todo) => todo.id === Number(button.dataset.delete),
      );
      todos.splice(index, 1);
      renderTodos();
    }),
  );
};
renderTodos();
document.querySelector("#todo-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#todo-input");
  const label = input.value.trim();
  if (label) {
    todos.push({ id: Date.now(), label, done: false });
    input.value = "";
    renderTodos();
  }
});

const nav = document.querySelector(".desktop-nav");
const menu = document.querySelector(".mobile-menu");
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") === "true";
  menu.setAttribute("aria-expanded", String(!open));
  menu.setAttribute(
    "aria-label",
    open ? "Open navigation" : "Close navigation",
  );
  menu.innerHTML = icon(open ? "menu" : "close");
  nav.classList.toggle("open", !open);
});
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.innerHTML = icon("menu");
  }),
);
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }),
  { threshold: 0.14 },
);
document
  .querySelectorAll(".reveal")
  .forEach((element) => observer.observe(element));
const architecture = document.querySelector(".architecture");
window.addEventListener("pointermove", (event) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  architecture.style.transform = `translate3d(${(event.clientX / innerWidth - 0.5) * 12}px,${(event.clientY / innerHeight - 0.5) * 8}px,0)`;
});
document.querySelector("#mail-link").addEventListener("click", () => {
  document.querySelector("#mail-notice").hidden = false;
});
