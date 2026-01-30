function setMsg(el, type, text) {
  el.className = "msg " + (type === "ok" ? "ok" : "err");
  el.textContent = text;
}

function getApiBase() {
  // Если фронт открыт с http://localhost:3000 — base будет тот же
  return "";
}

async function apiPost(path, body) {
  const res = await fetch(getApiBase() + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, data };
}

async function apiGet(path) {
  const token = localStorage.getItem("token");
  const res = await fetch(getApiBase() + path, {
    headers: token ? { "Authorization": "Bearer " + token } : {}
  });
  const data = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, data };
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "/login.html";
}
