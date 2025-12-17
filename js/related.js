
fetch("../posts.json")
.then(r => r.json())
.then(posts => {
  const box = document.getElementById("related");
  if (!box) return;

  box.innerHTML = "<h3>İlgili Yazılar</h3>";

  const isPostPage = location.pathname.includes("/posts/");

  posts.slice(0, 3).forEach(p => {
    const a = document.createElement("a");
    a.className = "post-item";

    // normalize URL
    a.href = isPostPage ? "../" + p.url : p.url;

    a.innerHTML = `<strong>${p.title}</strong><small>${p.summary}</small>`;
    box.appendChild(a);
  });
});
