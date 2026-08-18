// Change this to your backend URL (localhost while developing, real domain in production)
const API_BASE = "http://localhost:8000";

async function loadCompanies() {
  const res = await fetch(`${API_BASE}/api/companies`);
  const companies = await res.json();
  const select = document.getElementById("companySelect");
  select.innerHTML = companies
    .map((c) => `<option value="${c.symbol}">${c.symbol} - ${c.name}</option>`)
    .join("");
}

async function loadNews() {
  const symbol = document.getElementById("companySelect").value;
  const res = await fetch(`${API_BASE}/api/news/${symbol}`);
  const news = await res.json();
  const list = document.getElementById("newsList");

  if (news.length === 0) {
    list.innerHTML = "<p>No news found.</p>";
    return;
  }

  list.innerHTML = news
    .map(
      (n) => `
      <div class="card ${n.sentiment}">
        <strong>${n.title}</strong>
        <p>${n.summary}</p>
        <div class="source">${n.source} · ${new Date(n.published_at).toLocaleDateString()}</div>
      </div>`
    )
    .join("");
}

loadCompanies();
