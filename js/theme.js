(()=>{
const body=document.body;
if(localStorage.theme==="dark") body.classList.add("dark");
window.toggleTheme=()=>{
 body.classList.toggle("dark");
 localStorage.theme=body.classList.contains("dark")?"dark":"light";
};
})();