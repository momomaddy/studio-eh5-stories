const SUPABASE_URL = "https://YOUR_PROJECT_REF.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_SB_PUBLISHABLE_KEY";

async function renderArticles() {
  const container = document.getElementById("feed-container");
  if (!container) return;
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/articles?select=id,title,slug,status,updated_at&status=eq.published&order=updated_at.desc&limit=20`,
    { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } }
  );
  const articles = await res.json();
  container.innerHTML = articles
    .map(item => `<article class="dispatch-card"><span class="badge">${item.status}</span><h3>${item.title}</h3><small>${item.updated_at}</small></article>`)
    .join("");
}
document.addEventListener("DOMContentLoaded", renderArticles);
