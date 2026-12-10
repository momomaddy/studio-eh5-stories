const mockFeed = [
  { id: 1, title: "Draft: Silk Road Caravanserai Notes", status: "draft", updated_at: "2026-11-28" },
  { id: 2, title: "The Dardic Roots of Koshur", status: "published", updated_at: "2026-11-25" },
  { id: 3, title: "Winter Evenings in Khanqah Mohalla", status: "published", updated_at: "2026-11-20" },
  { id: 4, title: "Unpublished Essay: Old Towner Dispatches", status: "in_review", updated_at: "2026-11-18" }
];

function renderArticles() {
  const container = document.getElementById("feed-container");
  if (!container) return;
  container.innerHTML = mockFeed
    .map(item => `<article class="dispatch-card"><span class="badge">${item.status}</span><h3>${item.title}</h3><small>${item.updated_at}</small></article>`)
    .join("");
}
document.addEventListener("DOMContentLoaded", renderArticles);
