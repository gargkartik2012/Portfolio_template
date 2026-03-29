const canvas = document.getElementById('three-canvas');
const ctx = canvas.getContext('2d', { alpha: true });
ctx.imageSmoothingEnabled = false;

const root = document.documentElement;
function speakPointer(x, y) {
    root.style.setProperty('--pointer-x', `${x}px`);
    root.style.setProperty('--pointer-y', `${y}px`);
}

document.addEventListener('pointermove', (event) => {
    speakPointer(event.clientX, event.clientY);
});

window.addEventListener('pointerleave', () => {
    speakPointer(window.innerWidth / 2, window.innerHeight / 2);
});

const actors = [];

function sizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    actors.forEach(actor => actor.handleResize());
}

sizeCanvas();
window.addEventListener('resize', sizeCanvas);
speakPointer(window.innerWidth / 2, window.innerHeight / 2);

const debugDiv = document.createElement('div');
debugDiv.style.cssText = 'position:fixed;bottom:20px;right:20px;width:360px;max-height:320px;overflow:auto;background:rgba(10,10,10,0.95);color:#f4f4f4;padding:16px;border-left:4px solid #ffaa44;font-family:"Courier New",monospace;font-size:12px;z-index:999;';
document.body.appendChild(debugDiv);

function logDebug(message) {
    const stamp = new Date().toLocaleTimeString();
    debugDiv.innerHTML = `<div style="color:#ffaa44">[${stamp}]</div>${message}<hr style="border:0;border-top:1px solid rgba(255,170,68,0.3);margin:8px 0;">` + debugDiv.innerHTML;
    debugDiv.innerHTML = debugDiv.innerHTML.slice(0, 4000);
}

const runnerFrames = [
    [[0,8,1,1,'#ff6600'], [2,6,2,3,'#cc5500'], [1,3,3,4,'#ffd700'], [-1,10,1,1,'#ff6600'], [1,10,1,1,'#ff6600']],
    [[0,8,1,1,'#ff6600'], [2,6,2,3,'#cc5500'], [1,3,3,4,'#ffd700'], [-1,11,1,2,'#ff6600'], [1,9,1,2,'#ff6600']],
    [[0,8,1,1,'#ff6600'], [2,6,2,3,'#cc5500'], [1,3,3,4,'#ffd700'], [-2,10,1.5,1,'#ff6600'], [2,10,1.5,1,'#ff6600']],
    [[0,8,1,1,'#ff6600'], [2,6,2,3,'#cc5500'], [1,3,3,4,'#ffd700'], [-1,9,1,2,'#ff6600'], [1,11,1,2,'#ff6600']],
    [[0,8,1,1,'#ff6600'], [1.5,6.5,2.5,2.5,'#cc5500'], [1,3,3,4,'#ffd700'], [-0.5,10.5,1.5,1.5,'#ff6600'], [0.5,10.5,1.5,1.5,'#ff6600']],
    [[0,8,1,1,'#ff6600'], [2.5,6,1.5,3,'#cc5500'], [1,3.5,3,3.5,'#ffd700'], [-2,9.5,1.5,1.5,'#ff6600'], [2,11,1.5,1.5,'#ff6600']],
    [[0,8,1,1,'#ff6600'], [1.8,7,2.2,2.8,'#cc5500'], [1,3,3.2,4,'#ffd700'], [-1.2,10,1.3,1.7,'#ff6600'], [1.2,10.5,1.3,1.7,'#ff6600']],
    [[0,8,1,1,'#ff6600'], [1.2,6.8,2.4,2.5,'#cc5500'], [1,3.1,3.3,4.1,'#ffd700'], [-1.6,9.8,1.5,1.6,'#ff6600'], [1.6,10.2,1.4,1.8,'#ff6600']]
];

const soldierFrames = [
    [[0,7,1.2,1.2,'#4a5d3d'], [0,4,2,2.5,'#2f4f2f'], [-1.5,9,0.8,0.8,'#2f2f2f'], [1.5,2,0.3,1.8,'#333']],
    [[0,7,1.2,1.2,'#4a5d3d'], [0,4,2,2.5,'#2f4f2f'], [-1.6,8.8,0.9,0.9,'#2f2f2f'], [1.6,1.8,0.3,2,'#333']],
    [[0,7,1.2,1.2,'#4a5d3d'], [0,4,2,2.5,'#2f4f2f'], [-1.4,9.2,0.7,0.7,'#2f2f2f'], [1.4,2.2,0.4,1.6,'#333']],
    [[0,7,1.2,1.2,'#4a5d3d'], [0,4,2,2.5,'#2f4f2f'], [-1.5,9,0.8,0.8,'#2f2f2f'], [1.6,2,0.3,1.8,'#333']],
    [[0,7,1.2,1.2,'#4a5d3d'], [0,4,2,2.5,'#2f4f2f'], [-1.6,8.8,0.9,0.9,'#2f2f2f'], [1.4,2.2,0.4,1.6,'#333']],
    [[0,7,1.2,1.2,'#4a5d3d'], [0,4,2,2.5,'#2f4f2f'], [-1.4,9.2,0.7,0.7,'#2f2f2f'], [1.6,1.8,0.3,2,'#333']],
    [[0,7.4,1.4,1.4,'#4a5d3d'], [0,4.2,2.2,2.7,'#2f4f2f'], [-1.2,9.1,0.8,0.8,'#2f2f2f'], [1.2,1.9,0.4,1.9,'#333']],
    [[0,7.1,1.1,1.1,'#4a5d3d'], [0,4.1,1.8,2.3,'#2f4f2f'], [-1.1,8.9,0.75,0.75,'#2f2f2f'], [1.4,2,0.35,1.7,'#333']]
];

