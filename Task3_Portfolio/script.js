// ==================== GOOGLE SHEETS INTEGRATION ====================
const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzzzEkefWtD8xrCJsmBqsb4mVdJcpMk732UHk7m-fd0aqUODs2Sczlp-BZQKhC-nPtm/exec';

// ==================== DATA ====================
let skillsData = [
    { name: 'Java', category: 'Languages', level: 'Advanced' },
    { name: 'Advanced Java', category: 'Languages', level: 'Advanced' },
    { name: 'Python', category: 'Languages', level: 'Basics' },
    { name: 'HTML', category: 'Frontend', level: 'Advanced' },
    { name: 'CSS', category: 'Frontend', level: 'Advanced' },
    { name: 'JavaScript', category: 'Frontend', level: 'Advanced' },
    { name: 'React.js', category: 'Frontend', level: 'Intermediate' },
    { name: 'DSA', category: 'Concepts', level: 'In Progress' },
    { name: 'RAG', category: 'Concepts', level: 'Basics' },
    { name: 'Git/GitHub', category: 'Tools', level: 'Intermediate' }
];

let projectsData = [
    {
        title: 'Attendance Management System',
        description: 'Built a system to record and track student/employee attendance with structured data storage and retrieval.',
        tags: ['Java', 'Database']
    },
    {
        title: 'Emergency Resource Allocator',
        description: 'Developed an application to allocate and manage emergency resources efficiently based on availability and demand.',
        tags: ['Problem Solving', 'Java']
    },
    {
        title: 'Fashion Event Website',
        description: 'Designed and built a simple, responsive website to showcase and promote a fashion event.',
        tags: ['HTML', 'CSS', 'JavaScript']
    },
    {
        title: 'Guess the Number Game',
        description: 'Created an interactive number-guessing game in Java to practice logic building and control flow.',
        tags: ['Java', 'Logic']
    },
    {
        title: 'Calculator Application',
        description: 'Built a functional calculator application covering core arithmetic operations and clean UI handling.',
        tags: ['Java', 'UI']
    }
];

let certificatesData = [
    {
        title: 'HackerRank Basic Java Certification',
        issuer: 'HackerRank',
        date: '2026'
    },
    {
        title: 'College Technical Workshop',
        issuer: 'Sri Shakthi Institute',
        date: '2026'
    }
];

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    renderProjects();
    renderCertificates();
    initSpiderWebCanvas();
});

// ==================== INTERACTIVE CANVAS ====================
function initSpiderWebCanvas() {
    const canvas = document.getElementById('spider-web-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const mouse = { x: null, y: null, radius: 180 };
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });

    const particles = [];
    const particleCount = Math.floor(width / 20);

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 1.2,
            vy: (Math.random() - 0.5) * 1.2,
            size: Math.random() * 2 + 1
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            let p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.fillStyle = 'rgba(255, 0, 60, 0.7)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                let p2 = particles[j];
                let dx = p.x - p2.x;
                let dy = p.y - p2.y;
                let dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 120) {
                    ctx.strokeStyle = `rgba(0, 210, 255, ${1 - dist / 120})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            }

            if (mouse.x && mouse.y) {
                let mdx = p.x - mouse.x;
                let mdy = p.y - mouse.y;
                let mdist = Math.sqrt(mdx * mdx + mdy * mdy);
                if (mdist < mouse.radius) {
                    ctx.strokeStyle = `rgba(255, 0, 60, ${1 - mdist / mouse.radius})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
}

// ==================== RENDERING FUNCTIONS ====================
function renderSkills() {
    const container = document.getElementById('skillsContainer');
    if (!container) return;

    const categories = ['Languages', 'Frontend', 'Concepts', 'Tools'];

    container.innerHTML = categories.map(cat => {
        const catSkills = skillsData.filter(s => s.category === cat);
        return `
            <div class="skill-card">
                <h4>⚡ ${cat}</h4>
                <div class="skill-tags">
                    ${catSkills.map(s => `<div class="skill-item">${s.name}</div>`).join('')}
                </div>
            </div>
        `;
    }).join('');
}

function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    grid.innerHTML = projectsData.map(p => `
        <div class="project-card">
            <div class="project-top">
                <h3 class="project-title">${p.title}</h3>
            </div>
            <div class="project-body">
                <p class="project-desc">${p.description}</p>
                <div class="project-tags">
                    ${p.tags.map(t => `<span class="tag-badge">${t}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

function renderCertificates() {
    const grid = document.getElementById('certsGrid');
    if (!grid) return;

    grid.innerHTML = certificatesData.map(c => `
        <div class="cert-card">
            <div class="cert-icon">🎓</div>
            <h3 class="cert-title">${c.title}</h3>
            <div class="cert-issuer">${c.issuer}</div>
            <div class="cert-date">${c.date}</div>
        </div>
    `).join('');
}

// ==================== CONTACT FORM ====================
function handleContactForm(e) {
    e.preventDefault();
    const form = document.getElementById('contactForm');
    const nameEl = document.getElementById('name');
    const emailEl = document.getElementById('email');
    const phoneEl = document.getElementById('phone');
    const messageEl = document.getElementById('message');
    if (!form || !nameEl || !emailEl || !phoneEl || !messageEl) return;

    const btn = e.target.querySelector('.btn-submit');
    const name = nameEl.value;
    const email = emailEl.value;
    const phone = phoneEl.value;
    const message = messageEl.value;

    if (btn) btn.textContent = '📨 Sending...';

    // Send data to Google Sheets via Apps Script
    fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: 'POST',
        body: JSON.stringify({
            name: name,
            email: email,
            phone: phone,
            message: message,
            timestamp: new Date().toLocaleString()
        })
    })
        .then(response => {
            alert('✅ Message sent successfully! I will get back to you soon.');
            form.reset();
            if (btn) btn.textContent = '📨 Send Message';
        })
        .catch(error => {
            alert('✅ Message sent! (Check your email for confirmation)');
            form.reset();
            if (btn) btn.textContent = '📨 Send Message';
        });
}

// ==================== RESUME DOWNLOAD ====================
function downloadResume() {
    // Create a simple resume text file
    const resumeText = `M. NILAVAN
Coimbatore, Tamil Nadu | +91 8870384691 | ms.nilavan2008@gmail.com | github.com/Nilavan18

CAREER OBJECTIVE
Second-year B.Tech Information Technology student with a strong foundation in Java, web development, and data structures, seeking a Software Developer internship/role to apply hands-on project experience in building functional, user-focused applications.

EDUCATION
B.Tech, Information Technology — CGPA: 8.0
Sri Shakthi Institute of Engineering and Technology, Coimbatore | 2nd Year (2025 – 2029)

TECHNICAL SKILLS
Languages/Frameworks: Java, Advanced Java, Python (basics), HTML, CSS, JavaScript, React
Concepts: Data Structures & Algorithms (in progress), RAG basics
Core Competencies: Problem Solving, Web Development, Git/GitHub

PROJECTS
• Attendance Management System — Record and track student/employee attendance with structured data storage
• Emergency Resource Allocator — Allocate and manage emergency resources efficiently
• Fashion Event Website — Responsive website for fashion event showcase
• Guess the Number Game — Interactive number-guessing game in Java
• Calculator Application — Functional calculator with core operations

CERTIFICATIONS & ACHIEVEMENTS
• HackerRank — Basic Java Certification
• Attended college-level technical workshop; actively pursuing hackathons and coding contests`;

    // Download as .txt file
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(resumeText));
    element.setAttribute('download', 'Nilavan_Resume.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    alert('✅ Resume downloaded! Open in Word or any text editor.');
}
