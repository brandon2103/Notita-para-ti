// Helper to wait for specific durations
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

// Canvas Particle System Setup
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let animationId = null;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        // Particle size determines the font size
        this.size = Math.random() * 8 + 6;
        
        // Random velocity pointing outwards
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 3;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - 1.5; // slight upward bias
        
        this.opacity = 1;
        this.fade = Math.random() * 0.02 + 0.015;
        this.gravity = 0.12;
        
        // Symbols: musical notes, stars, hearts, and sparkles
        const symbols = ['♫', '♪', '♬', '♩', '★', '♥', '✨'];
        this.symbol = symbols[Math.floor(Math.random() * symbols.length)];
        
        // Palette of warm matching pinks and whites
        const colors = [
            '#ff7597', // primary pink
            '#ffb7c5', // light pink
            '#ffffff', // white
            '#ffd166', // warm gold
            '#ff9ebb'  // rose pink
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        this.opacity -= this.fade;
    }
    
    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.font = `bold ${this.size * 2}px 'Fredoka', 'Nunito', sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.symbol, this.x, this.y);
        ctx.restore();
    }
}

function createExplosion(x, y) {
    particles = [];
    // Spawn 60 particles for a rich, beautiful burst
    for (let i = 0; i < 60; i++) {
        particles.push(new Particle(x, y));
    }
    
    if (animationId) {
        cancelAnimationFrame(animationId);
    }
    animateParticles();
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeParticles = false;
    for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.opacity > 0) {
            p.update();
            p.draw();
            activeParticles = true;
        }
    }
    
    if (activeParticles) {
        animationId = requestAnimationFrame(animateParticles);
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
}

// Orchestrate the Drawing Animation
async function startDrawingAnimation() {
    const noteAssembly = document.getElementById('note-assembly');
    noteAssembly.classList.remove('hidden-element');
    noteAssembly.classList.add('visible-element');
    
    // 1. Start drawing the paper outline
    const outline1 = document.getElementById('note-paper-outline-1');
    const outline2 = document.getElementById('note-paper-outline-2');
    
    outline1.classList.add('drawing');
    outline2.classList.add('drawing');
    
    // Wait for outline to draw completely
    await delay(2200);
    
    // 2. Fade in the pink note fill
    const noteFill = document.getElementById('note-paper-fill');
    noteFill.classList.add('filled');
    await delay(1000);
    
    // 3. Draw the Washi tape
    const tapeGroup = document.getElementById('washi-tape-group');
    tapeGroup.classList.remove('hidden-element');
    tapeGroup.classList.add('visible-element');
    
    const tapeOutline = document.getElementById('tape-outline');
    tapeOutline.classList.add('drawing');
    
    await delay(1000);
    
    const tapeFill = document.getElementById('tape-fill');
    tapeFill.classList.add('filled');
    await delay(800);
    
    // 4. Begin typing the letter content letter by letter
    await writeLetterText();
}

// Types out a string to an element with a natural-feeling variation in typing speed
async function typeLine(elementId, text, speed) {
    const element = document.getElementById(elementId);
    element.textContent = "";
    
    for (let i = 0; i < text.length; i++) {
        element.textContent += text[i];
        // Humanized writing speeds
        const variance = Math.random() * 40 - 20;
        await delay(Math.max(25, speed + variance));
    }
}

async function writeLetterText() {
    const line1 = "Notita para";
    const line2 = "recordarte"; // "♥" is drawn separately
    const line3 = "lo bella";
    const line4 = "que eres";

    // Line 1 typing
    await typeLine('line-1', line1, 120);
    await delay(400);
    
    // Line 2: Heart sketch first
    const heartGroup = document.getElementById('text-heart-group');
    heartGroup.classList.remove('hidden-element');
    heartGroup.classList.add('visible-element');
    
    const textHeart = document.getElementById('text-heart');
    textHeart.classList.add('drawing');
    await delay(800); // wait for heart sketch
    
    // Line 2 typing
    await typeLine('line-2', line2, 120);
    await delay(450);
    
    // Line 3 typing
    await typeLine('line-3', line3, 120);
    await delay(450);
    
    // Line 4 typing
    await typeLine('line-4', line4, 120);
    await delay(500);
    
    // Paw print stamp in with bounce
    const pawPrint = document.getElementById('paw-print');
    pawPrint.classList.remove('hidden-element');
    pawPrint.classList.add('stamp-in');
    
    // Wait for the note to be completed, then show next button
    await delay(1200);
    const btnContainer = document.getElementById('btn-container');
    btnContainer.classList.add('visible');
}

// Next Button Click Event -> Switch to Note 2
const btnNext = document.getElementById('btn-next');
btnNext.addEventListener('click', async () => {
    // Hide next button
    const btnContainer = document.getElementById('btn-container');
    btnContainer.classList.remove('visible');
    
    // Fade out Note 1
    const note1 = document.getElementById('note-assembly');
    note1.style.opacity = '0';
    note1.style.pointerEvents = 'none';
    
    await delay(850); // wait for fade out
    note1.style.display = 'none';
    
    // Start drawing Note 2
    setTimeout(startDrawingAnimation2, 300);
});

// Note 2 drawing animation orchestrator
async function startDrawingAnimation2() {
    const noteAssembly2 = document.getElementById('note-assembly-2');
    noteAssembly2.classList.remove('hidden-element');
    noteAssembly2.classList.add('visible-element');
    
    // 1. Draw outlines
    const outline1 = document.getElementById('note-paper-outline-2-1');
    const outline2 = document.getElementById('note-paper-outline-2-2');
    
    outline1.classList.add('drawing');
    outline2.classList.add('drawing');
    
    await delay(2200);
    
    // 2. Fade in paper background fill (lavender)
    const fill2 = document.getElementById('note-paper-fill-2');
    fill2.classList.add('filled');
    await delay(1000);
    
    // 3. Draw washi tape 2 (mint green)
    const tapeGroup2 = document.getElementById('washi-tape-group-2');
    tapeGroup2.classList.remove('hidden-element');
    tapeGroup2.classList.add('visible-element');
    
    const tapeOutline2 = document.getElementById('tape-outline-2');
    tapeOutline2.classList.add('drawing');
    
    await delay(1000);
    
    const tapeFill2 = document.getElementById('tape-fill-2');
    tapeFill2.classList.add('filled');
    await delay(800);
    
    // 4. Begin typing Note 2 text
    await writeLetterText2();
}

async function writeLetterText2() {
    const linesText = [
        "Un universo, 9 planetas, 5",
        "continentes, 7 mares, 809 islas, 204",
        "países, más de 7 billones de",
        "personas... y tuve el privilegio de",
        "conocer a una hermosa y maravillosa",
        "persona como tú."
    ];
    
    // Type each line with slight delays
    for (let i = 0; i < linesText.length; i++) {
        await typeLine(`line-2-${i+1}`, linesText[i], 80);
        await delay(350);
    }
    
    await delay(600);
    
    // 5. Draw the teddy bear and balloon sketch!
    await drawBearAndBalloon();
}

// Helper to safely get the length of SVG elements for sketching animations
function getElementLength(el) {
    try {
        if (el.getTotalLength) {
            const len = el.getTotalLength();
            if (len > 0) return len;
        }
        
        // Manual perimeters for circles/ellipses/lines in case getTotalLength is not supported
        if (el.tagName === 'circle') {
            const r = parseFloat(el.getAttribute('r') || 10);
            return 2 * Math.PI * r;
        } else if (el.tagName === 'ellipse') {
            const rx = parseFloat(el.getAttribute('rx') || 10);
            const ry = parseFloat(el.getAttribute('ry') || 10);
            return 2 * Math.PI * Math.sqrt((rx*rx + ry*ry) / 2);
        } else if (el.tagName === 'line') {
            const x1 = parseFloat(el.getAttribute('x1') || 0);
            const y1 = parseFloat(el.getAttribute('y1') || 0);
            const x2 = parseFloat(el.getAttribute('x2') || 0);
            const y2 = parseFloat(el.getAttribute('y2') || 0);
            return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
        }
    } catch (e) {
        // ignore and fallback
    }
    return 150; // safe fallback length
}

// Sequentially sketches each path of the teddy bear and balloon illustration
async function drawBearAndBalloon() {
    const bearIllust = document.getElementById('bear-illustration');
    bearIllust.classList.remove('hidden-element');
    bearIllust.classList.add('visible-element');
    
    // Ordered steps for a cartoon pencil-sketching sequence
    const sketchSequence = [
        { id: 'bear-string', duration: 700 },
        { id: 'balloon-knot', duration: 250 },
        { id: 'balloon-outline', duration: 900 },
        { id: 'balloon-shading', duration: 1400 },
        { id: 'bear-head', duration: 800 },
        { id: 'bear-left-ear', duration: 350 },
        { id: 'bear-right-ear', duration: 350 },
        { id: 'bear-snout', duration: 400 },
        { id: 'bear-mouth', duration: 300 },
        { id: 'bear-cheeks', duration: 400 },
        { id: 'bear-body', duration: 700 },
        { id: 'bear-left-arm', duration: 350 },
        { id: 'bear-right-arm', duration: 350 },
        { id: 'bear-left-foot', duration: 350 },
        { id: 'bear-right-foot', duration: 350 }
    ];
    
    for (const item of sketchSequence) {
        const el = document.getElementById(item.id);
        if (el) {
            const length = getElementLength(el);
            
            // Set initial state
            el.style.strokeDasharray = length;
            el.style.strokeDashoffset = length;
            
            // Reflow to register initial state
            el.getBoundingClientRect();
            
            // Trigger drawing transition
            el.style.transition = `stroke-dashoffset ${item.duration}ms ease-in-out`;
            el.style.strokeDashoffset = 0;
            
            // Wait for trace to draw (slightly overlap for natural sketching rhythm)
            await delay(item.duration - 60);
        }
    }
    
    // Fade in filled details (eyes, nose)
    const fills = document.querySelectorAll('.bear-fill-part');
    fills.forEach(part => {
        part.style.transition = 'opacity 600ms ease';
        part.style.opacity = 1;
    });
}

// Main Interactive Click Event (Violin)
const violinBtn = document.getElementById('violin-btn');
violinBtn.addEventListener('click', (e) => {
    // Stop heartbeat animation and scale up slightly before bursting
    violinBtn.style.animation = 'none';
    violinBtn.style.transform = 'scale(1.22)';
    
    // Compute center of violin button for particle emitter
    const rect = violinBtn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    setTimeout(() => {
        // Trigger particle burst (notes and stars!)
        createExplosion(centerX, centerY);
        
        // Hide initial screen with fade out transition
        const initialScreen = document.getElementById('screen-initial');
        initialScreen.classList.remove('active');
        
        // Show letter screen
        const letterScreen = document.getElementById('screen-letter');
        
        setTimeout(() => {
            letterScreen.classList.add('active');
            
            // Start the sketchy drawing animation sequence for Note 1
            setTimeout(startDrawingAnimation, 400);
        }, 850); // wait for initial screen fade out
    }, 150); // micro-delay for button click feedback
});
