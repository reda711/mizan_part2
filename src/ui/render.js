import { createProduct, getProducts } from "./products.js";
import { normalizeName } from "../main.js";
const container = document.getElementById("list");



export const productRender = (array) => {
    container.innerHTML = "";

  array.forEach((product) => {
    /*
      "id": "1",
      "title": "Bague en or 18 carats",
      "description": "Bague solitaire, or jaune 18 carats, taille 52.",
      "price": 4200,
      "status": "disponible"
        */
    const li = document.createElement("li");
    li.className = "card";
    const firstdiv = document.createElement("div");
    firstdiv.classList = "row";
    const star = document.createElement("button");
    star.className = "icon";
    star.textContent = "☆";
    const h3 = document.createElement("h3");
    h3.textContent = product.title;
    firstdiv.append(h3, star);
    const desc = document.createElement("p");
    desc.textContent = product.description;
    const seconddiv = document.createElement("div");
    seconddiv.classList = "row";
    const price = document.createElement("strong");
    price.textContent = `${product.price} MAD`;
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = product.status;
    seconddiv.append(price, badge);
    const thirddiv = document.createElement("div");
    thirddiv.className = "actions";
    const detail = document.createElement("button");
    detail.textContent = "Détail";
    const edit = document.createElement("button");
    edit.textContent = "Modifier";
    const prix = document.createElement("button");
    prix.textContent = "Prix";
    const etat = document.createElement("select");
    etat.name = "etat";
    const option1 = document.createElement("option");
    option1.textContent = "disponible";
    option1.value = "disponible"
    const option2 = document.createElement("option");
    option2.textContent = "reserve";
    option2.value = "reserve"
    const option3 = document.createElement("option");
    option3.textContent = "vendu";
    option3.value = "vendu"
    etat.append(option1, option2, option3);
    etat.value = product.status
    const del = document.createElement("button");
    del.textContent = "Supprimer";
    del.style.color = "red";
    del.style.borderColor = "red";
    thirddiv.append(detail, edit, prix, etat, del);
    li.append(firstdiv, desc, seconddiv, thirddiv);
    container.appendChild(li);
  });
};
export const fetchAndRenderProducts = async () => {
  try {
    const data = await getProducts();
    productRender(data);
  } catch (error) {
    console.error(error);
    const p = document.createElement("p");
    p.textContent = error?.message
      ? error.message
      : "oops , something went wrong ...";
    container.appendChild(p);
  }
};

export const searchAndRenderProducts = async (value) => {
  try {
    const data = await getProducts();
    const searched = data.filter((element) =>
      normalizeName(element.title).includes(value),
    );

    productRender(searched);
  } catch (error) {
    console.error(error);
    const p = document.createElement("p");
    p.textContent = error?.message
      ? error.message
      : "oops , something went wrong ...";
    container.appendChild(p);
  }
};
    

export const filetrAndRenderProducts = async (status) => {
  try{
    const data = await getProducts()
    const filtered = data.filter((element) => element.status === status)
    return productRender(filtered)
  }catch (error) {
    console.error(error);
    const p = document.createElement("p");
    p.textContent = error?.message
      ? error.message
      : "oops , something went wrong ...";
    container.appendChild(p);
  }
}

export const sortAndRenderProducts = async () => {
  try{
  const data = await getProducts()
  const sortedProducts = data.sort((a, b) => a.title.localeCompare(b.title))
  return productRender(sortedProducts)
} catch(error){
  console.error(error)
  const p = document.createElement("p");
    p.textContent = error?.message
      ? error.message
      : "oops , something went wrong ...";
    container.appendChild(p);
}
}