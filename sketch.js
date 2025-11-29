// Amyla Moore
let fizz = []

function setup() {
  createCanvas(800, 1000)
  
  for (let i = 0; i < 1000; i++) {
    fizz.push(new SodaFizz())
  }
}

function draw() {
  background(180, 233, 255)
  
  stroke(240)
  strokeWeight(10)
  fill(166, 191, 180) 
  quad(200, 300, 600, 300, 550, 900, 250, 900)

  noStroke()
  fill(217, 17, 17) 
  quad(500, 50, 270, 890, 300, 890, 530, 50)
  rect(500, 50, 200, 30)
  
  fill(97, 42, 0, 240) 
  quad(215, 400, 585, 400, 545, 895, 255, 895)

  fill(167, 84, 24, 150)
  square(230, 410, 100, 10)
  square(350, 410, 100, 10)
  square(470, 410, 100, 10)

  for (let SodaFizz of fizz) {
    SodaFizz.fizzyMovment()
    SodaFizz.fizzyParticles()
  }  
}

class SodaFizz {
  constructor() {
    this.x = random(width)
    this.y = random(height)
    this.size = random(20)
    this.speedW = random(-0.5, 0.5)
    this.speedH = random(-0.5, 0.5)
  }
  
  fizzyMovment() {
    this.x += this.speedW
    this.y += this.speedH

    if (this.x < 220) 
      this.x = -10
    
    if (this.x > 580) 
      this.x = 900
    
    if (this.y < 360) 
      this.y = 400
    
    if (this.y > 400) 
      this.y = 400
  }
  
  fizzyParticles() {
    noStroke()
    fill(252, 244, 227)
    circle(this.x, this.y, this.size)
  }
}