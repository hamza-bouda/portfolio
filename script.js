// ===== Typewriter Effect =====
const typewriterTexts = [
    "Data Science & Intelligence Artificielle",
    "Machine Learning & Computer Vision",
    "Data Engineering & Analytics"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterEl = document.getElementById('typewriter');

function typewrite() {
    const currentText = typewriterTexts[textIndex];
    
    if (isDeleting) {
        charIndex--;
        typewriterEl.textContent = currentText.substring(0, charIndex);
    } else {
        charIndex++;
        typewriterEl.textContent = currentText.substring(0, charIndex);
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentText.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typewriterTexts.length;
        speed = 500;
    }

    setTimeout(typewrite, speed);
}

typewrite();

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
let isNavScrolling = false;

window.addEventListener('scroll', () => {
    if (!isNavScrolling) {
        window.requestAnimationFrame(() => {
            const currentScroll = window.pageYOffset;
            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            isNavScrolling = false;
        });
        isNavScrolling = true;
    }
});

// ===== Mobile Navigation =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ===== Active Navigation Link =====
const sections = document.querySelectorAll('section[id]');

// ===== Smooth Scroll with Navbar Offset =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            // Close mobile menu if open
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
            
            // Calculate offset (navbar height + extra padding)
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

function updateActiveNav() {
    const scrollY = window.pageYOffset + 150;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

let isNavUpdating = false;
window.addEventListener('scroll', () => {
    if (!isNavUpdating) {
        window.requestAnimationFrame(() => {
            updateActiveNav();
            isNavUpdating = false;
        });
        isNavUpdating = true;
    }
});

// ===== Scroll Animations =====
const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// ===== Counter Animation =====
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when stats are visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}



// ===== Cursor Glow Effect =====
const cursorGlow = document.getElementById('cursorGlow');

document.addEventListener('mousemove', (e) => {
    cursorGlow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    cursorGlow.style.opacity = '1';
});

document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
});

// ===== Particle Background =====
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
        ctx.fill();
    }
}

const particles = [];
const particleCount = Math.min(80, Math.floor(window.innerWidth / 20));

for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                const opacity = (1 - distance / 150) * 0.15;
                ctx.beginPath();
                ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

let animationFrameId;
let isCanvasVisible = true;

function animateParticles() {
    if (!isCanvasVisible) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    
    connectParticles();
    animationFrameId = requestAnimationFrame(animateParticles);
}

// Optimization: Pause canvas when hero section is not visible
const heroSection = document.getElementById('home');
const canvasObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            isCanvasVisible = true;
            animateParticles();
        } else {
            isCanvasVisible = false;
            cancelAnimationFrame(animationFrameId);
        }
    });
}, { threshold: 0 });

if (heroSection) {
    canvasObserver.observe(heroSection);
} else {
    animateParticles();
}

// ===== Smooth Scroll for older browsers =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Code Window Tilt Effect =====
const codeWindow = document.querySelector('.code-window');

if (codeWindow && window.innerWidth > 1024) {
    const heroVisual = document.querySelector('.hero-visual');
    
    heroVisual.addEventListener('mousemove', (e) => {
        const rect = heroVisual.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        
        codeWindow.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });

    heroVisual.addEventListener('mouseleave', () => {
        codeWindow.style.transform = 'rotateY(-5deg) rotateX(2deg)';
    });
}

// ===== Loading Animation =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // Trigger hero animations with stagger
    const heroElements = document.querySelectorAll('.hero .animate-on-scroll');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, 200 + index * 150);
    });
});

// ===== Language Toggle =====
const langToggle = document.getElementById('langToggle');
const langFr = document.querySelector('.lang-fr');
const langEn = document.querySelector('.lang-en');

let currentLang = localStorage.getItem('portfolio_lang') || 'fr';

function setLanguage(lang) {
    if (!window.translations) return;
    
    currentLang = lang;
    localStorage.setItem('portfolio_lang', lang);
    document.documentElement.lang = lang;
    
    // Update button UI
    if (lang === 'fr') {
        langFr.classList.add('active');
        langEn.classList.remove('active');
    } else {
        langEn.classList.add('active');
        langFr.classList.remove('active');
    }
    
    // Translate texts
    const translatableElements = document.querySelectorAll('[data-i18n]');
    translatableElements.forEach(el => el.classList.add('fading'));

    setTimeout(() => {
        translatableElements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (window.translations[key] && window.translations[key][lang]) {
                el.innerHTML = window.translations[key][lang];
            }
            el.classList.remove('fading');
        });
        if (typeof renderGitHubProjects === 'function' && typeof githubRepositories !== 'undefined' && githubRepositories.length) {
            renderGitHubProjects(githubRepositories);
        }
    }, 300);
}

