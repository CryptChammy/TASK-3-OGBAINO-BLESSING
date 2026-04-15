document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

function toggleDetails(id) {
  const el = document.getElementById(id);
  const allDetails = document.querySelectorAll(".job-details");

  allDetails.forEach((detail) => {
    if (detail.id !== id) detail.style.display = "none";
  });

  el.style.display = el.style.display === "block" ? "none" : "block";
}

const techSkills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "DOM Manipulation",
  "React basics",
  "MS Excel",
  "ICT Operations",
];
const softSkills = [
  "Project Management",
  "Human Resources",
  "Teamwork",
  "Critical Thinking",
  "Digital Strategy",
];

const populateSkills = (list, containerId) => {
  const container = document.getElementById(containerId);
  list.forEach((skill) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.innerText = skill;
    container.appendChild(span);
  });
};

populateSkills(techSkills, "tech-skills");
populateSkills(softSkills, "soft-skills");

const certs = [
  "Web Development (HTML/CSS/JS)",
  "Project Manager Professional (Nestle)",
  "Solution Creation (Nestle)",
  "Food Product Development",
  "Basic Laboratory Training",
  "Computer Appreciation (ICT)",
];

const certContainer = document.getElementById("cert-container");
certs.forEach((cert) => {
  const div = document.createElement("div");
  div.className = "cert-item";
  div.innerHTML = `<strong>${cert}</strong>`;
  certContainer.appendChild(div);
});
