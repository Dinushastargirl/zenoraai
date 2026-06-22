/* ==========================================================================
   ZENORA AI - PORTFOLIO PAGE ORCHESTRATOR
   ========================================================================== */

// Project data for modal detail view
const projectData = {
    1: {
        title: 'NovaSuite Analytics',
        category: 'SAAS',
        catClass: 'saas-cat',
        year: '2025',
        image: 'assets/proj-saas.png',
        desc: 'NovaSuite is a multi-tenant cloud analytics platform built to handle real-time data ingestion at scale. The system supports 200+ enterprise clients, each operating in isolated database schemas with granular RBAC permissions. A reactive WebSocket event bus delivers live metric updates to dashboards without polling overhead.',
        results: [
            { num: '200+', label: 'Enterprise Clients' },
            { num: '99.98%', label: 'Uptime SLA' },
            { num: '3ms', label: 'Avg Query Latency' }
        ],
        stack: ['Next.js 14', 'PostgreSQL', 'Redis Cluster', 'AWS Lambda', 'WebSocket', 'Terraform']
    },
    2: {
        title: 'CortexMind Intelligence',
        category: 'AI / ML',
        catClass: 'ai-cat',
        year: '2025',
        image: 'assets/proj-ai.png',
        desc: 'CortexMind is an enterprise document intelligence platform powered by a fine-tuned LLM with Retrieval-Augmented Generation (RAG). The system ingests PDFs, contracts, and reports, embeds them into a Pinecone vector index, and enables natural language querying with citation accuracy. Processes 50,000+ documents per hour with 97.4% extraction precision.',
        results: [
            { num: '97.4%', label: 'Extraction Accuracy' },
            { num: '50K+', label: 'Docs/Hour' },
            { num: '8x', label: 'Faster than Manual' }
        ],
        stack: ['Python', 'LangChain', 'Pinecone', 'OpenAI GPT-4', 'FastAPI', 'Docker']
    },
    3: {
        title: 'PulseApp',
        category: 'MOBILE',
        catClass: 'mobile-cat',
        year: '2024',
        image: 'assets/proj-mobile.png',
        desc: 'PulseApp is a cross-platform health intelligence application. It integrates with Apple HealthKit and Google Fit to aggregate wearable data, then applies on-device TensorFlow Lite models to generate personalized wellness insights. An offline-first SQLite sync layer ensures full functionality without internet connectivity.',
        results: [
            { num: '4.9★', label: 'App Store Rating' },
            { num: '120K+', label: 'Active Users' },
            { num: '100%', label: 'Offline Capable' }
        ],
        stack: ['React Native', 'TensorFlow Lite', 'SQLite', 'HealthKit', 'Google Fit API', 'Expo']
    },
    4: {
        title: 'FlowMatrix Engine',
        category: 'AUTOMATION',
        catClass: 'auto-cat',
        year: '2024',
        image: 'assets/proj-automation.png',
        desc: 'FlowMatrix is an enterprise automation engine that eliminates repetitive operational bottlenecks. The platform uses an event-driven RabbitMQ backbone to orchestrate 40+ API integrations across CRM, ERP, Slack, and email systems. Visual flow builder with conditional branching enables non-technical users to design complex workflows.',
        results: [
            { num: '12K+', label: 'Tasks Automated/Month' },
            { num: '40+', label: 'API Integrations' },
            { num: '68%', label: 'Ops Cost Reduction' }
        ],
        stack: ['Node.js', 'RabbitMQ', 'MongoDB', 'Webhooks', 'REST APIs', 'Docker Compose']
    },
    5: {
        title: 'Orbital Experience',
        category: 'WEB',
        catClass: 'web-cat',
        year: '2025',
        image: 'assets/proj-web.png',
        desc: 'Orbital is a cinematic product showcase website for a tech hardware brand. Built with Three.js for 3D product rendering and GSAP for scroll-synchronized animations, the site delivers an immersive narrative journey. A spatial Web Audio layer adds depth with ambient sound that reacts to scroll position. The site achieved a 380% increase in average session duration.',
        results: [
            { num: '380%', label: 'Dwell Time Increase' },
            { num: '98', label: 'Lighthouse Score' },
            { num: '2.1s', label: 'Time to Interactive' }
        ],
        stack: ['Three.js', 'GSAP ScrollTrigger', 'WebGL Shaders', 'Web Audio API', 'Vite', 'Lenis']
    },
    6: {
        title: 'VectorDB Platform',
        category: 'SAAS',
        catClass: 'saas-cat',
        year: '2024',
        image: 'assets/proj-saas.png',
        desc: 'VectorDB is a managed serverless vector database purpose-built for AI-native applications. Supporting 10M+ embedding vectors, it delivers sub-10ms semantic search latency using a Hierarchical Navigable Small World (HNSW) index written in Rust. A gRPC API surface enables tight integration with LangChain, LlamaIndex, and custom ML pipelines.',
        results: [
            { num: '10M+', label: 'Vectors Supported' },
            { num: '<10ms', label: 'Search Latency' },
            { num: '99.99%', label: 'Availability' }
        ],
        stack: ['Rust', 'HNSW Index', 'gRPC', 'Kubernetes', 'Prometheus', 'Grafana']
    },
    7: {
        title: 'SynapseAgent',
        category: 'AI / ML',
        catClass: 'ai-cat',
        year: '2025',
        image: 'assets/proj-ai.png',
        desc: 'SynapseAgent is an autonomous multi-agent research framework that coordinates specialized AI sub-agents to execute complex, multi-step research tasks. Each agent has a defined role (researcher, synthesizer, fact-checker) and communicates via a Redis Pub/Sub message bus. The system generates structured reports from 200+ live data sources in minutes.',
        results: [
            { num: '200+', label: 'Live Data Sources' },
            { num: '94%', label: 'Task Success Rate' },
            { num: '15min', label: 'vs 8hrs Manual' }
        ],
        stack: ['Python', 'AutoGen Framework', 'Tavily Search API', 'Redis Pub/Sub', 'FastAPI', 'Pydantic']
    },
    8: {
        title: 'NexMobile Commerce',
        category: 'MOBILE',
        catClass: 'mobile-cat',
        year: '2024',
        image: 'assets/proj-mobile.png',
        desc: 'NexMobile is a high-conversion e-commerce application built with Flutter for simultaneous iOS and Android delivery. It features AI-powered product recommendations via a collaborative filtering model, biometric checkout (FaceID/fingerprint), and real-time inventory sync for 50,000+ SKUs using Firebase Firestore change streams.',
        results: [
            { num: '50K+', label: 'Live SKUs' },
            { num: '34%', label: 'Conversion Uplift' },
            { num: '1.2s', label: 'Cold Start Time' }
        ],
        stack: ['Flutter', 'Dart', 'Firebase Firestore', 'Stripe SDK', 'BiometricKit', 'TF Recommenders']
    }
};

