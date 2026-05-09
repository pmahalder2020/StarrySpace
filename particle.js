let stars = [];
let numStars = 1200;
let arms = 4; // number of spiral arms

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(RADIANS);

  for (let i = 0; i < numStars; i++) {
    stars.push(new Star());
  }
}

function draw() {
  background(0, 25);

  translate(width / 2, height / 2);

  // Galaxy core glow
  noStroke();
  for (let i = 60; i > 0; i -= 5) {
    fill(255, 150 - i * 2);
    circle(0, 0, i);
  }

  for (let star of stars) {
    star.update();
    star.show();
  }
}

class Star {
  constructor() {
    // Choose spiral arm
    this.arm = floor(random(arms));

    this.radius = random(20, width / 2);
    this.angle = this.arm * (TWO_PI / arms);

    // Twist factor (creates spiral shape)
    this.angle += this.radius * 0.002;

    this.speed = random(0.001, 0.004);
    this.size = random(1, 3);

    this.offset = random(1000);
  }

  update() {
    let speedFactor = map(mouseX, 0, width, 0.5, 3);

    this.angle += this.speed * speedFactor;

    // slight turbulence
    this.radius += map(noise(this.offset), 0, 1, -0.2, 0.2);
    this.offset += 0.01;
  }

  show() {
    let x = this.radius * cos(this.angle);
    let y = this.radius * sin(this.angle);

    // Distance-based color (core = bright, outer = blue)
    let d = this.radius / (width / 2);

    let r = lerp(255, 100, d);
    let g = lerp(255, 150, d);
    let b = lerp(200, 255, d);

    noStroke();
    fill(r, g, b, 200);
    circle(x, y, this.size);
  }
}