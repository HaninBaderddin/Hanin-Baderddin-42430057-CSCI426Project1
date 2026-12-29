// One small API client keeps URLs, headers, and error handling consistent across the React app.
const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";
const SERVER_URL = API_URL.replace(/\/api$/, "");

export const imageUrl = (filename) => `${SERVER_URL}/uploads/${filename}`;

export async function api(path, options = {}) {
  const token = sessionStorage.getItem("salt-auth-token");
  const headers = { ...options.headers };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (options.body && !(options.body instanceof FormData)) headers["Content-Type"] = "application/json";

  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const payload = response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || "Something went wrong. Please try again.");
  return payload;
}

export const uploadImage = (file) => {
  const form = new FormData();
  form.append("image", file);
  return api("/admin/uploads", { method: "POST", body: form });
};
