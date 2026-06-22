/* ==========================================================================
   ZENORA AI - MAIN APPLICATION ORCHESTRATOR
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Check if GSAP is loaded
    if (typeof gsap === 'undefined') {
        console.error('GSAP is required for this website.');
        return;
    }
    
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    initPreloaderGate();
    setupTextSplitReveal();
    setupHorizontalScroll();
    setupTimelineProcess();
    setupSectionScrollTracking();
    setupInteractiveHovers();
    setupFormSubmission();
});

/* Gate Portal Enter Experience Transition */
function initPreloaderGate() {
    const enterBtn = document.getElementById('enter-btn');
    const gate = document.getElementById('gate-portal');
    const header = document.querySelector('.main-header');
    const main = document.querySelector('.main-content');
    
    if (!enterBtn || !gate) return;

    enterBtn.addEventListener('click', () => {
        // Play intro audio sweep
        if (window.audioEngine) {
            window.audioEngine.playGateSweep();
            // Automatically turn on ambient pads after sweep
            setTimeout(() => {
                window.audioEngine.toggleMute();
            }, 1000);
        }

        // Disable preloader loading state on body
        document.body.classList.remove('loading-state');
        
        // Portal zoom and fade out sequence
        gsap.timeline({
            onComplete: () => {
                gate.style.display = 'none';
            }
        })
        .to('.portal-logo', { scale: 2, filter: 'blur(10px) drop-shadow(0 0 30px #00f0ff)', opacity: 0, duration: 1.0, ease: 'power2.inOut' })
        .to('.portal-ring, .portal-title, .portal-subtitle, .portal-btn', { opacity: 0, filter: 'blur(5px)', duration: 0.8, ease: 'power2.inOut', delay: -0.8 })
        .to(gate, { opacity: 0, duration: 1.0, ease: 'power2.out', delay: -0.4 })
        
        // Reveal website header and main layout
        .to([header, main], {
            opacity: 1,
            clearProps: 'opacity',
            onStart: () => {
                header.classList.remove('hide-element');
                main.classList.remove('hide-element');
                
                // Trigger canvas hero particle scene
                if (window.canvasEngine) {
                    window.canvasEngine.applyScene(0);
                }
            }
        }, '-=0.5')
        
        // Animate Hero Elements In
        .from('.hero-title span', { y: 60, opacity: 0, duration: 1.2, stagger: 0.2, ease: 'power4.out' }, '-=0.3')
        .from('.hero-subtitle', { y: 30, opacity: 0, duration: 1.0, ease: 'power3.out' }, '-=0.8')
        .from('.hero-actions, .scroll-indicator', { y: 20, opacity: 0, duration: 0.8, ease: 'power2.out' }, '-=0.6');
    });
}

/* Split Text Reveal Animation for Vision Section */
function setupTextSplitReveal() {
    const textEl = document.getElementById('vision-text');
    if (!textEl) return;
    
    // Split paragraph content into single words
    const content = textEl.textContent.trim();
    const words = content.split(/\s+/);
    textEl.innerHTML = words.map(w => `<span class="word">${w}</span>`).join(' ');
    
    const wordSpans = textEl.querySelectorAll('.word');
    
    // ScrollTrigger to highlight words individually as user scrolls
    gsap.timeline({
        scrollTrigger: {
            trigger: '#vision',
            start: 'top 65%',
            end: 'bottom 40%',
            scrub: 0.25,
            markers: false
        }
    })
    .to(wordSpans, {
        className: 'word active',
        stagger: 0.05,
        duration: 0.1
    });
}

