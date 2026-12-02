
"use strict";

// Get the Canvas element
const canvas = document.getElementById("mediaCanvas");

// Get the drawing context
const ctx = canvas.getContext("2d");

// Create an array for the particles
const particles = [];

// Create 40 particles
for (let i = 0; i < 40; i++) {

    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 5 + 2,
        speedX: Math.random() * 2 - 1,
        speedY: Math.random() * 2 - 1
    });

}

// Animation function
function animate() {

    // Clear the Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw and move each particle
    for (let i = 0; i < particles.length; i++) {

        let particle = particles[i];

        // Draw the particle
        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        // Set particle color
        ctx.fillStyle = "#5B6CFF";

        // Add glowing effect
        ctx.shadowColor = "#B45CFF";
        ctx.shadowBlur = 15;

        ctx.fill();

        // Turn off the glow
        ctx.shadowBlur = 0;

        // Move the particle
        particle.x = particle.x + particle.speedX;
        particle.y = particle.y + particle.speedY;

        // Bounce off the left and right sides
        if (particle.x < 0 || particle.x > canvas.width) {
            particle.speedX = -particle.speedX;
        }

        // Bounce off the top and bottom
        if (particle.y < 0 || particle.y > canvas.height) {
            particle.speedY = -particle.speedY;
        }

    }

    // Repeat the animation
    requestAnimationFrame(animate);

}

// Start the animation
animate();