document.addEventListener('DOMContentLoaded', () => {
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // Initialize canvas in ambient mode
    if (window.canvasEngine) {
        window.canvasEngine.applyScene(0);
    }

    initHeroAnimations();
    initCounterAnimations();
    initFilterTabs();
    initCardAnimations();
    initModal();
    initAudioHovers();
});

/* Hero entrance animations */
function initHeroAnimations() {
    gsap.timeline({ delay: 0.3 })
        .to('.port-badge', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to('.port-hero-title span', { opacity: 1, y: 0, duration: 1.0, stagger: 0.15, ease: 'power4.out' }, '-=0.4')
        .to('.port-hero-sub', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
        .to('.hero-stats', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5');
}

/* Animated counting numbers */
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-num');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count, 10);
                let start = 0;
                const duration = 1800;
                const startTime = performance.now();

                const step = (currentTime) => {
                    const progress = Math.min((currentTime - startTime) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
                    el.textContent = Math.floor(eased * target);
                    if (progress < 1) requestAnimationFrame(step);
                    else el.textContent = target;
                };
                requestAnimationFrame(step);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

/* Filter tab click logic */
function initFilterTabs() {
    const tabs = document.querySelectorAll('.filter-tab');
    const cards = document.querySelectorAll('.project-card');
    const noResults = document.getElementById('no-results');
    const grid = document.getElementById('projects-grid');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.dataset.filter;

            // Active tab highlight
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Chime on tab switch
            if (window.audioEngine) {
                window.audioEngine.playChime(540, 'sine', 0.2);
            }

            // Filter cards with GSAP stagger
            let visibleCount = 0;
            cards.forEach((card, i) => {
                const cat = card.dataset.category;
                const matches = filter === 'all' || cat === filter;

                if (matches) {
                    card.classList.remove('hidden');
                    gsap.fromTo(card,
                        { opacity: 0, y: 30 },
                        { opacity: 1, y: 0, duration: 0.5, delay: visibleCount * 0.07, ease: 'power3.out' }
                    );
                    visibleCount++;
                } else {
                    gsap.to(card, {
                        opacity: 0, y: -10, duration: 0.3, ease: 'power2.in',
                        onComplete: () => card.classList.add('hidden')
                    });
                }
            });

            // Show no-results state
            setTimeout(() => {
                if (noResults) {
                    noResults.style.display = visibleCount === 0 ? 'block' : 'none';
                }
            }, 400);
        });
    });
}

/* Scroll-triggered card entrance animations */
function initCardAnimations() {
    const cards = document.querySelectorAll('.project-card');
    cards.forEach((card, i) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: (i % 3) * 0.1,
            ease: 'power3.out'
        });
    });
}

/* Project detail modal */
function initModal() {
    const overlay = document.getElementById('modal-overlay');
    const modalContent = document.getElementById('modal-content');
    const closeBtn = document.getElementById('modal-close');

    // Open on "VIEW CASE STUDY" click
    document.querySelectorAll('.view-case-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = btn.dataset.id;
            openModal(id);
        });
    });

    // Also open on card click
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            openModal(card.dataset.id);
        });
    });

    // Close handlers
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    function openModal(id) {
        const data = projectData[id];
        if (!data) return;

        modalContent.innerHTML = `
            <img src="${data.image}" alt="${data.title}" class="modal-img">
            <div class="modal-meta">
                <span class="card-cat ${data.catClass}">${data.category}</span>
                <span class="card-year">${data.year}</span>
            </div>
            <h2 class="modal-title">${data.title}</h2>
            <p class="modal-desc">${data.desc}</p>
            <div class="modal-results">
                ${data.results.map(r => `
                    <div class="result-item">
                        <div class="result-num">${r.num}</div>
                        <div class="result-label">${r.label}</div>
                    </div>
                `).join('')}
            </div>
            <div class="modal-stack-section">
                <h4>TECH STACK</h4>
                <div class="modal-stack">
                    ${data.stack.map(s => `<span>${s}</span>`).join('')}
                </div>
            </div>
        `;

        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';

        if (window.audioEngine) {
            window.audioEngine.playChime(880, 'sine', 0.4);
        }
    }

    function closeModal() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }
}

/* Hover audio chimes for interactive elements */
function initAudioHovers() {
    document.querySelectorAll('.filter-tab, .cta-button, .modal-close').forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (window.audioEngine) {
                window.audioEngine.playChime(660, 'sine', 0.15);
            }
        });
    });
}