/* Horizontal Scroll Pinning configuration for Services Slide */
function setupHorizontalScroll() {
    const horizontalContainer = document.querySelector('.horizontal-wrapper');
    const servicePin = document.getElementById('services-pin');
    
    if (!horizontalContainer || !servicePin) return;

    const slides = gsap.utils.toArray('.horizontal-slide');
    
    // Calculate full scroll offset translation dynamically
    gsap.to(horizontalContainer, {
        x: () => -(horizontalContainer.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
            trigger: servicePin,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${horizontalContainer.scrollWidth - window.innerWidth}`,
            invalidateOnRefresh: true,
            markers: false
        }
    });
}

/* Process Timeline progression bar and active steps indicators */
function setupTimelineProcess() {
    const processSection = document.getElementById('process');
    if (!processSection) return;

    const steps = gsap.utils.toArray('.timeline-step');
    
    // Progress line loading height configuration
    gsap.to('.timeline-progress', {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
            trigger: '.timeline',
            start: 'top 35%',
            end: 'bottom 45%',
            scrub: true,
            markers: false
        }
    });

    // Step cards scroll fade activation
    steps.forEach((step, idx) => {
        gsap.to(step, {
            scrollTrigger: {
                trigger: step,
                start: 'top 55%',
                end: 'top 25%',
                toggleActions: 'play reverse play reverse',
                onEnter: () => step.classList.add('active'),
                onLeaveBack: () => step.classList.remove('active'),
                markers: false
            }
        });
    });
}

/* Sync Scroll states with Canvas morph clusters and active header indicators */
function setupSectionScrollTracking() {
    const sections = ['#hero', '#vision', '#services-pin', '#process', '#contact'];
    const navItems = document.querySelectorAll('.nav-links a');

    sections.forEach((secId, index) => {
        ScrollTrigger.create({
            trigger: secId,
            start: 'top 45%',
            end: 'bottom 45%',
            onEnter: () => {
                setActiveNav(secId);
                morphCanvasScene(index);
            },
            onEnterBack: () => {
                setActiveNav(secId);
                morphCanvasScene(index);
            }
        });
    });

    function setActiveNav(activeId) {
        navItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href === activeId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    function morphCanvasScene(sceneIdx) {
        if (window.canvasEngine) {
            window.canvasEngine.applyScene(sceneIdx);
        }
    }
}

/* Wire interactive audio chime cues for buttons and cards hover states */
function setupInteractiveHovers() {
    // 1. General Buttons / Nav Anchor elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .step-content');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (window.audioEngine) {
                window.audioEngine.playChime(660, 'sine', 0.18);
            }
        });
    });

    // 2. Horizontal slides service cards - Sync hover with canvas particle clusters
    const serviceSlides = document.querySelectorAll('.service-slide');
    serviceSlides.forEach((slide, idx) => {
        const card = slide.querySelector('.service-card');
        if (!card) return;

        card.addEventListener('mouseenter', () => {
            // Highlights cluster in Canvas engine
            if (window.canvasEngine) {
                window.canvasEngine.activeServiceIndex = idx;
            }
            
            // Synthesizes dynamic pitch scales for each service card
            if (window.audioEngine) {
                const pitchScale = 660 + (idx * 88); // Ascending tech chime scale
                window.audioEngine.playChime(pitchScale, 'triangle', 0.5);
            }
        });

        card.addEventListener('mouseleave', () => {
            if (window.canvasEngine) {
                window.canvasEngine.activeServiceIndex = -1;
            }
        });
    });
}

/* Client-Side Transmission Form submission feedback */
function setupFormSubmission() {
    const form = document.getElementById('contact-form');
    const formContainer = document.getElementById('form-container');
    const successWrap = document.getElementById('form-success');
    const submitBtn = document.getElementById('form-submit-btn');

    if (!form || !formContainer || !successWrap) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Prevent repeated triggers
        submitBtn.disabled = true;
        submitBtn.querySelector('.btn-text').textContent = 'INITIALIZING LINK...';
        
        if (window.audioEngine) {
            window.audioEngine.playChime(440, 'sawtooth', 0.8);
        }

        // Simulate secure data packet transmission delay
        setTimeout(() => {
            gsap.to(form, {
                opacity: 0,
                duration: 0.4,
                onComplete: () => {
                    form.style.display = 'none';
                    successWrap.style.display = 'block';
                    
                    // Synthesize success cue chime chord
                    if (window.audioEngine) {
                        setTimeout(() => window.audioEngine.playChime(880, 'sine', 0.3), 0);
                        setTimeout(() => window.audioEngine.playChime(1100, 'sine', 0.4), 100);
                        setTimeout(() => window.audioEngine.playChime(1320, 'sine', 0.6), 200);
                    }
                }
            });
        }, 1800);
    });
}
