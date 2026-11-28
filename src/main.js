import {
  fetchAndRenderProducts,
  filetrAndRenderProducts,
  searchAndRenderProducts,
} from "./ui/render.js";
const search = document.getElementById("search");
const add = document.getElementById("new");
const availablity = document.getElementById("filter");
const sort = document.getElementById("sort")
const dialog = document.getElementById("dialog")
const closebtn = document.getElementById("closebtn")
const overlay = document.getElementById("overlay")


closebtn.addEventListener("click", () => {
  dialog.style.display = "none"
  overlay.classList.toggle("overlay")
});


add.addEventListener("click", () => {
  dialog.style.display= "grid"
  overlay.classList.toggle("overlay")
});

export function normalizeName(name) {
  if (!name || typeof name !== "string") return "";

  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase()
}

fetchAndRenderProducts();

search.addEventListener("input", () => {
  const searchValue = normalizeName(search.value);
  searchAndRenderProducts(searchValue);
});

const darkMode = document.getElementById("theme");

darkMode.addEventListener("click", () => {});

availablity.addEventListener("change", () => {
  if (availablity.value === "all") {
    fetchAndRenderProducts();
  }
  if (availablity.value === "disponible") {
    filetrAndRenderProducts("disponible");
  }
  if (availablity.value === "reserve") {
    filetrAndRenderProducts("réservé");
  }
  if (availablity.value === "vendu") {
    filetrAndRenderProducts("vendu");
  }
});


sort.addEventListener("change" , () => {
    if(sort.value === "title-asc"){

    }
})