// Initialize
if (currentLang === 'en') {
    setLanguage('en');
}

// Toggle on click
langToggle.addEventListener('click', () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    setLanguage(newLang);
});

// ===== GitHub Projects Sync =====
const githubRepositories = [];
const githubFeaturedOrder = [
    'ask_your_data',
    'tucker-fusion-s2s3',
    'roadwise',
    'roadwise-manager',
    'theparfumology',
    'TimeSeries'
];

const githubProjectCopy = {
    ask_your_data: {
        fr: "Plateforme de Business Intelligence conversationnelle : questions en langage naturel, SQL sécurisé, visualisations ECharts et orchestration LangGraph.",
        en: "Conversational Business Intelligence platform turning natural-language questions into secure SQL, ECharts visualizations, and LangGraph workflows.",
        tags: ['FastAPI', 'React', 'LangGraph', 'SQL'], featured: true
    },
    'tucker-fusion-s2s3': {
        fr: "Travail de recherche sur la super-résolution d’images satellitaires par fusion Sentinel-2 / Sentinel-3 et décomposition de Tucker parcimonieuse.",
        en: "Research project on satellite image super-resolution through Sentinel-2 / Sentinel-3 fusion and sparse Tucker decomposition.",
        tags: ['PyTorch', 'TensorLy', 'Remote Sensing', 'Deep Learning'], featured: true
    },
    roadwise: {
        fr: "Plateforme complète de signalement et de gestion des défauts routiers, avec backend Spring Boot, dashboard React/Electron et application mobile Flutter.",
        en: "End-to-end road-defect reporting and maintenance platform with a Spring Boot backend, React/Electron dashboard, and Flutter mobile app.",
        tags: ['Spring Boot', 'React', 'Flutter', 'Firebase']
    },
    'roadwise-manager': {
        fr: "Dashboard desktop pour piloter les signalements, les interventions et les équipes terrain autour de la maintenance routière.",
        en: "Desktop dashboard for coordinating road reports, maintenance operations, and field teams.",
        tags: ['React', 'Electron', 'Tailwind']
    },
    theparfumology: {
        fr: "Application de recommandation de parfums propulsée par IA, avec personnalisation par occasion, budget et notes olfactives.",
        en: "AI-powered perfume recommendation app personalized by occasion, budget, and fragrance notes.",
        tags: ['React', 'Flask', 'LLM', 'SQL']
    },
    TimeSeries: {
        fr: "Projet d’analyse et de modélisation prédictive de séries temporelles financières avec notebooks Python.",
        en: "Financial time-series analysis and predictive modeling project built with Python notebooks.",
        tags: ['Python', 'Pandas', 'ARIMA', 'Prophet']
    }
};

const githubFallbackRepositories = [
    { name: 'ask_your_data', html_url: 'https://github.com/hamza-bouda/ask_your_data', language: 'Python', stargazers_count: 0, updated_at: '2026-08-22T21:38:39Z' },
    { name: 'tucker-fusion-s2s3', html_url: 'https://github.com/hamza-bouda/tucker-fusion-s2s3', language: 'Python', stargazers_count: 1, updated_at: '2026-08-19T08:38:02Z' },
    { name: 'roadwise', html_url: 'https://github.com/hamza-bouda/roadwise', language: 'TypeScript', stargazers_count: 1, updated_at: '2026-07-20T21:12:54Z' },
    { name: 'roadwise-manager', html_url: 'https://github.com/hamza-bouda/roadwise-manager', language: 'TypeScript', stargazers_count: 1, updated_at: '2026-07-20T21:12:48Z' },
    { name: 'theparfumology', html_url: 'https://github.com/hamza-bouda/theparfumology', language: 'JavaScript', stargazers_count: 0, updated_at: '2026-07-25T14:21:50Z' },
    { name: 'TimeSeries', html_url: 'https://github.com/hamza-bouda/TimeSeries', language: 'Jupyter Notebook', stargazers_count: 0, updated_at: '2026-07-25T14:21:53Z' }
];

function githubText(key, fallback) {
    return window.translations?.[key]?.[currentLang] || fallback;
}

