import {Pane} from 'https://cdn.jsdelivr.net/npm/tweakpane@4.0.5/dist/tweakpane.min.js';

const canvas = document.getElementById("canvas");

canvas.width = 800;
canvas.height = 600;

const ctx = canvas.getContext("2d");

const pane = new Pane({
    title: 'Force Parameters',
    expanded: true,
});

const ball = {
    x: 300,
    y: 300,
    vx: 0,
    vy: 0,
};

const target = {
    x: 300,
    y: 200
};

const spring = {
    k: 0.5,
    d: 0.8,
    mass: 3
};

pane.addBinding(spring, 'k' , {
  min: 0,
  max: 10,
  step: 0.01
})
pane.addBinding(spring, 'd', {
  min: 0,
  max: 1,
  step: 0.01
})
pane.addBinding(spring, 'mass', {
  min: 0,
  max: 100,
  step: 5
})

canvas.addEventListener("click", function(e) {
    console.log("clicked!", e.clientX, e.clientY);
    const rect = canvas.getBoundingClientRect();
    target.x = e.clientX - rect.left
    target.y = e.clientY - rect.top;
})

function draw(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 2. draw target
    ctx.beginPath();
    ctx.arc(target.x, target.y, 20, 0, 2 * Math.PI);
    ctx.strokeStyle = "tomato";
    ctx.lineWidth = 2;
    ctx.stroke();

    // 3. draw ball
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, 20, 0, 2 * Math.PI);
    ctx.fillStyle = "steelblue";
    ctx.fill();
}

function update(){
    const dx = target.x - ball.x;
    const dy = target.y - ball.y;

    const ax = (spring.k * dx) / spring.mass;
    const ay = (spring.k * dy) / spring.mass;

    ball.vx = (ball.vx + ax) * spring.d;
    ball.vy = (ball.vy + ay) * spring.d;

    ball.x += ball.vx
    ball.y += ball.vy
}

function loop(timestamp){
    update()
    draw()
    requestAnimationFrame(loop)
}

requestAnimationFrame(loop)
