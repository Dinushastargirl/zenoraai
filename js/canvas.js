/* ==========================================================================
   ZENORA AI - INTERACTIVE CANVAS ENGINE
   ========================================================================== */

class CanvasEngine {
    constructor() {
        this.canvas = document.getElementById('intelligence-canvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        
        this.particles = [];
        this.particleCount = 180;
        this.mouse = { x: null, y: null, radius: 150, active: false };
        this.currentScene = 0; // 0: Genesis/Hero, 1: Vision, 2: Services, 3: Process, 4: Contact
        this.activeServiceIndex = -1; // For service cluster highlight
        
        // Colors from CSS
        this.colors = {
            cyan: 'rgba(0, 240, 255, 0.6)',
            purple: 'rgba(157, 78, 221, 0.6)',
            magenta: 'rgba(255, 0, 127, 0.6)',
            white: 'rgba(248, 249, 250, 0.45)'
        };
        
        this.init();
        this.animate();
        this.bindEvents();
    }

    init() {
        this.resize();
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push(new Particle(this.canvas.width, this.canvas.height));
        }
        this.applyScene(0);
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    bindEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.init();
        });

        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
            this.mouse.active = true;
        });

        window.addEventListener('mouseleave', () => {
            this.mouse.x = null;
            this.mouse.y = null;
            this.mouse.active = false;
        });
    }

    /* Morph particles based on active section */
    applyScene(sceneIndex) {
        this.currentScene = sceneIndex;
        const w = this.canvas.width;
        const h = this.canvas.height;
        const cx = w / 2;
        const cy = h / 2;

        this.particles.forEach((p, index) => {
            switch (sceneIndex) {
                case 0: // Hero: Floating 3D-like rotating sphere/galaxy
                    const angle = (index / this.particleCount) * Math.PI * 2 * 8;
                    const radius = 50 + (index / this.particleCount) * 180;
                    p.targetX = cx + Math.cos(angle) * radius;
                    p.targetY = cy + Math.sin(angle) * radius;
                    p.color = index % 2 === 0 ? this.colors.cyan : this.colors.purple;
                    p.mode = 'rotate';
                    p.speedFactor = 0.4 + Math.random() * 0.6;
                    break;
                
                case 1: // Vision: Orderly neural web grid with vertical ripples
                    const cols = 15;
                    const rows = Math.ceil(this.particleCount / cols);
                    const colSpacing = w / (cols + 1);
                    const rowSpacing = h / (rows + 1);
                    const c = index % cols;
                    const r = Math.floor(index / cols);
                    p.targetX = colSpacing * (c + 1) + (Math.random() - 0.5) * 20;
                    p.targetY = rowSpacing * (r + 1) + (Math.random() - 0.5) * 20;
                    p.color = this.colors.white;
                    p.mode = 'grid';
                    break;
                
                case 2: // Services: 6 localized neural nodes representing cluster rings
                    const clusterCount = 6;
                    const clusterIndex = index % clusterCount;
                    const clusterAngle = (clusterIndex / clusterCount) * Math.PI * 2;
                    const clusterRadius = Math.min(w, h) * 0.28;
                    const ccx = cx + Math.cos(clusterAngle) * clusterRadius;
                    const ccy = cy + Math.sin(clusterAngle) * clusterRadius;
                    
                    // Disperse particles around each cluster center
                    const offsetAngle = Math.random() * Math.PI * 2;
                    const offsetRadius = 15 + Math.random() * 45;
                    p.targetX = ccx + Math.cos(offsetAngle) * offsetRadius;
                    p.targetY = ccy + Math.sin(offsetAngle) * offsetRadius;
                    
                    // Assign colors to service clusters
                    const colorsList = [this.colors.cyan, this.colors.purple, this.colors.magenta, this.colors.cyan, this.colors.purple, this.colors.magenta];
                    p.color = colorsList[clusterIndex];
                    p.mode = 'cluster';
                    p.clusterIndex = clusterIndex;
                    break;
                
                case 3: // Process: Single flowing pipeline with pulsing nodes
                    const pCols = 4; // 4 steps
                    const stepWidth = w / (pCols + 1);
                    const stepIndex = index % pCols;
                    
                    p.targetX = stepWidth * (stepIndex + 1) + (Math.random() - 0.5) * 50;
                    p.targetY = cy + (Math.random() - 0.5) * 120;
                    
                    p.color = stepIndex % 2 === 0 ? this.colors.cyan : this.colors.purple;
                    p.mode = 'circuit';
                    break;
                
                case 4: // Contact: Swirling cosmic vortex converging into the contact form
                    p.targetX = w * 0.75 + (Math.random() - 0.5) * 150; // Near form location
                    p.targetY = cy + (Math.random() - 0.5) * 150;
                    p.color = index % 3 === 0 ? this.colors.magenta : (index % 3 === 1 ? this.colors.cyan : this.colors.purple);
                    p.mode = 'vortex';
                    p.vortexAngle = Math.random() * Math.PI * 2;
                    p.vortexSpeed = 0.02 + Math.random() * 0.03;
                    p.vortexRadius = 30 + Math.random() * 250;
                    break;
            }
        });
    }

    update() {
        const cx = this.canvas.width / 2;
        const cy = this.canvas.height / 2;
        const time = Date.now() * 0.001;

        this.particles.forEach((p, index) => {
            // Mouse Repulsion Physics
            let forceX = 0;
            let forceY = 0;
            if (this.mouse.active) {
                const dx = p.x - this.mouse.x;
                const dy = p.y - this.mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < this.mouse.radius) {
                    const ratio = (this.mouse.radius - distance) / this.mouse.radius; // 0 to 1
                    const force = ratio * 3.5; // Strength
                    forceX = (dx / distance) * force;
                    forceY = (dy / distance) * force;
                }
            }

            // Mode-specific behaviors
            if (p.mode === 'rotate') {
                // Orbit rotation on target
                const speed = 0.003 * p.speedFactor;
                const cos = Math.cos(speed);
                const sin = Math.sin(speed);
                
                // Shift target around center
                const tx = p.targetX - cx;
                const ty = p.targetY - cy;
                p.targetX = cx + (tx * cos - ty * sin);
                p.targetY = cy + (tx * sin + ty * cos);
                
                // Add noise
                p.targetX += Math.sin(time + index) * 0.15;
                p.targetY += Math.cos(time + index) * 0.15;
            } 
            else if (p.mode === 'grid') {
                // Wave ripple behavior
                p.targetY += Math.sin(time * 1.5 + (p.targetX * 0.008)) * 0.35;
            }
            else if (p.mode === 'cluster') {
                // Glow active cluster on hover
                if (this.activeServiceIndex === p.clusterIndex) {
                    p.targetX += (Math.random() - 0.5) * 2;
                    p.targetY += (Math.random() - 0.5) * 2;
                    p.alpha = Math.min(1, p.alpha + 0.05);
                } else {
                    p.alpha = Math.max(0.4, p.alpha - 0.02);
                }
            }
            else if (p.mode === 'circuit') {
                // Flow packets from left to right nodes
                p.targetX += 0.8;
                if (p.targetX > this.canvas.width) {
                    p.targetX = 0;
                }
            }
            else if (p.mode === 'vortex') {
                // Spiraling around target center
                p.vortexAngle += p.vortexSpeed;
                const centerX = this.canvas.width * 0.7;
                const centerY = this.canvas.height * 0.5;
                p.targetX = centerX + Math.cos(p.vortexAngle) * p.vortexRadius;
                p.targetY = centerY + Math.sin(p.vortexAngle) * p.vortexRadius;
                
                // Pull inwards slightly
                p.vortexRadius -= 0.15;
                if (p.vortexRadius < 10) {
                    p.vortexRadius = 250 + Math.random() * 100;
                }
            }

            // Ease towards target positions
            p.x += (p.targetX - p.x) * 0.08 + forceX;
            p.y += (p.targetY - p.y) * 0.08 + forceY;

            // Constrain bounds
            if (p.x < 0) p.x = 0;
            if (p.x > this.canvas.width) p.x = this.canvas.width;
            if (p.y < 0) p.y = 0;
            if (p.y > this.canvas.height) p.y = this.canvas.height;
        });
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw connections (neural network visual) if particles are close
        const maxDist = 110;
        this.ctx.lineWidth = 0.55;

        for (let i = 0; i < this.particles.length; i++) {
            const pi = this.particles[i];
            
            for (let j = i + 1; j < this.particles.length; j++) {
                const pj = this.particles[j];
                
                // Optimize checking: only connect particles in same cluster or scene configurations
                if (pi.mode === 'cluster' && pi.clusterIndex !== pj.clusterIndex) continue;

                const dx = pi.x - pj.x;
                const dy = pi.y - pj.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < maxDist) {
                    const alpha = (1 - (dist / maxDist)) * 0.13;
                    this.ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
                    this.ctx.beginPath();
                    this.ctx.moveTo(pi.x, pi.y);
                    this.ctx.lineTo(pj.x, pj.y);
                    this.ctx.stroke();
                }
            }

            // Draw individual particle
            this.ctx.fillStyle = pi.color;
            this.ctx.globalAlpha = pi.alpha;
            this.ctx.beginPath();
            
            // service slide highlights active cluster
            let size = pi.size;
            if (pi.mode === 'cluster' && pi.clusterIndex === this.activeServiceIndex) {
                size *= 1.8;
                this.ctx.fillStyle = '#00f0ff';
            }
            
            this.ctx.arc(pi.x, pi.y, size, 0, Math.PI * 2);
            this.ctx.fill();
        }
        this.ctx.globalAlpha = 1.0; // Reset
    }

    animate() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.animate());
    }
}

class Particle {
    constructor(canvasWidth, canvasHeight) {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.targetX = this.x;
        this.targetY = this.y;
        this.size = 1 + Math.random() * 2;
        this.alpha = 0.35 + Math.random() * 0.55;
        this.color = 'rgba(255, 255, 255, 0.5)';
        this.mode = 'rotate';
        this.speedFactor = 1.0;
        this.clusterIndex = -1;
        this.vortexAngle = 0;
        this.vortexSpeed = 0;
        this.vortexRadius = 0;
    }
}

// Initialize on load
window.addEventListener('DOMContentLoaded', () => {
    window.canvasEngine = new CanvasEngine();
});
