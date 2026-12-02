/* ==========================================
   NAVIGATION HEADER EFFECT
   ========================================== */
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar-container');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/* ==========================================
   MOBILE MENU TOGGLE
   ========================================== */
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navLinkItems = document.querySelectorAll('.nav-link');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when a nav link is clicked
navLinkItems.forEach(item => {
    item.addEventListener('click', () => {
        if (mobileMenuToggle.classList.contains('active')) {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
});

/* ==========================================
   TYPING ANIMATION (HERO ROLE)
   ========================================== */
const roles = ["AI/ML Engineer", "Agentic AI Developer", "Data Scientist", "Computer Vision Engineer", "Python Developer"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedRoleElement = document.getElementById('typed-role');
const typingSpeed = 100;
const erasingSpeed = 50;
const delayBetweenRoles = 2000;

function typeRole() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        // Erase character
        typedRoleElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Type character
        typedRoleElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let dynamicDelay = isDeleting ? erasingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
        // Complete word typed
        isDeleting = true;
        dynamicDelay = delayBetweenRoles;
    } else if (isDeleting && charIndex === 0) {
        // Complete word deleted
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        dynamicDelay = 500; // Delay before typing next word
    }

    setTimeout(typeRole, dynamicDelay);
}

document.addEventListener('DOMContentLoaded', () => {

    if (typedRoleElement) {
        setTimeout(typeRole, 1000);
    }
    
    // Trigger scroll reveals
    initScrollReveal();

    // Initialize Scale AI-style canvas animation
    initHeroCanvas();

    // Initialize 3D orbiting project cards
    initOrbitNodes();

    // Initialize Scale AI exploded view scroll animation
    initExplodedTablet();
});

/* ==========================================
   ACTIVE LINK VISUALIZER (INTERSECTION OBSERVER)
   ========================================== */
const sections = document.querySelectorAll('section');
const observerOptions = {
    root: null,
    threshold: 0.25, // Trigger when 25% of the section is visible
    rootMargin: "-80px 0px 0px 0px" // Account for fixed navbar
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const currentId = entry.target.getAttribute('id');
            navLinkItems.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

/* ==========================================
   REVEAL ON SCROLL ANIMATIONS
   ========================================== */
function initScrollReveal() {
    // Add reveal class to various section items
    const revealElements = [
        '.section-header', 
        '.about-info', 
        '.about-profiles', 
        '.skills-card',
        '.project-card',
        '.achieve-col',
        '.certify-col',
        '.contact-details-box',
        '.contact-form-box'
    ];

    revealElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.classList.add('reveal');
        });
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Animate once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });
}

/* ==========================================
   PROJECT MODALS DATA & EVENT HANDLERS
   ========================================== */
