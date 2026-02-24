let seniors = [
    {
        name: "Rohit Sharma",
        field: "Data Science",
        company: "TCS",
        skills: "Python, Machine Learning",
        academicYear: "2018 - 2022",
        role: "alumni",
        recommended: false
    },
    {
        name: "Priya Verma",
        field: "MBA",
        company: "Deloitte",
        skills: "Business Analytics, Management",
        academicYear: "2017 - 2021",
        role: "alumni",
        recommended: false
    },
    {
        name: "Amit Singh",
        field: "GATE, Core Electronics",
        company: "ISRO",
        skills: "Electronics, Embedded Systems",
        academicYear: "2016 - 2020",
        role: "alumni",
        recommended: false
    },
    {
        name: "Sneha Kapoor",
        field: "Cyber Security",
        company: "Infosys",
        skills: "Network Security, Ethical Hacking",
        academicYear: "2018 - 2022",
        role: "alumni",
        recommended: false
    
    },
    {
        name: "Arjun Patel",
        field: "Web Development",
        company: "Flipkart",
        skills: "React, Node.js, UI/UX",
        academicYear: "2017 - 2021",
        role: "alumni",
        recommended: false
    },
    {
        name: "Meera Iyer",
        field: "Product Management",
        company: "Amazon",
        skills: "Product Strategy, Analytics",
        academicYear: "2016 - 2020",
        role: "alumni",
        recommended: false
    },
    {
        name: "Vikas Rao",
        field: "Government Jobs",
        company: "UPSC Qualified",
        skills: "Civil Services, Public Policy",
        academicYear: "2018 - 2022",
        role: "alumni",
        recommended: false
    },
    {
        name: "Tanvi Sharma",
        field: "Startups",
        company: "Founder - TechNova",
        skills: "Entrepreneurship, Fundraising",
        academicYear: "2017 - 2021",
        role: "alumni",
        recommended: false
    },
    {
        name: "Ananya Gupta",
        field: "DSA & Placement Prep",
        company: "Final Year - BTech CSE",
        skills: "Data Structures, Aptitude, Mock Interviews",
        role: "Senior",
        academicYear: "2022 - 2026",
        recommended: false
    },
    {
        name: "Ritik Sharma",
        field: "Web Development",
        company: "3rd Year - BTech CSE",
        skills: "React, Node.js, UI Design",
        role: "Senior",
        academicYear: "2022 - 2026",
        recommended: false
    },
    {
        name: "Aditya Verma",
        field: "Competitive Programming",
        company: "3rd Year - BTech IT",
        skills: "Codeforces, LeetCode, Algorithms",
        role: "Senior",
        academicYear: "2021 - 2025",
        recommended: false
    
    }   
];

// Save to localStorage
function saveData() {
    localStorage.setItem("seniors", JSON.stringify(seniors));
}

function displayProfiles(list, searchTerm = "") {
    const container = document.getElementById("profilesContainer");
    if (!container) return;

    container.innerHTML = "";

    list.forEach((senior, index) => {

        let badge = "";
        // ⭐ Faculty Recommended tag
let recommendationTag = "";
if (senior.recommended) {
    recommendationTag = "<p style='color:#facc15;'>⭐ Faculty Recommended</p>";
}

// ⭐ Recommend button (only for faculty)
let recommendButton = "";
const currentRole = localStorage.getItem("currentRole");

if (currentRole === "faculty" && senior.role && senior.role.toLowerCase() === "alumni") {
    recommendButton = `<button onclick="recommendAlumni(${index})">⭐ Recommend</button>`;
}

if (senior.recommended) {
    recommendationTag = "<p style='color:#facc15;'>⭐ Faculty Recommended</p>";
}
        if (searchTerm && index === 0) {
            badge = "<p style='color:#16a34a; font-weight:bold;'>🏆 Top Match for You</p>";
        }

        container.innerHTML += `
            <div class="card">
    <div class="avatar">
        <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="Profile">
    </div>

    ${badge}

    <span class="verified">
    ✔ Verified ${senior.role ? senior.role : "alumni"}
</span>
${recommendationTag}
    <p><b>Field:</b> ${senior.field}</p>
    <p><b>Company:</b> ${senior.company}</p>
    <p><b>Skills:</b> ${senior.skills}</p>
    <button class="mentorship-btn" onclick="openModal()">Request Mentorship</button>
    <button class="referral-btn" onclick="alert('Referral request sent!')">Request Referral</button>
    ${recommendButton}
</div>
        `;
    });
}

