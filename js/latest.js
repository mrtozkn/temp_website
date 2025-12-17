fetch("posts.json")
.then(r=>r.json())
.then(posts=>{
  const box = document.getElementById("latest");
  if(!box) return;

  posts.slice(0,3).forEach(p=>{
    const a = document.createElement("a");
    a.href = p.url;
    a.className = "post-item";

    const date = p.updated_at || "";
    const read = p.reading || "";

    a.innerHTML = `
      <strong>${p.title}</strong>
      <div class="badges">
        <span>${date}</span>
        <span>${read}</span>
      </div>
      <small>${p.summary}</small>
    `;

    box.appendChild(a);
  });

  const more = document.createElement("a");
  more.href = "yazilar.html";
  more.className = "more-link";
  more.textContent = "Tüm yazılar →";
  box.parentNode.appendChild(more);
});