const projectDetails = {
    parkinson: {
        title: "Parkinson's Disease Prediction Pipeline",
        year: "2025",
        tech: ["Python", "CNN", "OpenCV", "TensorFlow", "Deep Learning"],
        description: "A state-of-the-art computer vision pipeline designed to analyze drawings (such as waves and spirals) uploaded by patients. The model captures micro-tremors and minor muscle motor fluctuations to predict the presence of early-onset Parkinson's Disease.",
        bullets: [
            "Developed an end-to-end computer vision pipeline that accepts an uploaded drawing image and predicts Parkinson's disease presence via software analysis.",
            "Trained a Convolutional Neural Network (CNN) to extract spatial features and recognize micro-tremors within wave and spiral drawing datasets.",
            "Implemented image preprocessing workflows using OpenCV to resize, normalize, and condition input images for accurate model inference."
        ]
    },
    mitra: {
        title: "Mitra: Localized AI Welfare Portal",
        year: "2026",
        tech: ["Python", "NLP", "Translation APIs", "OCR", "LLMs", "Sarvam.ai"],
        description: "A comprehensive civic-tech platform aiming to bridge information gaps for Indian citizens. It localizes welfare scheme materials and details into native Indian languages, easing onboarding using AI scanning and translation services.",
        bullets: [
            "Developed an AI portal to help Indian citizens find and check eligibility for government welfare schemes in their native languages.",
            "Built a localized conversational chatbot that simplifies complex scheme criteria into easy, interactive queries.",
            "Engineered an intelligent OCR document scanner that automatically extracts user details to auto-fill application forms."
        ]
    },
    aquaplastix: {
        title: "Aquaplastix: AI-Based Portable Microplastic Detection System",
        year: "2026",
        tech: ["Python", "Raspberry Pi", "OpenCV", "CNNs", "Optical Imaging", "Embedded Systems"],
        description: "An environmental research hardware-software integration designed to run optical sensing diagnostics on local water samples. It offers a low-cost, decentralized tool that doesn't rely on massive infrastructure to verify microplastic presence.",
        bullets: [
            "Designed a handheld, low-cost device for real-time detection of microplastics in water samples.",
            "Implemented UV/LED-based optical fluorescence imaging and dual-stage filtration for particle capture and verification.",
            "Enabled on-site analysis in under 5 minutes, delivering a portable, battery-powered solution (~15,000 INR) without the need for expensive FTIR/Raman methods.",
            "Fine-tuned ResNet-50 with CLAHE preprocessing and 5-fold cross-validation to classify LDPE, PE, PHA and PS particles, improving accuracy from 89% to 92% (87% precision, 85% F1-score); patent filed."
        ]
    },
    sutra: {
        title: "Sutra: Offline Terminal AI Coding Agent on Local LLMs",
        year: "Oct 2026",
        github: "https://github.com/Srinivasanrj/sutra",
        tech: ["Python", "Ollama (Qwen3)", "httpx", "Rich", "prompt-toolkit", "Pytest", "uv"],
        description: "A terminal AI coding agent, in the style of modern AI coding assistants, that runs entirely on a local LLM through Ollama. No API keys, no cost, works offline, and is tuned to run well on a laptop CPU.",
        bullets: [
            "Implemented an agentic tool-calling loop with 6 tools (read, list, search, edit, write, shell): the model calls tools, sees the results and keeps going until the task is done.",
            "Built a permission system that shows a diff for every file change and asks before every shell command, plus a workspace sandbox that blocks access outside the project folder.",
            "Added a plan mode where write tools are hidden from the model and blocked in code until the user approves the plan, which then becomes a live to-do list.",
            "Added persistent project memory and small-model safeguards for malformed tool calls, covered by 40 Pytest tests."
        ]
    },
    ksp: {
        title: "KSP Sentinel AI: Real-Time Crime Analytics & Multi-Agent Intelligence Command",
        year: "Sep 2026",
        github: "https://github.com/suryaprabhaP/drishti_final",
        tech: ["Python", "Flask", "React 19", "SQLite", "DBSCAN", "Chart.js", "Leaflet", "Zoho Catalyst", "Groq", "Gemini"],
        description: "A unified crime intelligence platform for Karnataka Police investigators, built as a team project, that answers natural-language questions over FIR data through specialized AI agents.",
        bullets: [
            "Built a 7-agent orchestration system with a multi-signal intent router that directs 9 query types to specialized agents.",
            "DBSCAN for geospatial hotspot clustering, BFS multi-hop traversal for syndicate network-link analysis, and Retrieval-Augmented Generation for forensic document querying.",
            "Dynamic SQL-driven chart generation over 2,500+ FIR records across 36 districts.",
            "Validated end-to-end with a 5-dimension evaluation framework: contract fidelity, spatial accuracy, session isolation, multi-turn coherence and concurrency."
        ]
    },
    indicocr: {
        title: "IndicOCR: Fine-Tuned PP-OCRv4 for Indic Document Intelligence",
        year: "Jul 2026",
        github: "https://github.com/CH3MLON/OCR_testing",
        tech: ["Python", "PaddleOCR", "PaddlePaddle-GPU", "SVTR-LCNet", "PyTorch", "CUDA", "Colab"],
        description: "An Indic OCR pipeline for digitizing degraded documents, built for the BHASHINI Hackathon to replace stock OCR engines that scored 59% Character Error Rate.",
        bullets: [
            "Fine-tuned PP-OCRv4 (SVTR-LCNet) via progressive transfer learning on the IIIT MozHI dataset.",
            "Cut Character Error Rate 14.4x, from 29.6% to 2.05%.",
            "Reached 92.5% word accuracy on 9,747 unseen test records."
        ]
    },
    mitravoice: {
        title: "MITRA: Multilingual Voice AI Agent for Government Scheme Discovery",
        year: "Feb 2026",
        github: "https://github.com/Srinivasanrj/mitra-voice-assistant",
        tech: ["Python", "AWS Lambda", "API Gateway", "DynamoDB", "React", "Sarvam AI (ASR/TTS)", "Docker", "Qdrant"],
        description: "A voice-first assistant, built for the AI for Bharat Hackathon, that lets citizens ask about government schemes in their own language and get clear answers grounded in real scheme data.",
        bullets: [
            "Architected a serverless Voice AI pipeline on AWS Lambda and API Gateway, designed around cold-start latency and stateless functions.",
            "Integrated Sarvam AI speech-to-text and text-to-speech for real-time, code-mixed Indic speech across 22+ Indian languages.",
            "Built RAG-based semantic retrieval over 500+ government schemes with Qdrant vector search to ground answers and reduce hallucination.",
            "Added DynamoDB session persistence for multi-turn conversation context."
        ]
    }
};

