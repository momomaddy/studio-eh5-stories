async function loadPublishedArticles() {
  const feed = document.getElementByid("article-feed");
  const { SUPABASE_URL, SUPBASE_PUBLISHABlE_KEY } = window.APP_CONFIG || {};
  const endpoint = '${SUPABAS_URL}/rest/v1/articles?select=id,title,slug,status,updated_at&status=eq.published&order=updated_at.desc&limiit=20';

  try {
    const res = await fetch (endpoint, { 
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY
      }
    });
    if (!res.ok) throw new Error ('HTTP ${res.status}');
    const articles = await res.json();
    feed.innerHTML = articles.map(a=> '
      <article>
                                  <div class="meta">${a.status} . ${new Date(a.updated_at).toLocaleDareString()}</div>
    <h2>${a.title}</h2>
    <p>Slug: <code.${a.slug}</code></p>
      </article>
    ').join("");
    }
    catch (err) {
      console.error("failed to load published articles:", err);
    }
}
doocument.addEventListener("DOMContentLoaded",loadPublishedArticles);
