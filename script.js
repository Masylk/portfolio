// Projects data - Add your projects here
const projects = [
    {
        title: "Project 1",
        description: "A brief description of your first project. Explain what it does and what technologies you used.",
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/yourusername/project1",
        demo: "https://yourusername.github.io/project1"
    },
    {
        title: "Project 2",
        description: "A brief description of your second project. Explain what it does and what technologies you used.",
        tags: ["React", "Node.js", "MongoDB"],
        github: "https://github.com/yourusername/project2",
        demo: "https://project2-demo.com"
    },
    {
        title: "Project 3",
        description: "A brief description of your third project. Explain what it does and what technologies you used.",
        tags: ["Vue.js", "Python", "API"],
        github: "https://github.com/yourusername/project3",
        demo: "https://yourusername.github.io/project3"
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
                <div class="project-links">
                    <a href="${project.github}" target="_blank" class="project-link">GitHub</a>
                    <a href="${project.demo}" target="_blank" class="project-link">Demo</a>
                </div>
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
