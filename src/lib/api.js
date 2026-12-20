import axios from "axios";

// Single Axios instance for the FakeStore API. Used in the browser (product
// pages) and on the server (the Stripe route re-fetches real prices).
export const fakeStore = axios.create({
  baseURL: "https://fakestoreapi.com",
  timeout: 10000,
});

export async function getProducts(config) {
  const { data } = await fakeStore.get("/products");
  if (!Array.isArray(data)) {
    throw new Error("Unexpected response from the product API.");
  }
  return data;
}
