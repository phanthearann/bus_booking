const API = "http://localhost:5000/api/auth";

async function post(path, data) {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new Error(body.message || "Something went wrong. Try again.");
  return body;
}

export const login = (data) => post("/login", data);
export const register = (data) => post("/register", data);
