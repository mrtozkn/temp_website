const text=document.querySelector(".post").innerText;
const words=text.trim().split(/\s+/).length;
document.getElementById("reading").textContent=Math.ceil(words/200)+" dk okuma";
