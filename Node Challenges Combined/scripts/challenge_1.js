const form = document.getElementById("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const formData = new FormData(form);

  const size = formData.get("size-select");
  const innerText = formData.get("inner-text");

  clearContents();
  createTag(size, innerText);
});

function createTag(size, text) {
  const parent = document.querySelector(".generated-header");
  const headerTag = document.createElement(`h${size}`);
  headerTag.innerText = text;
  parent.appendChild(headerTag);
}

function clearContents() {
  const parent = document.querySelector(".generated-header");
  const child = parent.children;
  if (child.length != 0) {
    parent.innerHTML = "";
  }
}
