const add = document.getElementById("new");
const dialog = document.getElementById("dialog")
const overlay = document.getElementById("overlay")

export const closeDialog = closebtn.addEventListener("click", () => {
  dialog.style.display = "none"
  overlay.classList.toggle("overlay")
});


export const openDialog = add.addEventListener("click", () => {
  dialog.style.display= "grid"
  overlay.classList.toggle("overlay")
});
