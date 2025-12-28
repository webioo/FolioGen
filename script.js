const portfolioForm = document.getElementById('portfolioForm');
const portfolioPreview = document.getElementById('portfolioPreview');
const downloadBtn = document.getElementById('downloadBtn');
const themeToggle = document.getElementById('themeToggle');

// ========== Theme Management ==========
// Initialize theme from localStorage or system preference
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
}

function setTheme(theme) {
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️ Light Theme';
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.textContent = '🌙 Dark Theme';
        localStorage.setItem('theme', 'light');
    }
}

themeToggle.addEventListener('click', () => {
    const currentTheme = localStorage.getItem('theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
});

// ========== Dynamic Fields Management ==========
function addEducation() {
    const container = document.getElementById('educationContainer');
    const newItem = document.createElement('div');
    newItem.className = 'dynamic-item';
    newItem.innerHTML = `
        <div class="form-group">
            <label>Education Details</label>
            <textarea class="education-input" placeholder="Bachelor of Science in Computer Science, University Name, 2020" rows="2"></textarea>
        </div>
        <button type="button" class="btn btn-remove" onclick="removeEducation(this)">✕ Remove</button>
    `;
    container.appendChild(newItem);
}

function removeEducation(button) {
    const container = document.getElementById('educationContainer');
    if (container.children.length > 1) {
        button.parentElement.remove();
    } else {
        alert('At least one education entry is required');
    }
}

function addProject() {
    const container = document.getElementById('projectsContainer');
    const newItem = document.createElement('div');
    newItem.className = 'dynamic-item';
    newItem.innerHTML = `
        <div class="form-group">
            <label>Project Name</label>
            <input type="text" class="project-name" placeholder="E-commerce Platform">
        </div>
        <div class="form-group">
            <label>Project Link (Optional)</label>
            <input type="url" class="project-url" placeholder="https://github.com/username/project">
        </div>
        <button type="button" class="btn btn-remove" onclick="removeProject(this)">✕ Remove</button>
    `;
    container.appendChild(newItem);
}

function removeProject(button) {
    const container = document.getElementById('projectsContainer');
    if (container.children.length > 1) {
        button.parentElement.remove();
    } else {
        alert('At least one project entry is required');
    }
}

function addExperience() {
    const container = document.getElementById('experienceContainer');
    const newItem = document.createElement('div');
    newItem.className = 'dynamic-item';
    newItem.innerHTML = `
        <div class="form-group">
            <label>Work Experience Details</label>
            <textarea class="experience-input" placeholder="Senior Developer at Tech Company (2021-Present)" rows="3"></textarea>
        </div>
        <button type="button" class="btn btn-remove" onclick="removeExperience(this)">✕ Remove</button>
    `;
    container.appendChild(newItem);
}

function removeExperience(button) {
    const container = document.getElementById('experienceContainer');
    if (container.children.length > 1) {
        button.parentElement.remove();
    } else {
        alert('At least one work experience entry is required');
    }
}

// ========== Form Handler ==========
portfolioForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Collect form data
    const formData = {
        fullName: document.getElementById('fullName').value.trim(),
        role: document.getElementById('role').value.trim(),
        bio: document.getElementById('bio').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        linkedin: document.getElementById('linkedin').value.trim(),
        github: document.getElementById('github').value.trim(),
        skills: document.getElementById('skills').value.trim(),
    };

    // Collect education entries
    const educationInputs = document.querySelectorAll('.education-input');
    formData.educationArray = Array.from(educationInputs)
        .map(input => input.value.trim())
        .filter(text => text.length > 0);

    // Collect experience entries
    const experienceInputs = document.querySelectorAll('.experience-input');
    formData.experienceArray = Array.from(experienceInputs)
        .map(input => input.value.trim())
        .filter(text => text.length > 0);

    // Collect project entries
    const projectNameInputs = document.querySelectorAll('.project-name');
    const projectUrlInputs = document.querySelectorAll('.project-url');
    formData.projectsArray = Array.from(projectNameInputs).map((nameInput, index) => ({
        name: nameInput.value.trim(),
        link: projectUrlInputs[index].value.trim()
    })).filter(project => project.name.length > 0);

    // Validate required fields
    if (!formData.fullName || !formData.role || !formData.bio || !formData.email || !formData.skills) {
        alert('Please fill in all required fields (marked with *)');
        return;
    }

    if (formData.educationArray.length === 0) {
        alert('Please add at least one education entry');
        return;
    }

    if (formData.experienceArray.length === 0) {
        alert('Please add at least one work experience entry');
        return;
    }

    if (formData.projectsArray.length === 0) {
        alert('Please add at least one project');
        return;
    }

    // Generate and display portfolio
    generatePortfolio(formData);
    downloadBtn.style.display = 'inline-block';
});

