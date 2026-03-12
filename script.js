/* ================= PAGE INTRO ================= */

window.addEventListener("load",()=>{

document.body.classList.add("loading");

setTimeout(()=>{

document.body.classList.add("loaded");
document.body.classList.remove("loading");

},500);

});


/* ================= DARK MODE TOGGLE ================= */

const toggle = document.getElementById("darkToggle");

let savedTheme = localStorage.getItem("theme");

if(savedTheme === "light"){

document.body.classList.add("light-mode");
toggle.textContent = "🌙";

}else{

toggle.textContent = "💡";

}

toggle.addEventListener("click",()=>{

document.body.classList.toggle("light-mode");

toggle.classList.add("spin");
toggle.classList.add("toggle-press");

setTimeout(()=>{
toggle.classList.remove("spin");
toggle.classList.remove("toggle-press");
},800);

if(document.body.classList.contains("light-mode")){

toggle.textContent="🌙";
localStorage.setItem("theme","light");

}else{

toggle.textContent="☀️";
localStorage.setItem("theme","dark");

}

});


/* ================= SMOOTH NAVBAR SCROLL ================= */

const links = document.querySelectorAll(".nav-links a");

links.forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

target.scrollIntoView({
behavior:"smooth"
});

});

});


/* ================= HERO VIDEO SCROLL EFFECT ================= */

const heroVideo = document.querySelector(".hero-video");
const heroSection = document.querySelector(".hero");

window.addEventListener("scroll", () => {

let scrollY = window.scrollY;
let heroHeight = heroSection.offsetHeight;

/* only apply effect while inside hero section */
if(scrollY <= heroHeight){

/* SCALE EFFECT */
let scale = 1 + scrollY * 0.00018;
scale = Math.min(scale, 6.15);

heroVideo.style.transform = `scale(${scale})`;
}
});