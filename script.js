const bird = document.getElementById("bird");
const upBtn = document.getElementById("up");
const downBtn = document.getElementById("down");
const pillar1 = document.getElementById("pillar1");
const pillar2 = document.getElementById("pillar2");

let offset = 0;
let x = 0;
const scale = 100;
const speed = 3;
bird.style.transition = "transform 0.3s ease";

upBtn.addEventListener("click", () => {
  offset -= scale;
  bird.style.transform = `translateX(${x}px) translateY(${offset}px)`;
});

downBtn.addEventListener("click", () => {
  offset += scale;
  bird.style.transform = `translateX(${x}px) translateY(${offset}px)`;
});

function isColliding(a, b) {
  const r1 = a.getBoundingClientRect();
  const r2 = b.getBoundingClientRect();

  return !(
    r1.right < r2.left ||
    r1.left > r2.right ||
    r1.bottom < r2.top ||
    r1.top > r2.bottom
  );
}

let gameOver = false;
let collisionLoop;

function startCollisionCheck() {
    collisionLoop = setInterval(() => {
        if (isColliding(bird, pillar1) || isColliding(bird, pillar2)) {
            gameOver = true;
            clearInterval(collisionLoop);
            alert("Game Over!");
            resetGame();
        }
    }, 50);
}

startCollisionCheck();

function resetGame() {
    gameOver = false;
    x = 0;
    offset = 0;
    bird.style.transform = `translateX(-50px) translateY(0px)`;
    move();
    startCollisionCheck();
}
function move() {
    if (gameOver) return;
    x += speed;
    bird.style.transform = `translateX(${x}px) translateY(${offset}px)`;
    requestAnimationFrame(move);
}

move();
