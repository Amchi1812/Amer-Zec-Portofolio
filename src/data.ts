export const profile = {
  name: "Amer Zec",
  email: "amerzec191@gmail.com",
  github: "https://github.com/Amchi1812",
  githubHandle: "github.com/Amchi1812",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

export const marquee = [
  "ASP.NET Core",
  "React + TypeScript",
  "PostgreSQL",
  "EF Core",
  "JWT roles",
  "Flutter",
  "Docker",
  "REST APIs",
];

export const digitalMenu = {
  frontendRepo: "https://github.com/Amchi1812/digitalmenu-frontend",
  backendRepo: "https://github.com/Amchi1812/digitalmenu-backend",
  checks: [
    {
      title: "Three roles, one API.",
      body: "A Super Admin onboards restaurants and their admins; each restaurant admin only ever sees their own data. JWT role claims make every boundary explicit.",
    },
    {
      title: "A menu model that matches reality.",
      body: "Categories, items, size and price variants, allergens and availability, with drag-and-drop ordering saved through a dedicated reorder endpoint.",
    },
    {
      title: "Public menus by slug or domain.",
      body: "/menu/:slug or a restaurant’s own domain resolves to a custom-designed theme, with skeleton loading for slow mobile networks.",
    },
    {
      title: "Images handled properly.",
      body: "Uploads go through a storage service backed by ImageKit, not the database.",
    },
  ],
  tags: [
    "ASP.NET Core / .NET 10",
    "EF Core",
    "PostgreSQL",
    "JWT + BCrypt",
    "React 19",
    "TypeScript",
    "Vite",
    "Docker",
  ],
  steps: [
    { title: "Onboard", body: "Super Admin creates a restaurant with its own slug and assigns a restaurant admin." },
    { title: "Compose", body: "The admin builds categories and dishes, variants, allergens and photos, and reorders them by dragging." },
    { title: "Scan", body: "A guest scans the table QR code. No app, no login, just the menu." },
    { title: "Serve", body: "The public endpoint returns only available items, rendered in the restaurant’s own theme." },
  ],
};

export const sampleMenu = {
  tabs: ["Starters", "Mains", "Desserts", "Drinks"],
  items: [
    [
      { name: "Burrata & heirloom tomato", note: "basil oil · sourdough", allergens: ["G", "L"], price: 12, thumb: 1 },
      { name: "Wild mushroom soup", note: "small · large", allergens: ["L"], price: 8, thumb: 2 },
      { name: "Beef carpaccio", note: "parmesan · rocket", allergens: ["L"], price: 14, thumb: 3 },
    ],
    [
      { name: "Duck confit", note: "lentils · orange jus", allergens: [], price: 24, thumb: 2 },
      { name: "Sea bass fillet", note: "fennel · beurre blanc", allergens: ["F", "L"], price: 26, thumb: 1 },
      { name: "Risotto primavera", note: "regular · large", allergens: ["L"], price: 18, thumb: 3 },
    ],
    [
      { name: "Crème brûlée", note: "Tahitian vanilla", allergens: ["E", "L"], price: 9, thumb: 2 },
      { name: "Tarte au citron", note: "Italian meringue", allergens: ["G", "E"], price: 8, thumb: 1 },
      { name: "Raspberry sorbet", note: "vegan", allergens: [], price: 7, thumb: 3 },
    ],
    [
      { name: "House lemonade", note: "0.3 l · 0.5 l", allergens: [], price: 4, thumb: 1 },
      { name: "Espresso", note: "single · double", allergens: [], price: 3, thumb: 2 },
      { name: "Hibiscus iced tea", note: "0.4 l", allergens: [], price: 5, thumb: 3 },
    ],
  ],
};

export const bookIt = {
  repo: "https://github.com/Amchi1812/BookIt",
  checks: [
    "JWT role authorization keeps permissions explicit.",
    "EF Core and SQL Server give the data a durable shape.",
    "Flutter carries the experience beyond the API.",
  ],
  tags: ["ASP.NET Core 8", "JWT", "EF Core", "SQL Server", "Flutter"],
};

export const layers = [
  { title: "Backend", lines: ["ASP.NET Core (.NET 8–10)", "REST APIs · JWT · role authorization · middleware"] },
  { title: "Data", lines: ["EF Core", "PostgreSQL · SQL Server · schema design"] },
  { title: "Frontend", lines: ["React + TypeScript · Vite", "HTML, CSS and vanilla JavaScript"] },
  { title: "Mobile", lines: ["Flutter", "API-driven mobile clients"] },
  { title: "Delivery", lines: ["Docker · Git & GitHub", "Vercel · Railway · ImageKit"] },
  { title: "Learning", lines: ["Networking · AWS", "DevOps · database internals"] },
];
