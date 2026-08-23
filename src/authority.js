// ======================================
// AUTHORITY DASHBOARD
// ======================================
// ======================================
// AUTHORITY DEPARTMENT
// ======================================

const authoritySession =
  JSON.parse(
    sessionStorage.getItem("authoritySession") || "null"
  );

if (!authoritySession) {
  window.location.href = "/index.html";
}

const loggedInAuthority = authoritySession;

export function showAuthorityDashboard() {

  document.querySelector("#app").innerHTML = `
    <div class="authority-dashboard">

      <header class="authority-header">

        <div>
          <h1>Authority Dashboard</h1>
          <p>Manage and resolve civic complaints</p>
        </div>

        <button id="userViewBtn">
          User View
        </button>

        <button id ="authorityLogoutBtn">
        Logout
        </button>

      </header>


      <section class="authority-stats">

        <div class="stat-card">
          <h3>Total Complaints</h3>
          <p id="totalComplaints">0</p>
        </div>

        <div class="stat-card">
          <h3>Pending</h3>
          <p id="pendingComplaints">0</p>
        </div>

        <div class="stat-card">
          <h3>In Progress</h3>
          <p id="progressComplaints">0</p>
        </div>

        <div class="stat-card">
          <h3>Resolved</h3>
          <p id="resolvedComplaints">0</p>
        </div>

      </section>


      <section class="complaints-section">

        <h2>Complaints</h2>

        <div id="complaintsList"></div>

      </section>

    </div>
  `;


  loadAuthorityComplaints();


  document
    .querySelector("#userViewBtn")
    .addEventListener("click", () => {

      // वापस User Side पर
      window.location.href = "/";

    });
  document
    .querySelector("#authorityLogoutBtn")
    .addEventListener("click", () => {

      sessionStorage.removeItem("authoritySession");

      window.location.href = "/authority-login.html";

    });

}


// ======================================
// COMPLAINT DATA
// ======================================

const complaints = [

  {
    id: "CP-001",
    title: "Pothole near main road",
    category: "Road",
    priority: "High",
    status: "Pending",
    department: "Road"
  },

  {
    id: "CP-002",
    title: "Broken street light",
    category: "Street Light",
    priority: "Medium",
    status: "In Progress",
    department: "Electricity"
  },

  {
    id: "CP-003",
    title: "Garbage not collected",
    category: "Garbage",
    priority: "Low",
    status: "Resolved",
    department: "Sanitation"
  }

];
const savedComplaints =
  JSON.parse(localStorage.getItem("civicComplaints") || "[]");

complaints.push(...savedComplaints);


// ======================================
// SAVED COMPLAINT STATUSES
// ======================================

const savedStatuses = JSON.parse(
  localStorage.getItem("civicComplaintStatuses") || "{}"
);

complaints.forEach(complaint => {

  if (savedStatuses[complaint.id]) {
    complaint.status = savedStatuses[complaint.id];
  }

});


// ======================================
// SAVE COMPLAINT STATUS
// ======================================

function saveComplaintStatus(id, status) {

  const statuses = JSON.parse(
    localStorage.getItem("civicComplaintStatuses") || "{}"
  );

  statuses[id] = status;

  localStorage.setItem(
    "civicComplaintStatuses",
    JSON.stringify(statuses)
  );
}





const authorityDepartment =
  loggedInAuthority.department.toLowerCase();

const departmentComplaints = complaints.filter(
  complaint =>
    (complaint.department || "").toLowerCase() === authorityDepartment
);
// ======================================
// LOAD AUTHORITY DATA
// ======================================

