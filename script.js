// Projects data - Add your projects here
const projects = [
    {
        title: "ProcessFlow",
        description: "A <span class=\"highlight\">SaaS platform</span> founded and built over 14 months to help companies document and share internal processes, boosting knowledge sharing and productivity. The project went live with <span class=\"highlight\">50+ active users</span> and was incubated at <span class=\"highlight\">Station F</span> through the <span class=\"highlight\">42 Incubation Program</span>.",
        tags: ["TypeScript", "Next.js", "Supabase", "Prisma", "TailwindCSS", "Startup"],
        github: "https://github.com/Masylk/ProcessFlow",
        demo: "https://process-flow-drab.vercel.app"
    },
    {
        title: "Free Games",
        description: "An interactive gaming platform developed during an internship at <span class=\"highlight\">Free/Iliad</span>. Collaborated with <span class=\"highlight\">6 developers</span> and <span class=\"highlight\">3 web designers</span> to create a collection of engaging games designed to be played directly in <span class=\"highlight\">Free retail stores</span>.",
        tags: ["Godot", "Next.js", "Prisma", "TypeScript", "TailwindCSS", "Videogame"],
        github: null,
        demo: null
    },
    {
        title: "Meeting Record Generator",
        description: "An <span class=\"highlight\">AI-powered</span> application that automatically summarizes and records meetings in <span class=\"highlight\">real-time</span>. Led a team of <span class=\"highlight\">3 developers</span> during an internship at <span class=\"highlight\">Free/Iliad</span> to create an efficient tool for capturing and organizing meeting insights.",
        tags: ["Python", "Ollama", "AI", "Work tool"],
        github: null,
        demo: null
    }
];

// Function to render projects
function renderProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    
    projectsGrid.innerHTML = projects.map((project, index) => `
        <div class="project-card">
            <div class="project-image">${project.title === "ProcessFlow" ? ' <img src="assets/dc21379e524e98c3fa372c0c2d961f2f.png" alt="Station F" />' : (project.title === "Free Games" || project.title === "Meeting Record Generator") ? '<img src="assets/free-fr-logo-png_seeklogo-397805.png" alt="Free Project" />' : '📁'}</div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
            <div class="project-links">
                ${project.github ? `<a href="${project.github}" target="_blank" class="project-link">GitHub</a>` : ''}
                ${project.demo ? `<a href="${project.demo}" target="_blank" class="project-link">Demo</a>` : ''}
                ${!project.github && !project.demo ? '<button class="project-link" disabled>Private/Professional project</button>' : ''}
            </div>
        </div>
    `).join('');
}

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Initialize projects on page load
document.addEventListener('DOMContentLoaded', renderProjects);