// ========== Portfolio Generation ==========
function generatePortfolio(data) {
    // Process skills into array
    const skillsArray = data.skills
        .split(',')
        .map(skill => skill.trim())
        .filter(skill => skill.length > 0);

    // Use pre-processed experience array
    const experienceArray = data.experienceArray || [];

    // Use pre-processed education array
    const educationArray = data.educationArray || [];

    // Use pre-processed projects array
    const projectsArray = data.projectsArray || [];

    // Build portfolio HTML
    const portfolioHTML = `
        <div class="portfolio">
            <!-- Hero Section -->
            <section class="portfolio-hero">
                <div class="hero-background">
                    <div class="hero-shape hero-shape-1"></div>
                    <div class="hero-shape hero-shape-2"></div>
                    <div class="hero-shape hero-shape-3"></div>
                </div>
                <div class="hero-content">
                    <div class="hero-badge">Welcome to my portfolio</div>
                    <h1>${escapeHtml(data.fullName)}</h1>
                    <p class="role">${escapeHtml(data.role)}</p>
                    <p class="bio">${escapeHtml(data.bio)}</p>
                    <div class="hero-cta">
                        <a href="#projects" class="cta-button">Explore My Work</a>
                    </div>
                </div>
            </section>

            <!-- About Section -->
            <section class="portfolio-section about-section">
                <div class="section-header">
                    <span class="section-icon">👤</span>
                    <h2>About Me</h2>
                </div>
                <div class="about-content">
                    <p>${escapeHtml(data.bio)}</p>
                </div>
            </section>

            <!-- Skills Section -->
            ${skillsArray.length > 0 ? `
                <section class="portfolio-section skills-section">
                    <div class="section-header">
                        <span class="section-icon">⚡</span>
                        <h2>Skills & Expertise</h2>
                    </div>
                    <div class="skills-grid">
                        ${skillsArray.map(skill => `
                            <div class="skill-badge">
                                <div class="skill-icon">✓</div>
                                <span>${escapeHtml(skill)}</span>
                            </div>
                        `).join('')}
                    </div>
                </section>
            ` : ''}

            <!-- Experience Section -->
            ${experienceArray.length > 0 ? `
                <section class="portfolio-section experience-section">
                    <div class="section-header">
                        <span class="section-icon">💼</span>
                        <h2>Professional Experience</h2>
                    </div>
                    <div class="timeline">
                        ${experienceArray.map((exp, idx) => `
                            <div class="timeline-item">
                                <div class="timeline-marker">
                                    <div class="timeline-dot"></div>
                                </div>
                                <div class="timeline-content">
                                    <h3>${escapeHtml(exp)}</h3>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>
            ` : ''}

            <!-- Education Section -->
            ${educationArray.length > 0 ? `
                <section class="portfolio-section education-section">
                    <div class="section-header">
                        <span class="section-icon">🎓</span>
                        <h2>Education</h2>
                    </div>
                    <div class="education-grid">
                        ${educationArray.map(edu => `
                            <div class="education-card">
                                <div class="education-icon">📚</div>
                                <h3>${escapeHtml(edu)}</h3>
                            </div>
                        `).join('')}
                    </div>
                </section>
            ` : ''}

            <!-- Projects Section -->
            ${projectsArray.length > 0 ? `
                <section class="portfolio-section projects-section" id="projects">
                    <div class="section-header">
                        <span class="section-icon">🚀</span>
                        <h2>Featured Projects</h2>
                    </div>
                    <div class="projects-grid">
                        ${projectsArray.map((project, idx) => `
                            <div class="project-card" style="animation-delay: ${idx * 0.1}s">
                                <div class="project-header">
                                    <div class="project-icon">💻</div>
                                    <div class="project-status">Featured</div>
                                </div>
                                <h3>${escapeHtml(project.name)}</h3>
                                <p>A showcase of my professional work and technical expertise.</p>
                                <div class="project-footer">
                                    ${project.link ? `<a href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer" class="project-link">
                                        <span>View Project</span>
                                        <span class="link-arrow">→</span>
                                    </a>` : '<span class="no-link">No link available</span>'}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>
            ` : ''}

            <!-- Contact Section -->
            <section class="portfolio-section contact-section">
                <div class="section-header">
                    <span class="section-icon">📬</span>
                    <h2>Get In Touch</h2>
                </div>
                <div class="contact-grid">
                    ${data.email && data.email.length > 0 ? `
                        <a href="mailto:${encodeURIComponent(data.email)}" class="contact-card">
                            <div class="contact-icon-box">📧</div>
                            <h3>Email</h3>
                            <p>${escapeHtml(data.email)}</p>
                        </a>
                    ` : ''}
                    ${data.phone && data.phone.length > 0 ? `
                        <a href="tel:${encodeURIComponent(data.phone)}" class="contact-card">
                            <div class="contact-icon-box">📱</div>
                            <h3>Phone</h3>
                            <p>${escapeHtml(data.phone)}</p>
                        </a>
                    ` : ''}
                    ${data.linkedin && data.linkedin.length > 0 ? `
                        <a href="${encodeURI(data.linkedin)}" target="_blank" rel="noopener noreferrer" class="contact-card">
                            <div class="contact-icon-box">💼</div>
                            <h3>LinkedIn</h3>
                            <p>Connect with me</p>
                        </a>
                    ` : ''}
                    ${data.github && data.github.length > 0 ? `
                        <a href="${encodeURI(data.github)}" target="_blank" rel="noopener noreferrer" class="contact-card">
                            <div class="contact-icon-box">🔗</div>
                            <h3>GitHub</h3>
                            <p>View my code</p>
                        </a>
                    ` : ''}
                </div>
            </section>

            <!-- Footer -->
            <footer class="portfolio-footer">
                <div class="footer-content">
                    <p>© ${new Date().getFullYear()} <span class="footer-name">${escapeHtml(data.fullName)}</span>. All rights reserved.</p>
                    <p class="footer-credit">Portfolio generated with <a href="https://foliogen.netlify.app/" target="_blank" rel="noopener noreferrer" class="credit-highlight">FolioGen</a></p>
                </div>
            </footer>
        </div>
    `;

    // Add fade-in animation
    portfolioPreview.style.opacity = '0';
    portfolioPreview.innerHTML = portfolioHTML;
    
    // Trigger animation
    setTimeout(() => {
        portfolioPreview.style.transition = 'opacity 0.6s ease-out';
        portfolioPreview.style.opacity = '1';
    }, 10);

    // Store data for download
    window.currentPortfolioData = {
        html: portfolioHTML,
        css: getCSSContent(),
        formData: data
    };

    // Scroll to preview with smooth behavior
    setTimeout(() => {
        portfolioPreview.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
}

// ========== Download Functionality ==========
downloadBtn.addEventListener('click', () => {
    if (!window.currentPortfolioData) {
        alert('Please generate a portfolio first');
        return;
    }

    const { formData } = window.currentPortfolioData;
    const fullHTML = generateDownloadHTML(formData);
    
    downloadFile(fullHTML, `${formatFilename(formData.fullName)}-portfolio.html`);
});

function generateDownloadHTML(data) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(data.fullName)} - Portfolio</title>
    <style>
${getCSSContent()}
    </style>
</head>
<body>
    <div class="portfolio-container">
        ${window.currentPortfolioData.html}
    </div>
</body>
</html>`;
}

function downloadFile(content, filename) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/html;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

function formatFilename(name) {
    return name
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '');
}

// ========== CSS Helper ==========
// This returns the portfolio styling (subset of main CSS)
function getCSSContent() {
    return `
:root {
    --primary-color: #6366f1;
    --primary-dark: #4f46e5;
    --primary-light: #818cf8;
    --secondary-color: #ec4899;
    --accent-color: #f59e0b;
    --success-color: #10b981;
    --text-dark: #1f2937;
    --text-light: #6b7280;
    --bg-light: #f8fafc;
    --bg-white: #ffffff;
    --border-color: #e2e8f0;
    --gradient-1: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    --gradient-2: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    background: linear-gradient(135deg, #f8fafc 0%, #f3f4f6 50%, #ede9fe 100%);
    color: var(--text-dark);
    line-height: 1.6;
    min-height: 100vh;
    padding: 2rem 1rem;
}

.portfolio-container {
    max-width: 1050px;
    margin: 0 auto;
    background: var(--bg-white);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 30px 60px rgba(99, 102, 241, 0.2), 0 0 100px rgba(139, 92, 246, 0.1);
}

.portfolio a {
    color: var(--primary-color);
    text-decoration: none;
    transition: color 0.3s ease;
}

.portfolio a:hover {
    color: var(--primary-dark);
    text-decoration: underline;
}

@keyframes float-shape {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-30px) rotate(5deg); }
}

@keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
}

.portfolio-hero {
    position: relative;
    text-align: center;
    padding: 5rem 2rem;
    background: var(--gradient-1);
    overflow: hidden;
    min-height: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.hero-background {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
}

.hero-shape {
    position: absolute;
    border-radius: 50%;
    opacity: 0.1;
    animation: float-shape 6s ease-in-out infinite;
}

.hero-shape-1 {
    width: 300px;
    height: 300px;
    background: white;
    top: -50px;
    right: -50px;
    animation-delay: 0s;
}

.hero-shape-2 {
    width: 200px;
    height: 200px;
    background: white;
    bottom: -30px;
    left: 10%;
    animation-delay: 1s;
}

.hero-shape-3 {
    width: 150px;
    height: 150px;
    background: white;
    top: 50%;
    left: 5%;
    animation-delay: 2s;
}

.hero-content {
    position: relative;
    z-index: 2;
    color: white;
    animation: fadeInUp 0.8s ease-out;
}

.hero-badge {
    display: inline-block;
    background: rgba(255, 255, 255, 0.2);
    border: 2px solid rgba(255, 255, 255, 0.3);
    padding: 0.5rem 1.2rem;
    border-radius: 50px;
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 1.5rem;
    backdrop-filter: blur(10px);
}

.portfolio-hero h1 {
    font-size: 3.5rem;
    margin-bottom: 0.5rem;
    color: white;
    font-weight: 900;
    letter-spacing: -1px;
}

.portfolio-hero .role {
    font-size: 1.4rem;
    color: rgba(255, 255, 255, 0.95);
    font-weight: 600;
    margin-bottom: 1rem;
}

.portfolio-hero .bio {
    font-size: 1.05rem;
    color: rgba(255, 255, 255, 0.85);
    max-width: 600px;
    margin: 1rem auto 2rem;
    line-height: 1.8;
}

.hero-cta {
    margin-top: 2rem;
}

.cta-button {
    display: inline-block;
    background: white;
    color: var(--primary-dark);
    padding: 1rem 2.5rem;
    border-radius: 50px;
    text-decoration: none;
    font-weight: 700;
    transition: all 0.3s ease;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.cta-button:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
}

.portfolio-section {
    padding: 4rem 3rem;
    border-bottom: 1px solid var(--border-color);
}

.portfolio-section:last-of-type {
    border-bottom: none;
}

.section-header {
    display: flex;
    align-items: center;
    margin-bottom: 2.5rem;
    gap: 1rem;
}

.section-icon {
    font-size: 2rem;
}

.portfolio-section h2 {
    font-size: 2rem;
    color: var(--text-dark);
    font-weight: 800;
    margin: 0;
    letter-spacing: -0.5px;
}

.portfolio-section h2::after {
    display: none;
}

.about-content {
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(236, 72, 153, 0.05));
    border: 2px solid var(--border-color);
    padding: 2rem;
    border-radius: 12px;
    line-height: 1.8;
    font-size: 1.05rem;
    color: var(--text-dark);
}

.skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 1.2rem;
}

