const internships = [
    {
        title: "Frontend Developer",
        domain: "Web Development",
        location: "Remote",
        skills: "HTML, CSS, JavaScript"
    },
    {
        title: "AI Developer",
        domain: "AI & ML",
        location: "Chennai",
        skills: "Python, Machine Learning"
    },
    {
        title: "Data Analyst",
        domain: "Data Science",
        location: "Remote",
        skills: "Python, SQL, Excel"
    },
    {
        title: "Web Developer",
        domain: "Web Development",
        location: "Bangalore",
        skills: "HTML, CSS, React"
    }
];

const internshipList = document.getElementById("internshipList");
const searchInput = document.getElementById("searchInput");
const domainFilter = document.getElementById("domainFilter");

function displayInternships() {
    const search = searchInput.value.toLowerCase();
    const domain = domainFilter.value;

    const filtered = internships.filter(item => {
        const matchesSearch =
            item.title.toLowerCase().includes(search) ||
            item.skills.toLowerCase().includes(search);

        const matchesDomain =
            domain === "all" || item.domain === domain;

        return matchesSearch && matchesDomain;
    });

    internshipList.innerHTML = "";

    if (filtered.length === 0) {
        internshipList.innerHTML = "<p>No internships found.</p>";
        return;
    }

    filtered.forEach(item => {
        internshipList.innerHTML += `
            <div class="card">
                <h2>${item.title}</h2>
                <p><b>Domain:</b> ${item.domain}</p>
                <p><b>Location:</b> ${item.location}</p>
                <p><b>Skills:</b> ${item.skills}</p>
            </div>
        `;
    });
}

searchInput.addEventListener("input", displayInternships);
domainFilter.addEventListener("change", displayInternships);

displayInternships();