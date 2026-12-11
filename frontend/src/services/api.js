const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const request = async (path, options = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      signal: controller.signal,
      ...options,
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(payload.message || "Request failed");
      error.status = response.status;
      error.errors = payload.errors || null;
      throw error;
    }

    return payload;
  } finally {
    clearTimeout(timeoutId);
  }
};

export const fetchCategories = () => request("/categories");

export const fetchProducts = (params = {}) => {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  });
  const query = searchParams.toString();
  return request(`/products${query ? `?${query}` : ""}`);
};

export const fetchProductDetail = (identifier) => request(`/products/${identifier}`);

export const submitOrder = (orderPayload) =>
  request("/orders", {
    method: "POST",
    body: JSON.stringify(orderPayload),
  });

export const sendContactMessage = (contactPayload) =>
  request("/contact", {
    method: "POST",
    body: JSON.stringify(contactPayload),
  });

export const subscribeToNewsletter = (email) =>
  request("/newsletter", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
