const placeholderArticles = [
  {
    title: "Silk Road Caravanserais and the Architecture of Transit",
    slug: "silk-road-caravanserais",
    status: "published",
    updated_at: "2026-11-01T10:00:00Z"
  },
  {
    title: "Notes on Dardic Phonology and Old Srinagar",
    slug: "dardic-phonology-srinagar",
    status: "published",
    updated_at: "2026-11-05T14:30:00Z"
  }
];

function renderStaticFeed() {
  const feed = document.getElementById("article-feed");
  if (!feed) return;
  feed.innerHTML = placeholderArticles.map(a => `
    <article>
      <div class="meta">${a.status} · ${new Date(a.updated_at).toLocaleDateString()}</div>
      <h2>${a.title}</h2>
      <p>Slug: <code>${a.slug}</code></p>
    </article>
  `).join("");
}

document.addEventListener("DOMContentLoaded", renderStaticFeed);
