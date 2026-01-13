document.addEventListener("DOMContentLoaded", () => {

  // ===== SKILLS DATA =====
  const skills = [
    "Python",
    "Java",
    "SQL",
    "HTML",
    "CSS",
    "JavaScript",
    "Flask",
    "Git",
    "GitHub",
    "MySQL",
    "VS Code"
  ];

  const skillsContainer = document.getElementById("skillsContainer");

  if (skillsContainer) {
    skills.forEach(skill => {
      const span = document.createElement("span");
      span.className = "skill-badge";
      span.textContent = skill;
      skillsContainer.appendChild(span);
    });
  }

  // ===== PROJECTS DATA =====
  const projects = [
  {
    title: "Car Life Span Prediction Using Mileage",
    description:
      "Designed and developed a Flask-based web application that predicts the remaining lifespan of a vehicle using mileage data. Implemented Linear Regression for prediction logic, integrated MySQL to store user queries, and visualized trends using Matplotlib.",
    github: "https://github.com/ReddyJahnavi4316/car-life-span-prediction/"
  },
  {
    title: "Taste Quest – Restaurant Web Application",
    description:
      "Built a fully responsive restaurant website using HTML, CSS, and Bootstrap. Implemented booking and contact sections with a focus on usability, responsiveness, and cross-browser compatibility.",
    github: "https://github.com/ReddyJahnavi4316/TasteQuest-website"
  }
];


  const projectsContainer = document.getElementById("projectsContainer");

  if (projectsContainer) {
    projects.forEach(project => {
      const col = document.createElement("div");
      col.className = "col-md-6";

      col.innerHTML = `
        <div class="card project-card h-100">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${project.title}</h5>
            <p class="card-text">${project.description}</p>
            <a 
              href="${project.github}" 
              target="_blank" 
              rel="noopener noreferrer"
              class="btn btn-outline-primary btn-sm mt-auto">
              View on GitHub
            </a>
          </div>
        </div>
      `;

      projectsContainer.appendChild(col);
    });
  }
});
