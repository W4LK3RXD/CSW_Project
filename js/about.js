
"use strict";

// Get the Canvas element
const canvas = document.getElementById("aboutCanvas");

// Get the drawing context
const ctx = canvas.getContext("2d");

// Set the Canvas size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

// Set the initial Canvas size
resizeCanvas();

// Update the Canvas size when the window changes
window.addEventListener("resize", resizeCanvas);

// Create an array for the particles
const particles = [];

// Create 60 particles
for (let i = 0; i < 60; i++) {

    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 4 + 2,
        speed: Math.random() * 1 + 0.5
    });

}

// Animation function
function animate() {

    // Clear the Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw each particle
    for (let i = 0; i < particles.length; i++) {

        let particle = particles[i];

        // Create the particle
        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        // Set the particle color and glow
        ctx.fillStyle = "#5B6CFF";
        ctx.shadowColor = "#B45CFF";
        ctx.shadowBlur = 15;

        // Draw the particle
        ctx.fill();

        // Turn off the glow
        ctx.shadowBlur = 0;

        // Move the particle upward
        particle.y = particle.y - particle.speed;

        // Reset the particle at the bottom
        if (particle.y < 0) {

            particle.y = canvas.height;
            particle.x = Math.random() * canvas.width;

        }

    }

    // Repeat the animation
    requestAnimationFrame(animate);

}

// Start the animation
animate();
