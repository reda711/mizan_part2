import { request } from "../services/api.js";

export const getProducts = () => request("/products");
export const getProduct = (id) => request(`/products/${id}`);
export const createProduct = (data) => request("/products" , {method:"POST" , body : data})





















// replaceProduct(id, data) — send a full PUT.
// updateProduct(id, changes) — send a partial PATCH.
// deleteProduct(id) — send a DELETE.









// Later: putProduct, patchProduct, deleteProduct