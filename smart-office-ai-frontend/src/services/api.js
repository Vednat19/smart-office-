const BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  if (!res.ok) {
    const errorData = await res.text().then((text) => {
      try {
        return JSON.parse(text);
      } catch {
        return { error: text || "Request failed" };
      }
    });
    throw new Error(errorData.error || `Request to ${path} failed with status ${res.status}`);
  }

  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return res.json();
  }

  return res.text();
}

export default { request, BASE_URL };