const modalOverlay = document.getElementById('project-modal-overlay');
const modalContentArea = document.getElementById('modal-content-area');

function openProjectModal(projectId) {
    const data = projectDetails[projectId];
    if (!data) return;

    const techBadges = data.tech.map(t => `<span>${t}</span>`).join('');
    const bulletList = data.bullets.map(b => `<li>${b}</li>`).join('');

    modalContentArea.innerHTML = `
        <div class="modal-project-header">
            <span class="modal-project-year">${data.year}</span>
            <h3 class="modal-project-title">${data.title}</h3>
            <div class="modal-tech-list">
                ${techBadges}
            </div>
        </div>
        <div class="modal-project-body">
            <h4>Overview</h4>
            <p>${data.description}</p>
            
            <h4>Key Contributions & Architecture</h4>
            <ul class="modal-bullet-list">
                ${bulletList}
            </ul>
            ${data.github ? `<a href="${data.github}" target="_blank" rel="noopener" class="btn btn-primary" style="margin-top:1rem;display:inline-flex;gap:.5rem;align-items:center"><i class="fa-brands fa-github"></i> View on GitHub</a>` : ''}
        </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Disable page scrolling
}

function closeProjectModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Enable page scrolling
}

// Close modal when pressing Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeProjectModal();
    }
});

/* ==========================================
   CONTACT FORM SUBMISSION
   ========================================== */
function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = form.querySelector('.btn-submit');
    const successMsg = document.getElementById('form-success-msg');
    
    // Change button to sending state
    submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;

    // Detect if we are testing locally or running in production
    const backendUrl = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
        ? 'http://localhost:5000/api/contact'
        : '/api/contact';

    const formData = {
        name: form.name.value,
        email: form.email.value,
        subject: form.subject.value,
        message: form.message.value
    };

    fetch(backendUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        // Reset button state
        submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
        submitBtn.disabled = false;
        
        if (data.success === true || data.success === "true") {
            // Show success visual feedback
            successMsg.classList.remove('hidden');
            form.reset();
            
            // Auto hide message after 5 seconds
            setTimeout(() => {
                successMsg.classList.add('hidden');
            }, 5000);
        } else {
            alert(data.error || "Oops! There was a problem sending your message. Please try again.");
        }
    })
    .catch(error => {
        submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
        submitBtn.disabled = false;
        alert("Oops! There was a problem connecting to the secure email server. Please make sure the backend is running and try again.");
        console.error("Custom backend send error:", error);
    });
}

/* ==========================================
   SCALE AI-STYLE HERO CANVAS GRID ANIMATION
   ========================================== */
function initHeroCanvas() {
    const canvas = document.getElementById('hero-grid-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;

    let width = canvas.width = heroSection.clientWidth;
    let height = canvas.height = heroSection.clientHeight;

    // High DPI Retina Support
    function resize() {
        const rect = heroSection.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.scale(dpr, dpr);
        initGrid();
    }

    // Grid details
    const spacing = 55;
    let cols = 0;
    let rows = 0;
    let nodes = [];

    // Mouse interactive tracking
    let targetMouse = { x: -1000, y: -1000, active: false };
    let mouse = { x: -1000, y: -1000 };
    const hoverRadius = 180;
    const maxDisplacement = 28;

    function initGrid() {
        cols = Math.ceil(width / spacing) + 1;
        rows = Math.ceil(height / spacing) + 1;
        nodes = [];

        for (let c = 0; c < cols; c++) {
            for (let r = 0; r < rows; r++) {
                nodes.push({
                    targetX: c * spacing,
                    targetY: r * spacing,
                    x: c * spacing,
                    y: r * spacing,
                    alpha: 0.15
                });
            }
        }
    }

    heroSection.addEventListener('mousemove', (e) => {
        const rect = heroSection.getBoundingClientRect();
        targetMouse.x = e.clientX - rect.left;
        targetMouse.y = e.clientY - rect.top;
        targetMouse.active = true;
    });

    heroSection.addEventListener('mouseleave', () => {
        targetMouse.active = false;
        targetMouse.x = -1000;
        targetMouse.y = -1000;
    });

    // Shooting data pulse class
    class DataPulse {
        constructor() {
            this.reset();
        }

        reset() {
            this.col = Math.floor(Math.random() * (cols - 2)) + 1;
            this.row = Math.floor(Math.random() * (rows - 2)) + 1;
            this.x = this.col * spacing;
            this.y = this.row * spacing;
            this.targetCol = this.col;
            this.targetRow = this.row;
            this.targetX = this.x;
            this.targetY = this.y;
            this.progress = 0;
            this.speed = 0.02 + Math.random() * 0.02;
            this.length = 3 + Math.floor(Math.random() * 4); // Tail length in nodes
            this.history = [];
            this.chooseNextTarget();
            this.alive = true;
            this.age = 0;
            this.maxAge = 150 + Math.random() * 150;
        }

        chooseNextTarget() {
            const directions = [
                { dc: 0, dr: -1 }, // Up
                { dc: 0, dr: 1 },  // Down
                { dc: -1, dr: 0 }, // Left
                { dc: 1, dr: 0 }   // Right
            ];

            const validDirections = directions.filter(d => {
                const newCol = this.col + d.dc;
                const newRow = this.row + d.dr;
                const inBounds = newCol >= 0 && newCol < cols && newRow >= 0 && newRow < rows;
                if (!inBounds) return false;
                
                // Avoid immediate reversal
                if (this.history.length > 0) {
                    const lastPos = this.history[this.history.length - 1];
                    const lastCol = Math.round(lastPos.x / spacing);
                    const lastRow = Math.round(lastPos.y / spacing);
                    if (newCol === lastCol && newRow === lastRow) return false;
                }
                return true;
            });

            const dir = validDirections.length > 0 
                ? validDirections[Math.floor(Math.random() * validDirections.length)]
                : directions[Math.floor(Math.random() * directions.length)];

            this.targetCol = this.col + dir.dc;
            this.targetRow = this.row + dir.dr;
            this.targetX = this.targetCol * spacing;
            this.targetY = this.targetRow * spacing;
        }

        update(nodesMap) {
            this.age++;
            if (this.age > this.maxAge) {
                this.alive = false;
                return;
            }

            this.history.push({ x: this.x, y: this.y });
            if (this.history.length > this.length) {
                this.history.shift();
            }

            this.progress += this.speed;
            
            const nodeIndex = this.col * rows + this.row;
            const targetNodeIndex = this.targetCol * rows + this.targetRow;
            
            const currNode = nodesMap[nodeIndex];
            const targetNode = nodesMap[targetNodeIndex];

            if (currNode && targetNode) {
                this.x = currNode.x + (targetNode.x - currNode.x) * this.progress;
                this.y = currNode.y + (targetNode.y - currNode.y) * this.progress;
            } else {
                this.x = this.col * spacing + (this.targetCol - this.col) * spacing * this.progress;
                this.y = this.row * spacing + (this.targetRow - this.row) * spacing * this.progress;
            }

            if (this.progress >= 1) {
                this.col = this.targetCol;
                this.row = this.targetRow;
                this.x = this.targetX;
                this.y = this.targetY;
                this.progress = 0;
                this.chooseNextTarget();
            }
        }

        draw() {
            if (this.history.length < 2) return;

            // Draw fading trail
            ctx.beginPath();
            ctx.moveTo(this.history[0].x, this.history[0].y);
            for (let i = 1; i < this.history.length; i++) {
                ctx.lineTo(this.history[i].x, this.history[i].y);
            }
            ctx.lineTo(this.x, this.y);

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Draw glowing head
            ctx.beginPath();
            ctx.arc(this.x, this.y, 3.5, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff';
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#ffffff';
            ctx.fill();
            ctx.shadowBlur = 0; // Reset
        }
    }

    const pulses = Array.from({ length: 15 }, () => new DataPulse());

    function draw() {
        ctx.clearRect(0, 0, width, height);

        // Interpolate mouse coordinates smoothly
        if (targetMouse.active) {
            if (mouse.x === -1000) {
                mouse.x = targetMouse.x;
                mouse.y = targetMouse.y;
            } else {
                mouse.x += (targetMouse.x - mouse.x) * 0.12;
                mouse.y += (targetMouse.y - mouse.y) * 0.12;
            }
        } else {
            mouse.x += (-1000 - mouse.x) * 0.12;
            mouse.y += (-1000 - mouse.y) * 0.12;
        }

        // Draw radial mouse spotlight behind lines
        if (targetMouse.active && mouse.x > -500) {
            const glowGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, hoverRadius);
            glowGrad.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
            glowGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
            glowGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.fillStyle = glowGrad;
            ctx.beginPath();
            ctx.arc(mouse.x, mouse.y, hoverRadius, 0, Math.PI * 2);
            ctx.fill();
        }

        // Update grid displacements
        nodes.forEach(node => {
            let dx = node.targetX - mouse.x;
            let dy = node.targetY - mouse.y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < hoverRadius) {
                let force = (hoverRadius - dist) / hoverRadius;
                let easeForce = Math.sin(force * Math.PI / 2);
                
                node.x = node.targetX + (dx / dist) * easeForce * maxDisplacement;
                node.y = node.targetY + (dy / dist) * easeForce * maxDisplacement;
                node.alpha = 0.15 + 0.45 * easeForce;
            } else {
                node.x += (node.targetX - node.x) * 0.1;
                node.y += (node.targetY - node.y) * 0.1;
                node.alpha += (0.15 - node.alpha) * 0.1;
            }
        });

        // Draw connecting grid lines
        ctx.lineWidth = 1;
        for (let c = 0; c < cols; c++) {
            for (let r = 0; r < rows; r++) {
                const currIndex = c * rows + r;
                const currNode = nodes[currIndex];

                if (c < cols - 1) {
                    const rightIndex = (c + 1) * rows + r;
                    const rightNode = nodes[rightIndex];
                    const avgAlpha = (currNode.alpha + rightNode.alpha) / 2;
                    ctx.strokeStyle = `rgba(255, 255, 255, ${avgAlpha})`;
                    ctx.beginPath();
                    ctx.moveTo(currNode.x, currNode.y);
                    ctx.lineTo(rightNode.x, rightNode.y);
                    ctx.stroke();
                }

                if (r < rows - 1) {
                    const bottomIndex = c * rows + (r + 1);
                    const bottomNode = nodes[bottomIndex];
                    const avgAlpha = (currNode.alpha + bottomNode.alpha) / 2;
                    ctx.strokeStyle = `rgba(255, 255, 255, ${avgAlpha})`;
                    ctx.beginPath();
                    ctx.moveTo(currNode.x, currNode.y);
                    ctx.lineTo(bottomNode.x, bottomNode.y);
                    ctx.stroke();
                }
            }
        }

        // Draw small grid intersections
        nodes.forEach(node => {
            if (node.alpha > 0.2) {
                ctx.beginPath();
                ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${node.alpha})`;
                ctx.fill();
            }
        });

        // Draw shooting pulses
        pulses.forEach(pulse => {
            if (!pulse.alive) {
                pulse.reset();
            }
            pulse.update(nodes);
            pulse.draw();
        });

        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(draw);
}