function loadAuthorityComplaints() {

  const total = departmentComplaints.length;


  const pending = departmentComplaints.filter(
    complaint => complaint.status === "Pending"
  ).length;


  const progress = departmentComplaints.filter(
    complaint => complaint.status === "In Progress"
  ).length;


  const resolved = departmentComplaints.filter(
    complaint => complaint.status === "Resolved"
  ).length;


  document.querySelector("#totalComplaints").textContent = total;

  document.querySelector("#pendingComplaints").textContent = pending;

  document.querySelector("#progressComplaints").textContent = progress;

  document.querySelector("#resolvedComplaints").textContent = resolved;


  const list = document.querySelector("#complaintsList");



  list.innerHTML = departmentComplaints.map(complaint => {

    // Coordinates को अलग-अलग possible formats से निकालना
    const latitude =
      complaint.latitude ??
      complaint.coordinates?.latitude ??
      complaint.coordinates?.lat;

    const longitude =
      complaint.longitude ??
      complaint.coordinates?.longitude ??
      complaint.coordinates?.lng;

    // Photo
    const photo =
      typeof complaint.photo === "string"
        ? complaint.photo
        : complaint.photo?.dataUrl ||
        complaint.photo?.url ||
        complaint.photo?.src ||
        null;


    return `
    <div class="complaint-card">

      <div>

        <span class="complaint-id">
          ${complaint.id}
        </span>

        <h3>
          ${complaint.title}
        </h3>

        <p>
          Category:
          <strong>${complaint.category || "Not available"}</strong>
        </p>

        <p>
          Department:
          <strong>${complaint.department || "Not assigned"}</strong>
        </p>

        <p>
          Location:
          <strong>${complaint.location || "Location not available"}</strong>
        </p>

        ${latitude != null && longitude != null
        ? `
              <p>
                Coordinates:
                <strong>
                  ${Number(latitude).toFixed(5)},
                  ${Number(longitude).toFixed(5)}
                </strong>
              </p>
            `
        : ""
      }

        <p>
          Priority:
          <strong>${complaint.priority || "Not available"}</strong>
        </p>

        <p>
          Status:
          <strong class="status-badge ${complaint.status
        .toLowerCase()
        .replace(/\s+/g, "-")}">
            ${complaint.status}
          </strong>
        </p>

        ${photo
        ? `
              <div class="complaint-photo">
                <img
                  src="${photo}"
                  alt="Complaint Photo"
                  style="
                    width:300px;
                    max-width:100%;
                    border-radius:10px;
                    margin-top:10px;
                  "
                >
              </div>
            `
        : ""
      }

      </div>

      ${complaint.status === "Pending"
        ? `
            <button
              class="progress-btn"
              data-id="${complaint.id}"
            >
              Mark In Progress
            </button>
          `
        : complaint.status === "In Progress"
          ? `
              <button
                class="resolve-btn"
                data-id="${complaint.id}"
              >
                Mark Resolved
              </button>
            `
          : `
              <span class="resolved-label">
                Resolved ✓
              </span>
            `
      }

    </div>
  `;
  }).join("");




  // Resolve buttons


  // ======================================
  // MARK IN PROGRESS
  // ======================================

  document
    .querySelectorAll(".progress-btn")
    .forEach(button => {

      button.addEventListener("click", () => {

        const id = button.dataset.id;

        const complaint = complaints.find(
          item => item.id === id
        );

        if (complaint) {
          complaint.status = "In Progress";
          loadAuthorityComplaints();
        }

      });

    });


  // ======================================
  // MARK RESOLVED
  // ======================================

  document
    .querySelectorAll(".resolve-btn")
    .forEach(button => {

      button.addEventListener("click", () => {

        const id = button.dataset.id;

        const complaint = complaints.find(
          item => item.id === id
        );

        if (complaint) {
          complaint.status = "Resolved";
          loadAuthorityComplaints();
        }

      });

    });
}
// =========================================
// AUTHORITY DARK / LIGHT THEME
// =========================================

document.addEventListener("click", function (event) {

  const themeButton = event.target.closest(".authority-theme-btn");

  if (!themeButton) return;

  const html = document.documentElement;

  const isDark =
    html.getAttribute("data-theme") === "dark";

  if (isDark) {

    html.removeAttribute("data-theme");

    themeButton.innerHTML = "🌙 Dark";

    localStorage.setItem("authorityTheme", "light");

  } else {

    html.setAttribute("data-theme", "dark");

    themeButton.innerHTML = "☀️ Light";

    localStorage.setItem("authorityTheme", "dark");

  }
});


// Restore saved theme
const savedAuthorityTheme =
  localStorage.getItem("authorityTheme");

if (savedAuthorityTheme === "dark") {

  document.documentElement.setAttribute(
    "data-theme",
    "dark"
  );

  const themeButton =
    document.querySelector(".authority-theme-btn");

  if (themeButton) {
    themeButton.innerHTML = "☀️ Light";
  }
}