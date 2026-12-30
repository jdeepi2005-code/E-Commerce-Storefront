const BASE_URL = "https://fakestoreapi.com";

async function request(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("We couldn't load the products. Please try again.");
  }
  return response.json();
}

export function getProducts() {
  return request(`${BASE_URL}/products`);
}

export function getProduct(id) {
  return request(`${BASE_URL}/products/${id}`);
}

export function getCategories() {
  return request(`${BASE_URL}/products/categories`);
}
