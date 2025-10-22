const source = document.getElementById("source");
const target = document.getElementById("target");

source.addEventListener("dragstart", function (e) {
  e.dataTransfer.setData("text/plain", "copy-box");
});

target.addEventListener("dragover", function (e) {
  e.preventDefault();
});

target.addEventListener("drop", function (e) {
  e.preventDefault();

  if (target.querySelector(".cloned")) {
    alert("Item already dropped!");
    return;
  }

  const copy = source.cloneNode(true);
  copy.classList.add("cloned");
//   clone.removeAttribute('id');
  copy.id = "copy-" + Date.now();
  copy.style.backgroundColor = "orange";

  copy.setAttribute("draggable", "true");

  copy.addEventListener("dragstart", function (e) {
    e.dataTransfer.setData("text/plain", "copy-box");
  });

  target.appendChild(copy);
});
