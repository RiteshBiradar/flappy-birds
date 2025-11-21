const bird = document.getElementById("bird");
const upBtn = document.getElementById("up");
const downBtn = document.getElementById("down");

let offset= 0;
let scale = 100;

bird.style.transition = "transform 0.3s ease";
upBtn.addEventListener("click",()=>{
    offset-=scale;
    bird.style.transform = `translateY(${offset}px)`;
})
downBtn.addEventListener("click",()=>{
    offset+=scale;
    bird.style.transform = `translateY(${offset}px)`;
})