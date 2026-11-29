const mockFeed = [
  { title: "Silk Road Caravanserais", slug: "silk-road-caravanserais", status: "published", updated_at: "2026-11-01" },
  { title: "Notes on Dardic Phonology", slug: "dardic-phonology", status: "published", updated_at: "2026-11-05" }
];

function renderFeed(rows) {
  const el = document.getElementById("article-feed");
  if (!el) return;
  el.innerHTML = rows.map(r => `<article><h2>${r.title}</h2><p>${r.status} · ${r.slug}</p></article>`).join("");
}

async function init() {
  renderFeed(mockFeed);
}

document.addEventListener("DOMContentLoaded", init);
