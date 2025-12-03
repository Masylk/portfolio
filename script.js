// Projects data - Add your projects here
const projects = [
    {
        title: "ProcessFlow",
        description: "A SaaS platform founded and built over 14 months to help companies document and share internal processes, boosting knowledge sharing and productivity. The project went live with 50+ active users and was incubated at Station F through the 42 Incubation Program.",
        tags: ["TypeScript", "Next.js", "Supabase", "Prisma", "TailwindCSS", "Startup"],
        github: "https://github.com/Masylk/ProcessFlow",
        demo: "https://process-flow-drab.vercel.app"
    },
    {
        title: "Free Games",
        description: "An interactive gaming platform developed during an internship at Free/Iliad. Collaborated with 6 developers and 3 web designers to create a collection of engaging games designed to be played directly in Free retail stores.",
        tags: ["Godot", "Next.js", "Prisma", "TypeScript", "TailwindCSS", "Videogame"],
        github: null,
        demo: null
    },
    {
        title: "Meeting Record Generator",
        description: "An AI-powered application that automatically summarizes and records meetings in real-time. Led a team of 3 developers during an internship at Free/Iliad to create an efficient tool for capturing and organizing meeting insights.",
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
            <div class="project-image">📁</div>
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
