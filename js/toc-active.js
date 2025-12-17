
document.addEventListener("scroll", () => {
  const headings = document.querySelectorAll("main h2, main h3");
  const links = document.querySelectorAll(".toc-list a");

  let current = null;

  headings.forEach(h => {
    const rect = h.getBoundingClientRect();
    if (rect.top <= 120) {
      current = h.id;
    }
  });

  links.forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
});