.skill-badge {
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(236, 72, 153, 0.08));
    border: 2px solid var(--border-color);
    color: var(--text-dark);
    padding: 1rem;
    border-radius: 12px;
    text-align: center;
    font-weight: 600;
    font-size: 0.95rem;
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
}

.skill-icon {
    font-size: 1.2rem;
    color: var(--success-color);
}

.skill-badge:hover {
    background: var(--gradient-1);
    color: white;
    border-color: var(--primary-color);
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
}

.timeline {
    position: relative;
}

.timeline-item {
    display: flex;
    gap: 2rem;
    margin-bottom: 2rem;
    position: relative;
}

.timeline-item:not(:last-child)::after {
    content: '';
    position: absolute;
    left: 1.5rem;
    top: 4rem;
    width: 2px;
    height: calc(100% - 3rem);
    background: linear-gradient(to bottom, var(--primary-light), transparent);
}

.timeline-marker {
    flex-shrink: 0;
}

.timeline-dot {
    width: 1rem;
    height: 1rem;
    background: var(--gradient-1);
    border-radius: 50%;
    border: 3px solid white;
    box-shadow: 0 0 0 3px var(--primary-light);
}

.timeline-content {
    padding-top: 0.5rem;
}

.timeline-content h3 {
    font-size: 1.1rem;
    color: var(--text-dark);
    font-weight: 700;
    margin-bottom: 0.5rem;
}

