"use strict";
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let x = 50;
let y = 125;

let speed = 2;

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.arc(x, y, 25, 0, Math.PI * 2);

    ctx.fillStyle = "#5B6CFF";
    ctx.shadowColor = "#B45CFF";
    ctx.shadowBlur = 25;
    ctx.fill();
    ctx.shadowBlur = 0;

    x = x + speed;

    if (x > canvas.width - 25 || x < 25) {
        speed = -speed;
    }

    requestAnimationFrame(animate);
}

animate();
