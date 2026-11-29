const { SUPBASE_URL, SUPABASE_PUBLISHABLE_KEY } = window.APP_CONFIG || {};
const url = '${SUPBASE_URL}/rest/v1/articles?select=id,title,slug,status,updated_at&status=eq.published&order=updated_at.desc&limit=20';
renderFeed(await.res.json());
const res = await fetch(url, {
  headers:{
    apikey: SUPABASE_PUBLISHABLE_KEY
  }
});

function renderFeed(rows) {
  const el = document.getElementById("article-feed");
  if (!el) return;
  el.innerHTML = rows.map(r => `<article><h2>${r.title}</h2><p>${r.status} · ${r.slug}</p></article>`).join("");
}

async function init() {
  renderFeed(mockFeed);
}

document.addEventListener("DOMContentLoaded", init);