.education-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
}

.education-card {
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(236, 72, 153, 0.05));
    border: 2px solid var(--border-color);
    padding: 2rem;
    border-radius: 12px;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
}

.education-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--gradient-1);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
}

.education-card:hover {
    border-color: var(--primary-light);
    box-shadow: 0 10px 30px rgba(99, 102, 241, 0.15);
    transform: translateY(-5px);
}

.education-card:hover::before {
    transform: scaleX(1);
}

.education-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
}

.education-card h3 {
    font-size: 1.05rem;
    color: var(--text-dark);
    font-weight: 700;
    line-height: 1.6;
}

.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.project-card {
    background: var(--bg-white);
    padding: 2rem;
    border-radius: 12px;
    border: 2px solid var(--border-color);
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    animation: fadeInUp 0.5s ease-out forwards;
    opacity: 0;
}

.project-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: var(--gradient-1);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
}

.project-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
}

.project-icon {
    font-size: 2rem;
}

.project-status {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
    color: white;
    padding: 0.3rem 0.8rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 700;
}

.project-card h3 {
    font-size: 1.3rem;
    margin-bottom: 0.75rem;
    color: var(--text-dark);
    font-weight: 700;
}

.project-card p {
    color: var(--text-light);
    font-size: 0.9rem;
    line-height: 1.6;
    margin-bottom: 1.5rem;
    flex-grow: 1;
}

