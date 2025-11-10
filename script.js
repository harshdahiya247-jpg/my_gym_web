// NAVIGATION
const navLinks = document.querySelectorAll("nav a");
const pages = document.querySelectorAll(".page");

function showSection(id) {
  pages.forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const section = link.getAttribute("data-section");
    showSection(section);
  });
});

// MEMBER MANAGEMENT
const form = document.getElementById("memberForm");
const tableBody = document.querySelector("#memberTable tbody");
const searchBar = document.getElementById("searchBar");

let members = JSON.parse(localStorage.getItem("members")) || [];

// Render Table
function renderTable(data) {
  tableBody.innerHTML = "";

  if (data.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="5">No members found</td></tr>`;
    return;
  }

  data.forEach((m, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${m.name}</td>
      <td>${m.age}</td>
      <td>${m.plan}</td>
      <td>${m.joined}</td>
      <td><button class="delete-btn" data-index="${index}">❌</button></td>
    `;
    tableBody.appendChild(row);
  });
}

function saveToLocalStorage() {
  localStorage.setItem("members", JSON.stringify(members));
}

// Add Member
form.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value;
  const plan = document.getElementById("plan").value;
  const joined = new Date().toLocaleDateString();

  if (!name || !age || !plan) {
    alert("⚠️ Please fill all fields!");
    return;
  }

  // Prevent duplicate members
  if (members.some(m => m.name.toLowerCase() === name.toLowerCase())) {
    alert("⚠️ Member already exists!");
    return;
  }

  members.push({ name, age, plan, joined });
  saveToLocalStorage();
  renderTable(members);
  form.reset();
  alert("🏋‍♂ Member Added Successfully!");
});

// Delete Member
tableBody.addEventListener("click", e => {
  if (e.target.classList.contains("delete-btn")) {
    const index = e.target.getAttribute("data-index");
    if (confirm("Are you sure you want to remove this member?")) {
      members.splice(index, 1);
      saveToLocalStorage();
      renderTable(members);
    }
  }
});

// Search Member
searchBar.addEventListener("input", () => {
  const term = searchBar.value.toLowerCase();
  const filtered = members.filter(m => m.name.toLowerCase().includes(term));
  renderTable(filtered);
});

// Initial Render
renderTable(members);
