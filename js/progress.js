(()=>{
const bar=document.getElementById("progress-bar");
if(!bar)return;
window.addEventListener("scroll",()=>{
 const h=document.documentElement;
 const p=(h.scrollTop/(h.scrollHeight-h.clientHeight))*100;
 bar.style.width=p+"%";
});
})();