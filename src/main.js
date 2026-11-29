import {
  fetchAndRenderProducts,
  filetrAndRenderProducts,
  searchAndRenderProducts,
  sortAndRenderProducts,
} from "./ui/render.js";
import { openDialog, closeDialog } from "./ui/modals.js";
import { createProduct } from "./ui/products.js";

const search = document.getElementById("search");
const availablity = document.getElementById("filter");
const sort = document.getElementById("sort");
const closeBtn = document.getElementById("closebtn");
const darkMode = document.getElementById("theme");
const refresh = document.getElementById("refresh");
const addForm = document.getElementById("addform");
const titleInput = document.getElementById("titleinput");
const titleError = document.getElementById("titleerror");
const descriptionInput = document.getElementById("descriptioninput");
const priceInput = document.getElementById("priceinput");
const descError = document.getElementById("descerror");
const priceError = document.getElementById("priceerror");
const productSelect = document.getElementById("productselect")


const validateInput = () => {
  if (titleInput.value.length < 3 || titleInput.value.length > 80) {
    titleError.classList.remove("hidden");
    titleError.textContent = "Title must be between 3 and 80 letters";
    return false
  }
  else{
    titleError.classList.add("hidden");
  }
  if (descriptionInput.value.length <= 10) {
    descError.classList.remove("hidden");
    descError.textContent = "description must be atleast 10 letters";
    return false
  }
  else{
    descError.classList.add("hidden");
  }
  if (priceInput.value <= 0) {
    priceError.classList.remove("hidden");
    priceError.textContent = "price must be above 0";
    return false
    
  }
  else{
    priceError.classList.add("hidden");
  }
  return true
};

const submitForm = () => {
  const data = {}
  data.title = titleInput.value
  data.description = descriptionInput.value
  data.price = priceInput.value
  data.status = productSelect.value
  createProduct(data);
}


addForm.addEventListener("submit", (event) => {
  event.preventDefault();
  validateInput();
  if(validateInput){
    submitForm()
    fetchAndRenderProducts()
  }
  
});

refresh.addEventListener("click", () => {
  availablity.value = "all"
  sort.value = "date-desc"
  search.value = ""
  fetchAndRenderProducts();
});

fetchAndRenderProducts();

export function normalizeName(name) {
  if (!name || typeof name !== "string") return "";

  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

search.addEventListener("input", () => {
  const searchValue = normalizeName(search.value);
  searchAndRenderProducts(searchValue);
});

availablity.addEventListener("change", () => {
  if (availablity.value === "all") {
    fetchAndRenderProducts();
  }
  if (availablity.value === "disponible") {
    filetrAndRenderProducts("disponible");
  }
  if (availablity.value === "reserve") {
    filetrAndRenderProducts("reserve");
  }
  if (availablity.value === "vendu") {
    filetrAndRenderProducts("vendu");
  }
});

sort.addEventListener("change", () => {
  if (sort.value === "title-asc") {
    sortAndRenderProducts()
  }
});

darkMode.addEventListener("click", () => {});


