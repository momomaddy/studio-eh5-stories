// Baseline static loader — pending live Supabase REST endpoint alignment
console.log("Loaded static baseline feed. Live Supabase endpoint not yet wired.");
async function loadPublishedArticles() {
  const feed = document.getElementById("article-feed");
  const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } = window.APP_CONFIG || {};
  const endpoint = `${SUPABASE_URL}/rest/v1/articles?select=id,title,slug,status,updated_at&status=eq.published&order=updated_at.desc&limit=20`;

  try {
    const res = await fetch(endpoint, {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const articles = await res.json();
    feed.innerHTML = articles.map(a => `
      <article>
        <div class="meta">${a.status} · ${new Date(a.updated_at).toLocaleDateString()}</div>
        <h2>${a.title}</h2>
        <p>Slug: <code>${a.slug}</code></p>
      </article>
    `).join("");
  } catch (err) {
    console.error("Failed to load published articles:", err);
  }
}
document.addEventListener("DOMContentLoaded", loadPublishedArticles);