.project-footer {
    margin-top: auto;
}

.project-link {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--primary-color);
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s ease;
    padding: 0.5rem 0;
}

.project-link:hover {
    color: var(--primary-dark);
}

.link-arrow {
    display: inline-block;
    transition: transform 0.3s ease;
}

.project-link:hover .link-arrow {
    transform: translateX(4px);
}

.no-link {
    color: var(--text-light);
    font-size: 0.9rem;
    font-style: italic;
}

.contact-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
}

.contact-card {
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.05), rgba(236, 72, 153, 0.05));
    border: 2px solid var(--border-color);
    padding: 2rem;
    border-radius: 12px;
    text-align: center;
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    text-decoration: none;
    color: inherit;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
}

.contact-icon-box {
    font-size: 2.5rem;
}

.contact-card h3 {
    font-size: 1.1rem;
    color: var(--text-dark);
    font-weight: 700;
    margin: 0;
}

.contact-card p {
    color: var(--text-light);
    margin: 0;
    font-size: 0.95rem;
}

.contact-card:hover {
    background: var(--gradient-1);
    color: white;
    border-color: var(--primary-color);
    transform: translateY(-8px) scale(1.05);
    box-shadow: 0 15px 40px rgba(99, 102, 241, 0.3);
}

.contact-card:hover h3,
.contact-card:hover p {
    color: white;
}

.portfolio-footer {
    background: linear-gradient(135deg, rgba(99, 102, 241, 0.08), rgba(236, 72, 153, 0.08));
    padding: 2rem 3rem;
    text-align: center;
    border-top: 1px solid var(--border-color);
}

.footer-content p {
    margin: 0.5rem 0;
    color: var(--text-dark);
    font-size: 0.95rem;
}

.footer-name {
    font-weight: 700;
    color: var(--primary-color);
}

.credit-highlight {
    font-weight: 700;
    color: var(--primary-color);
    text-decoration: none;
    transition: color 0.3s ease;
}

.credit-highlight:hover {
    color: var(--primary-dark);
    text-decoration: underline;
}

@media (max-width: 768px) {
    .portfolio-hero {
        padding: 3rem 1.5rem;
        min-height: 400px;
    }

    .portfolio-hero h1 {
        font-size: 2.5rem;
    }

    .portfolio-hero .role {
        font-size: 1.2rem;
    }

    .portfolio-section {
        padding: 2rem 1.5rem;
    }

    .skills-grid {
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        gap: 0.8rem;
    }

    .contact-grid {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 480px) {
    .portfolio-hero h1 {
        font-size: 1.8rem;
    }

    .portfolio-hero .role {
        font-size: 1rem;
    }

    .portfolio-section h2 {
        font-size: 1.5rem;
    }

    .skills-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
`;
}

// ========== HTML Utilities ==========
function escapeHtml(text) {
    if (!text) return '';
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ========== Initialize ==========
initializeTheme();
