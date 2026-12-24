const saveButton = document.querySelector("#save-button");
const toast = document.querySelector("#toast");
const moreButton = document.querySelector("#more-button");

saveButton.addEventListener("click", () => {
  const label = saveButton.querySelector("span");
  const saved = saveButton.classList.toggle("saved");
  label.textContent = saved ? "Saved" : "Save";
  toast.textContent = saved ? "Profile saved" : "Profile removed";
  toast.classList.add("visible");
  window.setTimeout(() => toast.classList.remove("visible"), 1800);
});

moreButton.addEventListener("click", () => {
  toast.textContent = "View in Chrome on desktop for all profile options";
  toast.classList.add("visible");
  window.setTimeout(() => toast.classList.remove("visible"), 2200);
});
