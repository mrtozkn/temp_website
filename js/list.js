fetch("posts.json")
.then(r=>r.json())
.then(posts=>{
  const list=document.getElementById("posts");
  const search=document.getElementById("search");

  function render(q=""){
    list.innerHTML="";
    posts.filter(p=>
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      (p.tags || []).join(" ").includes(q)
    ).forEach(p=>{
      const a=document.createElement("a");
      a.href=p.url;
      a.className="post-item";

      const tags = (p.tags || []).map(t =>
        `<span class="tag">#${t}</span>`
      ).join(" ");

      a.innerHTML = `
        <strong>${p.title}</strong>
        <div class="post-tags">${tags}</div>
        <small>${p.summary}</small>
      `;

      list.appendChild(a);
    });
  }

  search.addEventListener("input",e=>render(e.target.value.toLowerCase()));
  render();
});
