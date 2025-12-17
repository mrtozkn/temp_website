
document.addEventListener("DOMContentLoaded", () => {
  const toc = document.getElementById("toc");
  if (!toc) return;

  const headers = document.querySelectorAll("main h2, main h3");
  if (!headers.length) return;

  const ul = document.createElement("ul");
  ul.className = "toc-list";

  headers.forEach(h => {
    const id = h.textContent
      .toLowerCase()
      .replace(/[^a-z0-9ğüşöçı ]/gi, "")
      .replace(/\s+/g, "-");

    h.id = id;

    const li = document.createElement("li");
    li.className = h.tagName === "H3" ? "toc-h3" : "toc-h2";

    const a = document.createElement("a");
    a.href = "#" + id;
    a.textContent = h.textContent;

    li.appendChild(a);
    ul.appendChild(li);
  });

  toc.innerHTML = "<strong>İçindekiler</strong>";
  toc.appendChild(ul);
});