function createGitHubIcon() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `<path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23.96-.27 1.98-.4 3-.4s2.05.14 3.01.4c2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58A12 12 0 0 0 24 12C24 5.37 18.63 0 12 0Z"/>`;
    return svg;
}

function renderGitHubProjects(repositories) {
    const grid = document.getElementById('githubProjectsGrid');
    if (!grid) return;

    const repoMap = new Map(repositories.map(repo => [repo.name, repo]));
    const projects = githubFeaturedOrder.map(name => repoMap.get(name) || githubFallbackRepositories.find(repo => repo.name === name)).filter(Boolean);
    grid.replaceChildren();

    projects.forEach((repo, index) => {
        const copy = githubProjectCopy[repo.name] || {};
        const card = document.createElement('article');
        card.className = `github-project-card animate-on-scroll${copy.featured ? ' is-featured' : ''}`;

        const top = document.createElement('div');
        top.className = 'github-project-top';
        const mark = document.createElement('span');
        mark.className = 'github-project-mark';
        mark.textContent = repo.name.substring(0, 2).toUpperCase();
        const stats = document.createElement('span');
        stats.className = 'github-project-stats';
        stats.textContent = `★ ${repo.stargazers_count || 0}`;
        top.append(mark, stats);

        const title = document.createElement('h3');
        title.className = 'github-project-name';
        title.textContent = repo.name === 'ask_your_data' ? 'Ask Your Data' : repo.name === 'tucker-fusion-s2s3' ? 'Tucker Fusion S2/S3' : repo.name;

        const description = document.createElement('p');
        description.className = 'github-project-description';
        description.textContent = copy[currentLang] || repo.description || githubText('github-fallback', 'Projet GitHub sélectionné.');

        const meta = document.createElement('div');
        meta.className = 'github-project-meta';
        const language = document.createElement('span');
        language.className = 'github-project-language';
        const languageDot = document.createElement('span');
        languageDot.className = 'github-language-dot';
        language.append(languageDot, document.createTextNode(repo.language || 'Code'));
        meta.append(language);
        (copy.tags || []).forEach(tag => {
            const tagEl = document.createElement('span');
            tagEl.className = 'tech-tag';
            tagEl.textContent = tag;
            meta.append(tagEl);
        });

        const footer = document.createElement('div');
        footer.className = 'github-project-footer';
        const updated = document.createElement('span');
        updated.className = 'github-project-updated';
        const updatedDate = repo.updated_at ? new Date(repo.updated_at).toLocaleDateString(currentLang === 'en' ? 'en-US' : 'fr-FR', { month: 'short', year: 'numeric' }) : '';
        updated.textContent = `${githubText('github-updated', 'Mis à jour')} ${updatedDate}`;
        const link = document.createElement('a');
        link.className = 'github-project-link';
        link.href = repo.html_url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.append(createGitHubIcon(), document.createTextNode(githubText('btn-github', 'Voir sur GitHub')));
        footer.append(updated, link);

        card.append(top, title, description, meta, footer);
        grid.append(card);
        requestAnimationFrame(() => card.classList.add('visible'));
    });
}

async function loadGitHubProjects() {
    const status = document.getElementById('githubStatus');
    const statusDot = document.getElementById('githubStatusDot');
    const repoCount = document.getElementById('githubRepoCount');
    const stars = document.getElementById('githubStars');

    renderGitHubProjects(githubFallbackRepositories);

    try {
        const [profileResponse, reposResponse] = await Promise.all([
            fetch('https://api.github.com/users/hamza-bouda'),
            fetch('https://api.github.com/users/hamza-bouda/repos?per_page=100&sort=updated')
        ]);
        if (!profileResponse.ok || !reposResponse.ok) throw new Error('GitHub API unavailable');
        const profile = await profileResponse.json();
        const repos = await reposResponse.json();
        githubRepositories.splice(0, githubRepositories.length, ...repos.filter(repo => !repo.private && !repo.fork));
        repoCount.textContent = profile.public_repos ?? githubRepositories.length;
        stars.textContent = githubRepositories.reduce((total, repo) => total + (repo.stargazers_count || 0), 0);
        status.textContent = githubText('github-synced', 'Synchronisé à l’instant');
        statusDot.classList.add('is-online');
        renderGitHubProjects(githubRepositories);
    } catch (error) {
        status.textContent = githubText('github-fallback', 'Données GitHub indisponibles');
        statusDot.classList.remove('is-online');
    }
}

loadGitHubProjects();