const parachuteFrames = [
    [[-6,-4,12,1,'#ffdd44'], [-7,-3,14,2,'#742d14'], [-8,-1,16,2,'#222'], [0,0.5,1.5,2,'#2f4f2f'], [0,3,3,2,'#ff6600']],
    [[-5,-3,10,1,'#ffdd44'], [-6,-2,12,2,'#742d14'], [-8,0,16,2,'#222'], [0,0.6,1.5,2,'#2f4f2f'], [0,3.5,3,2,'#ff6600']],
    [[-7,-4.5,14,1,'#ffdd44'], [-8,-3,16,2,'#742d14'], [-7.5,-0.5,15,2,'#222'], [0,1,1.2,2,'#2f4f2f'], [0,4,3.2,2,'#ff6600']]
];

const particles = [];
const tracers = [];

function drawSprite(x, y, scale, frames, frameIndex, options = {}) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const frame = frames[Math.floor(frameIndex) % frames.length];
    if (!frame) {
        ctx.restore();
        return;
    }

    if (options.shadow !== false) {
        ctx.shadowColor = options.shadowColor || '#000';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 6;
    } else {
        ctx.shadowColor = 'transparent';
    }

    frame.forEach(([px, py, pw, ph, color]) => {
        ctx.fillStyle = color;
        ctx.shadowColor = color === '#ffd700' ? '#ffaa00' : ctx.shadowColor;
        ctx.shadowBlur = 12;
        ctx.fillRect(px * 4, py * 4, pw * 4, ph * 4);
    });

    if (options.outline) {
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(255, 170, 68, 0.85)';
        ctx.lineWidth = 2;
        ctx.strokeRect(-30, -40, 60, 80);
    }

    ctx.restore();
}

class Actor {
    constructor(config) {
        this.id = config.id;
        this.frames = config.frames;
        this.scale = config.scale || 1;
        this.x = config.x || 0;
        this.y = config.y || 0;
        this.frameSpeed = config.frameSpeed || 0.25;
        this.frameOffset = config.frameOffset || 0;
        this.options = config.options || {};
        this.updateFn = config.update;
        this.resizeFn = config.onResize;
        this.postDraw = config.postDraw;
    }

    update(info) {
        this.updateFn?.(this, info);
    }

    handleResize() {
        this.resizeFn?.(this);
    }

    draw(info) {
        const index = this.frameOffset + info.frame * this.frameSpeed;
        drawSprite(this.x, this.y, this.scale, this.frames, index, this.options);
        this.postDraw?.(this, info);
    }
}

function spawnTracer(x, y, vx, vy) {
    tracers.push({ x, y, vx, vy, life: 1 });
}

function emitParticles() {
    if (particles.length > 800) return;
    for (let i = 0; i < 6; i += 1) {
        particles.push({
            x: Math.random() * canvas.width,
            y: -10,
            vx: (Math.random() - 0.5) * 4,
            vy: 1 + Math.random() * 3,
            life: 1,
            decay: 0.008 + Math.random() * 0.009,
            hue: 20 + Math.random() * 40,
            type: Math.random() > 0.5 ? 'leaf' : 'spark'
        });
    }
}

function updateParticles() {
    for (let i = particles.length - 1; i >= 0; i -= 1) {
        const particle = particles[i];
        particle.x += particle.vx;
        particle.y += particle.vy + Math.sin(particle.x * 0.01) * 0.3;
        particle.vy += 0.03;
        particle.life -= particle.decay;
        if (particle.life <= 0 || particle.y > canvas.height + 20) {
            particles.splice(i, 1);
            continue;
        }
        ctx.globalAlpha = particle.life * 0.9;
        ctx.fillStyle = particle.type === 'leaf'
            ? `hsl(${particle.hue}, 65%, 40%)`
            : `hsl(${particle.hue}, 90%, ${65 + particle.life * 10}%)`;
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 20;
        ctx.fillRect(particle.x, particle.y, particle.type === 'leaf' ? 6 : 3, particle.type === 'leaf' ? 8 : 4);
    }
    ctx.globalAlpha = 1;
}

const state = { time: 0 };
let frameCounter = 0;
let lastTimestamp = 0;
let lastTracerFrame = -1;
let lastDebug = 0;

