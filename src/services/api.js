const BASE_URL = "http://localhost:3000";
const TIMEOUT = 8000;

function errormaker(type, status, message) {
  return { type, status, message };
}

function httperror(status) {
  if (status >= 500)
    return "the web server cannot handle your request right now";
  if (status === 404) return "Not found";
  return `Request failed (error ${status})`;
}

export async function request(path, { method = "GET", headers, body } = {}) {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    throw errormaker("offline", 0, "You are offline");
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);

  let res;
  try {
    res = await fetch(BASE_URL + path, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch (error) {
    if (error.name === "AbortError") {
      throw errormaker("timeout", 0, "The request timed out.");
    }
    throw errormaker(
      "network",
      0,
      "Server not reachable. Check your connection.",
    );
  } finally {
    clearTimeout(timer);
  }

  if (!res.ok) {
    throw errormaker("http", res.status, httperror(res.status));
  }
  try {
    return await res.json();
  } catch {
    throw fail("parse", res.status);
  }
}