function searchProfiles() {
    const input = document.getElementById("searchInput").value.toLowerCase();

    const filtered = seniors.filter(senior =>
        senior.field.toLowerCase().includes(input) ||
        senior.skills.toLowerCase().includes(input)
    );

    if (filtered.length === 0) {
        document.getElementById("profilesContainer").innerHTML =
            "<p style='text-align:center; color:white;'>No matching alumni found.</p>";
        return;
    }

    displayProfiles(filtered, input);
}

function quickSearch(term) {
    document.getElementById("searchInput").value = term;
    searchProfiles();
    const tags = document.querySelectorAll(".tags span");
    tags.forEach(tag => tag.classList.remove("active-tag"));
    const clickedTag = Array.from(tags).find(tag => tag.innerText === term);
    if (clickedTag) {
        clickedTag.classList.add("active-tag");
    }
}

function addSenior() {
    const name = document.getElementById("adminName").value;
    const field = document.getElementById("adminField").value;
    const company = document.getElementById("adminCompany").value;
    const skills = document.getElementById("adminSkills").value;

    if (!name || !field || !company || !skills) {
        document.getElementById("adminMessage").innerText = "Please fill all fields!";
        return;
    }

    seniors.push({ name, field, company, skills });
    saveData();

    document.getElementById("adminMessage").innerText = "Alumni record added successfully!";
}

window.onload = function() {
    displayProfiles(seniors);
};
function openModal() {
    document.getElementById("requestModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("requestModal").style.display = "none";
}

function submitRequest() {
    alert("Request Sent Successfully!");
    closeModal();
}
let selectedRole = "";

function selectRole(role, element) {
    selectedRole = role;

    const buttons = document.querySelectorAll(".role-selection button");
    buttons.forEach(btn => btn.classList.remove("active-role"));

    element.classList.add("active-role");

    // 👇 NEW PART (auto-fill ID field)
    document.getElementById("userId").value = role;
}
function login() {
    const id = document.getElementById("userId").value;
    const pass = document.getElementById("password").value;

    if (!selectedRole) {
        document.getElementById("loginMessage").innerText = "Please select a role!";
        return;
    }

    // STUDENT LOGIN
    if (selectedRole === "student" && id === "student" && pass === "student123") {
        localStorage.setItem("currentRole", "student");
        window.location.href = "profiles.html";
    }

    // FACULTY LOGIN
    else if (selectedRole === "faculty" && id === "faculty" && pass === "faculty123") {
        localStorage.setItem("currentRole", "faculty");
        window.location.href = "profiles.html";
    }

    // ALUMNI LOGIN
    else if (selectedRole === "alumni" && id === "alumni" && pass === "alumni123") {
        localStorage.setItem("currentRole", "alumni");
        window.location.href = "profiles.html";
    }

    // INVALID
    else {
        document.getElementById("loginMessage").innerText = "Invalid credentials!";
    }
}
function recommendAlumni(index) {
    seniors[index].recommended = true;
    saveData();
    displayProfiles(seniors);
}
function filterCategory(category) {

    const filtered = seniors.filter(person => person.role === category);

    const container = document.getElementById("profilesContainer");
    container.innerHTML = "";

    filtered.forEach(person => {

        let extraInfo = "";

        if (category === "faculty") {
            extraInfo = `<p><b>Branch:</b> ${person.branch}</p>`;
        }
        else if (category === "alumni") {
            extraInfo = `<p><b>Academic Years:</b> ${person.academicYear}</p>`;
        }
        else if (category === "student") {
            extraInfo = `<p><b>Academic Years:</b> ${person.academicYear}</p>`;
        }

        container.innerHTML += `
            <div class="card">
                <h3>${person.name}</h3>
                ${extraInfo}
            </div>
        `;
    });
}

// Show all profiles when page loads
document.addEventListener("DOMContentLoaded", function () {
    displayProfiles(seniors);
});