// Actor definitions
actors.push(new Actor({
    id: 'runner',
    frames: runnerFrames,
    scale: 2.1,
    x: -320,
    y: canvas.height * 0.65,
    frameSpeed: 0.35,
    options: { outline: true },
    update(actor, info) {
        actor.x += 4.6 + Math.sin(info.time * 3) * 0.5;
        if (actor.x > canvas.width + 280) actor.x = -280;
        actor.y = canvas.height * 0.65 + Math.sin(info.frame * 0.12) * 12;
    }
}));

actors.push(new Actor({
    id: 'soldier',
    frames: soldierFrames,
    scale: 2.45,
    x: canvas.width + 380,
    y: canvas.height * 0.7,
    frameSpeed: 0.28,
    options: { outline: true },
    update(actor, info) {
        actor.x -= 3.9 + Math.cos(info.time * 2) * 0.25;
        if (actor.x < -340) actor.x = canvas.width + 320;
        actor.y = canvas.height * 0.7 + Math.sin(info.frame * 0.07) * 15;

        const currentFrame = Math.floor(info.frame);
        if (currentFrame !== lastTracerFrame && currentFrame % 10 === 0) {
            spawnTracer(actor.x - 40, actor.y - 6, -14, (Math.random() - 0.5) * 0.4);
            lastTracerFrame = currentFrame;
        }
    }
}));

actors.push(new Actor({
    id: 'parachute',
    frames: parachuteFrames,
    scale: 2.5,
    x: canvas.width * 0.75,
    y: -120,
    frameSpeed: 0.16,
    options: { shadow: false },
    update(actor, info) {
        actor.y += 0.6;
        actor.x += Math.sin(info.time * 0.6) * 1.2;
        if (actor.y > canvas.height * 0.55) {
            actor.y = -100;
            actor.x = canvas.width * 0.25 + Math.random() * canvas.width * 0.5;
        }
    },
    postDraw(actor) {
        if (Math.random() > 0.8) {
            particles.push({
                x: actor.x,
                y: actor.y + 30,
                vx: (Math.random() - 0.5) * 1.5,
                vy: 1.5 + Math.random() * 1.5,
                life: 0.9,
                decay: 0.02,
                hue: 30,
                type: 'spark'
            });
        }
    }
}));

// make sure each actor knows the current canvas bounds
actors.forEach(actor => actor.handleResize());

function animate(timestamp) {
    if (!lastTimestamp) {
        lastTimestamp = timestamp;
    }
    const delta = (timestamp - lastTimestamp) / 1000;
    lastTimestamp = timestamp;
    frameCounter += delta * 60;
    state.time += delta;

    ctx.fillStyle = 'rgba(8, 18, 8, 0.24)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const sun = ctx.createRadialGradient(canvas.width - 140, 120, 0, canvas.width - 140, 120, 200);
    sun.addColorStop(0, '#ffaa00');
    sun.addColorStop(0.4, '#ff4400');
    sun.addColorStop(1, 'rgba(255, 170, 68, 0)');
    ctx.fillStyle = sun;
    ctx.shadowBlur = 70;
    ctx.shadowColor = '#ffaa00';
    ctx.beginPath();
    ctx.arc(canvas.width - 140, 120, 90 + Math.abs(Math.sin(state.time * 4)) * 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    emitParticles();
    actors.forEach(actor => {
        actor.update({ frame: frameCounter, time: state.time });
        actor.draw({ frame: frameCounter, time: state.time });
    });

    for (let i = tracers.length - 1; i >= 0; i -= 1) {
        const tracer = tracers[i];
        tracer.x += tracer.vx;
        tracer.y += tracer.vy;
        tracer.life -= 0.018;

        if (tracer.life <= 0) {
            tracers.splice(i, 1);
            continue;
        }

        ctx.strokeStyle = `rgba(255, 230, 120, ${tracer.life})`;
        ctx.lineWidth = 4 + Math.sin(state.time * 3) * 1.5;
        ctx.shadowColor = '#ffff66';
        ctx.shadowBlur = 25;
        ctx.beginPath();
        ctx.moveTo(tracer.x, tracer.y);
        ctx.lineTo(tracer.x - 60, tracer.y - 4);
        ctx.stroke();
        ctx.shadowBlur = 0;
    }

    updateParticles();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.font = 'bold 40px Impact, Arial';
    ctx.textAlign = 'right';
    ctx.shadowColor = 'rgba(255,255,255,0.8)';
    ctx.shadowBlur = 18;
    ctx.fillText(`SCORE ${Math.floor(state.time * 28 + 60)}`, canvas.width - 60, 70);
    ctx.shadowBlur = 0;
    ctx.textAlign = 'left';

    if (timestamp - lastDebug > 1100) {
        logDebug(`Actors: ${actors.map(actor => actor.id).join(', ')} | Particles: ${particles.length}`);
        lastDebug = timestamp;
    }

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
