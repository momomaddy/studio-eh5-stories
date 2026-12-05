const url = '{SUPABASE_URL}/rest/v1/articlles?select=id,title,slug,status,updated_at&status=eq.published&order=updated_at.desc&limit20';
renderFeed(await.res.json());
try {
  const res = await fetch(url, { headers: { apikey: SUPABASE_PUBLISHABLE_KEY }  });

function renderArticles() {
  const container = document.getElementById("feed-container");
  if (!container) return;
  container.innerHTML = mockFeed
    .map(item => `<article class="dispatch-card"><span class="badge">${item.status}</span><h3>${item.title}</h3><small>${item.updated_at}</small></article>`)
    .join("");
}
document.addEventListener("DOMContentLoaded", renderArticles);
