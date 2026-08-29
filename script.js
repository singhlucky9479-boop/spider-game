const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Pointer object for mouse & touch
const pointer = {
  x: canvas.width / 2,
  y: canvas.height / 2
};

// Update pointer position
function setPointer(x, y) {
  pointer.x = x;
  pointer.y = y;
}

// 1. Desktop Mouse Events
window.addEventListener('mousemove', (e) => {
  setPointer(e.clientX, e.clientY);
});

// 2. Mobile Touch Events
window.addEventListener('touchstart', (e) => {
  if (e.touches.length > 0) {
    setPointer(e.touches[0].clientX, e.touches[0].clientY);
  }
});

window.addEventListener('touchmove', (e) => {
  if (e.touches.length > 0) {
    setPointer(e.touches[0].clientX, e.touches[0].clientY);
  }
});

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Spider Web Points Setup
const numPoints = 35;
const points = [];

for (let i = 0; i < numPoints; i++) {
  points.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 1.5,
    vy: (Math.random() - 0.5) * 1.5
  });
}

// Main Animation Loop
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw & Update Spider Network Points
  for (let i = 0; i < numPoints; i++) {
    let p = points[i];

    p.x += p.vx;
    p.y += p.vy;

    // Bounce off edges
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.width) p.vy *= -1;

    // Connect points to pointer (Mouse / Finger Touch)
    let dx = pointer.x - p.x;
    let dy = pointer.y - p.y;
    let dist = Math.sqrt(dx * dx + dy * dy);

    // Draw Spider leg/line if close to cursor/touch
    if (dist < 180) {
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(pointer.x, pointer.y);
      ctx.strokeStyle = `rgba(255, 255, 255, ${1 - dist / 180})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Connect points between themselves
    for (let j = i + 1; j < numPoints; j++) {
      let p2 = points[j];
      let pDistance = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);

      if (pDistance < 100) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.4 - pDistance / 250})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }

    // Draw core nodes
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }

  requestAnimationFrame(animate);
}

animate();
