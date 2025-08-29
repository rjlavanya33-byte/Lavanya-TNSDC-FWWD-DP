// Auto update year
document.getElementById("year").textContent = new Date().getFullYear();

// Handle contact form submission
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  alert("Message sent successfully!");
  this.reset();
});

// Unique animated background (floating particles)
const canvas = document.getElementById("bgCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
  constructor(x, y, dx, dy, size, color) {
    this.x = x; this.y = y;
    this.dx = dx; this.dy = dy;
    this.size = size; this.color = color;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
  update() {
    this.x += this.dx;
    this.y += this.dy;

    if (this.x < 0 || this.x > canvas.width) this.dx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.dy *= -1;

    this.draw();
  }
}

// Create particles
for (let i = 0; i < 60; i++) {
  let size = Math.random() * 3 + 1;
  let x = Math.random() * canvas.width;
  let y = Math.random() * canvas.height;
  let dx = (Math.random() - 0.5) * 1.5;
  let dy = (Math.random() - 0.5) * 1.5;
  let color = "rgba(255,255,255,0.7)";
  particles.push(new Particle(x, y, dx, dy, size, color));
}

// Animate background
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => p.update());
  requestAnimationFrame(animate);
}
animate();

// Adjust on resize
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});