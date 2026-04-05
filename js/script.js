// Default Projects Data
const defaultProjects = [
    {
        id: 1,
        name: "Employee Management System",
        technologies: "Java, Spring Boot, MySQL",
        description: "Developed backend system to manage employee records including create, update, delete, and search operations.",
        explanation: "Designed REST APIs to handle employee data and support efficient database communication. Managed 1000+ employee records through secure CRUD APIs reducing manual administrative work by 40%. Implemented layered architecture (Controller, Service, Repository) ensuring scalability and maintainability.",
        liveLink: "",
        githubLink: "https://github.com/Nitin88362/employee-management-system"
    },
    {
        id: 2,
        name: "E-Commerce Backend System",
        technologies: "Spring Boot, MySQL",
        description: "Designed backend services for product catalog, user management, and order processing.",
        explanation: "Developed REST APIs supporting product operations for 500+ products. Implemented user authentication and data validation to improve application security. Structured database schema to efficiently manage products, orders, and customer data.",
        liveLink: "",
        githubLink: "https://github.com/Nitin88362/ecommerce-backend"
    },
    {
        id: 3,
        name: "Hospital Management System",
        technologies: "Java, JSP, Servlets, MySQL",
        description: "Developed web-based hospital management system to automate administrative operations.",
        explanation: "Implemented patient registration, doctor management, and appointment scheduling modules. Automated appointment scheduling reducing patient waiting time by 35%. Designed application using MVC architecture for better code organization and maintainability.",
        liveLink: "",
        githubLink: "https://github.com/Nitin88362/hospital-management"
    }
];

// Initialize projects from localStorage or use defaults
let projects = JSON.parse(localStorage.getItem('portfolioProjects')) || defaultProjects;
let nextId = Math.max(...projects.map(p => p.id), 0) + 1;

// DOM Elements
const addProjectBtn = document.getElementById('addProjectBtn');
const projectModal = document.getElementById('projectModal');
const projectForm = document.getElementById('projectForm');
const modalTitle = document.getElementById('modalTitle');
const cancelBtn = document.getElementById('cancelBtn');
const closeBtn = document.querySelector('.close');
const projectsGrid = document.getElementById('projectsGrid');

// Modal Form Inputs
const projectNameInput = document.getElementById('projectName');
const technologiesInput = document.getElementById('technologies');
const descriptionInput = document.getElementById('description');
const explanationInput = document.getElementById('explanation');
const liveLinkInput = document.getElementById('liveLink');
const githubLinkInput = document.getElementById('githubLink');

// Navigation Mobile Menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Project Modal Functions
let editingProjectId = null;

addProjectBtn.addEventListener('click', () => {
    editingProjectId = null;
    modalTitle.textContent = 'Add New Project';
    projectForm.reset();
    projectModal.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    projectModal.style.display = 'none';
});

cancelBtn.addEventListener('click', () => {
    projectModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        projectModal.style.display = 'none';
    }
});

projectForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const projectData = {
        name: projectNameInput.value.trim(),
        technologies: technologiesInput.value.trim(),
        description: descriptionInput.value.trim(),
        explanation: explanationInput.value.trim(),
        liveLink: liveLinkInput.value.trim(),
        githubLink: githubLinkInput.value.trim()
    };

    // Validation
    if (!projectData.name || !projectData.description || !projectData.explanation || !projectData.githubLink) {
        alert('Please fill in all required fields (marked with *)');
        return;
    }

    if (!isValidURL(projectData.githubLink)) {
        alert('Please enter a valid GitHub link');
        return;
    }

    if (projectData.liveLink && !isValidURL(projectData.liveLink)) {
        alert('Please enter a valid Live link');
        return;
    }

    if (editingProjectId) {
        // Update existing project
        const projectIndex = projects.findIndex(p => p.id === editingProjectId);
        if (projectIndex !== -1) {
            projects[projectIndex] = {
                id: editingProjectId,
                ...projectData
            };
        }
    } else {
        // Add new project
        projects.push({
            id: nextId++,
            ...projectData
        });
    }

    // Save to localStorage
    localStorage.setItem('portfolioProjects', JSON.stringify(projects));

    // Reset and close modal
    projectForm.reset();
    projectModal.style.display = 'none';
    editingProjectId = null;

    // Render projects
    renderProjects();
});

function isValidURL(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

function editProject(id) {
    editingProjectId = id;
    const project = projects.find(p => p.id === id);
    
    if (project) {
        projectNameInput.value = project.name;
        technologiesInput.value = project.technologies;
        descriptionInput.value = project.description;
        explanationInput.value = project.explanation;
        liveLinkInput.value = project.liveLink || '';
        githubLinkInput.value = project.githubLink;
        
        modalTitle.textContent = 'Edit Project';
        projectModal.style.display = 'block';
    }
}

function deleteProject(id) {
    if (confirm('Are you sure you want to delete this project?')) {
        projects = projects.filter(p => p.id !== id);
        localStorage.setItem('portfolioProjects', JSON.stringify(projects));
        renderProjects();
    }
}

function renderProjects() {
    projectsGrid.innerHTML = '';
    
    if (projects.length === 0) {
        projectsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #6b7280;">No projects yet. Click "Add New Project" to add one!</p>';
        return;
    }

    projects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
    });
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    const liveLink = project.liveLink ? `<a href="${project.liveLink}" target="_blank" class="project-link">Live Demo</a>` : '';
    
    card.innerHTML = `
        <div class="project-header">
            <h3 class="project-title">${escapeHtml(project.name)}</h3>
            <p class="project-tech">${escapeHtml(project.technologies)}</p>
        </div>
        <div class="project-body">
            <div class="project-description">
                <strong>Description:</strong><br>
                ${escapeHtml(project.description)}
            </div>
            <div class="project-explanation">
                <strong>Explanation:</strong><br>
                ${escapeHtml(project.explanation)}
            </div>
            <div class="project-links">
                ${liveLink}
                <a href="${project.githubLink}" target="_blank" class="project-link">GitHub</a>
            </div>
        </div>
    `;
    
    return card;
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Initialize projects on page load
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
});

// Add scroll animation for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill categories and education items on scroll
document.querySelectorAll('.skill-category, .education-item, .timeline-item').forEach(el => {
    observer.observe(el);
});