/* ==========================================
   DYNAMIC 3D ORBITING CARDS & CONNECTIONS
   ========================================== */
function initOrbitNodes() {
    const stage = document.querySelector('.orbit-stage');
    if (!stage) return;
    const nodes = document.querySelectorAll('.orbit-node');
    if (nodes.length === 0) return;

    let orbitAngle = 0;
    let currentSpeed = 0.0025;
    let isHovered = false;

    // Radii of orbit ellipse in CSS pixels and SVG viewbox coords
    let rx = 210;
    let ry = 70;
    let rx_svg = 200;
    let ry_svg = 70;

    // Responsive radii sizing
    function updateRadii() {
        const width = window.innerWidth;
        if (width < 480) {
            rx = 115;
            ry = 40;
            rx_svg = 110;
            ry_svg = 40;
        } else if (width < 768) {
            rx = 155;
            ry = 50;
            rx_svg = 145;
            ry_svg = 50;
        } else {
            rx = 210;
            ry = 70;
            rx_svg = 200;
            ry_svg = 70;
        }
    }

    nodes.forEach(node => {
        node.addEventListener('mouseenter', () => isHovered = true);
        node.addEventListener('mouseleave', () => isHovered = false);
    });

    window.addEventListener('resize', updateRadii);
    updateRadii();

    function animateOrbit() {
        // Slow down orbit on hover to make it easier to read/click
        const targetSpeed = isHovered ? 0.0003 : 0.0022;
        currentSpeed += (targetSpeed - currentSpeed) * 0.05;
        orbitAngle += currentSpeed;

        nodes.forEach((node, i) => {
            const angle = orbitAngle + i * (Math.PI / 2);
            
            // Calculate coordinates on tilted ellipse
            const x = Math.cos(angle) * rx;
            const y = Math.sin(angle) * ry;
            const z = Math.sin(angle) * 120; // Depth coordinate

            // 3D positioning using translate3d and depth scaling
            node.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) scale(${0.85 + (z + 120) / 240 * 0.25})`;
            
            // Push behind portrait (z-index 4) or pull in front (z-index 6)
            node.style.zIndex = z > 0 ? 6 : 4;
            
            // Fade slightly when behind
            node.style.opacity = 0.6 + (z + 120) / 240 * 0.4;

            // Dynamically update corresponding SVG pipeline path
            const pipe = document.getElementById(`pipe-${i}`);
            const tx = 300 + Math.cos(angle) * rx_svg;
            const ty = 300 + Math.sin(angle) * ry_svg;
            if (pipe) {
                pipe.setAttribute('d', `M 300 300 L ${tx} ${ty}`);
            }

            // Move the glowing pipeline pulse along the line
            const pulse = document.getElementById(`pulse-${i}`);
            if (pulse) {
                if (pulse.progress === undefined) {
                    pulse.progress = Math.random();
                }
                pulse.progress += 0.006; // velocity
                if (pulse.progress > 1) {
                    pulse.progress = 0;
                }
                const px = 300 + Math.cos(angle) * rx_svg * pulse.progress;
                const py = 300 + Math.sin(angle) * ry_svg * pulse.progress;
                pulse.setAttribute('cx', px);
                pulse.setAttribute('cy', py);
            }
        });

        requestAnimationFrame(animateOrbit);
    }

    requestAnimationFrame(animateOrbit);
}

/* ==========================================
   SCALE AI-STYLE EXPLODED TABLET ON SCROLL
   ========================================== */
function initExplodedTablet() {
    const container = document.querySelector('.exploded-container');
    if (!container) return;
    
    const layerBack = document.getElementById('layer-back');
    const layerFront = document.getElementById('layer-front');
    const svg = document.getElementById('exploded-svg');
    if (!layerBack || !layerFront || !svg) return;

    // Default isometric angles to match CSS
    const baseRotation = "rotateX(28deg) rotateY(-36deg) rotateZ(12deg)";

    function updateExplosion() {
        // Explode reaches maximum separation at scroll position 450px
        const scrollProgress = Math.min(window.scrollY / 450, 1);
        
        // Z-axis displacement: back plate moves backward (-65px), front plate moves forward (+65px)
        const backOffset = -65 * scrollProgress;
        const frontOffset = 65 * scrollProgress;

        layerBack.style.transform = `${baseRotation} translate3d(0, 0, ${backOffset}px)`;
        layerFront.style.transform = `${baseRotation} translate3d(0, 0, ${frontOffset}px)`;
        
        updateConnectingLines();
    }

    function updateConnectingLines() {
        svg.innerHTML = '';
        const svgRect = svg.getBoundingClientRect();
        if (svgRect.width === 0) return;

        function getMarkerCoords(markerId) {
            const marker = document.getElementById(markerId);
            if (!marker) return { x: 0, y: 0 };
            const rect = marker.getBoundingClientRect();
            return {
                x: rect.left - svgRect.left + rect.width / 2,
                y: rect.top - svgRect.top + rect.height / 2
            };
        }

        function drawLink(p1, p2) {
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', p1.x);
            line.setAttribute('y1', p1.y);
            line.setAttribute('x2', p2.x);
            line.setAttribute('y2', p2.y);
            line.setAttribute('class', 'exploded-link-line');
            svg.appendChild(line);
        }

        const corners = ['tl', 'tr', 'bl', 'br'];

        corners.forEach(corner => {
            const backPt = getMarkerCoords(`m-back-${corner}`);
            const middlePt = getMarkerCoords(`m-middle-${corner}`);
            const frontPt = getMarkerCoords(`m-front-${corner}`);

            // Draw line linking Back to Middle
            drawLink(backPt, middlePt);
            // Draw line linking Middle to Front
            drawLink(middlePt, frontPt);
        });
    }

    // Bind scroll and resize event
    window.addEventListener('scroll', updateExplosion, { passive: true });
    window.addEventListener('resize', updateConnectingLines);

    // Initial positioning and connection lines draw
    updateExplosion();

    // Since the parent container (central-node) has a CSS floating animation,
    // we need to redraw the lines continuously on every animation frame
    // so they align perfectly with the float.
    function tick() {
        updateConnectingLines();
        requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}
