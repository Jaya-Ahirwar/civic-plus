import './style.css'



function showUserInterface() {
  document.querySelector('#app').innerHTML = `
  <div class="app">

    <nav class="navbar">
      <div class="brand">
        <div class="brand-icon">CP</div>
        <div>
          <h2>CivicPlus</h2>
          <span>AI-powered civic reporting</span>
        </div>
      </div>

      <div class="nav-links">
        <a href="#home">Home</a>
        <a href="#report">Report Issue</a>
        <a href="#track">Track Complaint</a>

      </div>
      
      <button class="theme-toggle"
      id="themeToggle" aria-label="Toggle"
      theme">
      🌙
      </button>
    </nav>

    <main>

      <section class="hero" id="home">
        <div class="hero-content">
          
          <h1>
            Report civic issues.<br>
            <span>Make your city better.</span>
          </h1>

          <p>
            Report potholes, garbage, broken streetlights and other
            civic problems. CivicPlus uses AI to understand and
            prioritize complaints.
          </p>

          <div class="hero-buttons">
            <button class="primary-btn" onclick="document.querySelector('#report').scrollIntoView({behavior:'smooth'})">
              Report an Issue
            </button>

            <button class="secondary-btn" onclick="document.querySelector('#track').scrollIntoView({behavior:'smooth'})">
              Track Complaint
            </button>
          </div>
        </div>

        <div class="hero-card">
          <div class="ai-circle">AI</div>
          <h3>AI Complaint Analysis</h3>
          <p>Automatically identify issue type, urgency and priority.</p>

          <div class="analysis">
            <div>
              <span>Issue</span>
              <strong>Pothole</strong>
            </div>
            <div>
              <span>Priority</span>
              <strong>High</strong>
            </div>
            <div>
              <span>Status</span>
              <strong>Detected</strong>
            </div>
          </div>
        </div>
      </section>

      <section class="stats">
        <div>
          <strong>1,240+</strong>
          <span>Issues Reported</span>
        </div>
        <div>
          <strong>892</strong>
          <span>Issues Resolved</span>
        </div>
        <div>
          <strong>72%</strong>
          <span>Resolution Rate</span>
        </div>
        <div>
          <strong>24/7</strong>
          <span>AI Monitoring</span>
        </div>
      </section>

      <section class="report-section" id="report">
        <div class="section-heading">
          <span class="badge">REPORT</span>
          <h2>Report a Civic Issue</h2>
          <p>Tell us what is happening in your area.</p>
        </div>

        <div class="report-card">
          <div class="form-group">
            <label>Issue Type</label>
            <select id="issueType">
              <option>Select an issue</option>
              <option>Pothole / Road Damage</option>
              <option>Garbage / Waste</option>
              <option>Broken Streetlight</option>
              <option>Water Leakage</option>
              <option>Drainage Problem</option>
              <option>Other</option>
            </select>
          </div>

          <div class="form-group">
            <label>Location</label>
            <input id="location" type="text" placeholder="Enter location">
          </div>

          <div class="form-group">
            <label>Describe the Issue</label>
            <textarea id="description" placeholder="Describe the problem..."></textarea>
          </div>

          <div class="complaint-media">
    <label>Complaint Photo</label>

    <input
        type="file"
        id="complaintImage"
        accept="image/*"
    />

    <div id="imagePreview" class="image-preview"></div>
</div>

<div class="complaint-location">
    <label>Complaint Location</label>

    <button type="button" class="secondary-btn" id="useLocationBtn">
        📍 Use My Location
    </button>

    <p id="locationStatus">Location not selected</p>

    <iframe
        id="complaintMap"
        class="complaint-map"
        title="Complaint Location Map"
        loading="lazy">
    </iframe>

    <input type="hidden" id="latitude">
    <input type="hidden" id="longitude">
</div>

          <button class="primary-btn full-btn" id="submitComplaint">
            Analyze & Submit Complaint
          </button>

          <div id="result"></div>
        </div>
      </section>

      <section class="track-section" id="track">
        <div class="section-heading">
          <span class="badge">TRACK</span>
          <h2>Track Your Complaint</h2>
          <p>Check the current status of your reported issue.</p>
        </div>

        <div class="track-card">
          <input id="complaintId" type="text" placeholder="Enter Complaint ID">
          <button class="primary-btn" id="trackBtn">Track Status</button>
        </div>

        <div id="trackResult"></div>
      </section>

    </main>

    <footer>
      <strong>CivicPlus AI</strong>
      <span>Technology for cleaner, safer and smarter cities.</span>
    </footer>

  </div>
`

  document.querySelector('#submitComplaint').addEventListener('click', async () => {
    const issue = document.querySelector('#issueType').value
    const location = document.querySelector('#location').value
    const description = document.querySelector('#description').value
    const result = document.querySelector('#result')

    if (issue === 'Select an issue' || !location || !description) {
      result.innerHTML = `
      <div class="error">
        Please fill all the fields before submitting.
      </div>
    `
      return
    }

    const complaintId = 'CP-' + Math.floor(100000 + Math.random() * 900000)
    const departmentMap = {
      "Pothole / Road Damage": "ROAD",
      "Road": "ROAD",
      "Broken Street Light": "ELECTRICITY",
      "Electricity": "ELECTRICITY",
      "Water Leakage": "WATER",
      "Drainage Problem": "WATER",
      "Water Supply": "WATER",
      "Garbage": "SANITATION",
      "Sanitation": "SANITATION"
    };
    const issueKey = issue.trim();

    console.log("ISSUE KEY:", JSON.stringify(issueKey));
    console.log("MAP KEYS:", Object.keys(departmentMap).map(k => JSON.stringify(k)));
    console.log(
      "MATCH:",
      Object.prototype.hasOwnProperty.call(departmentMap, issueKey)
    );
    console.log("ISSUE VALUE:", JSON.stringify(issue));
    console.log("ISSUE KEY:", JSON.stringify(issueKey));


    const department = departmentMap[issueKey];

    if (!department) {
      console.error("Department not found for issue:", issue);
      result.innerHTML = '<div class="error">Department mapping not found for: ${issueKey}</div>';
      return;
    }



    const photoInput = document.querySelector('#complaintImage');

    let photo = "";

    if (photoInput && photoInput.files && photoInput.files.length > 0) {
      const photoFile = photoInput.files[0];

      photo = await new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
          resolve(reader.result);
        };

        reader.onerror = () => {
          reject(reader.error);
        };

        reader.readAsDataURL(photoFile);
      });

    }

    const latitude = parseFloat(latitudeInput.value) || null;
    const longitude = parseFloat(longitudeInput.value) || null;

    console.log("LATITUDE:", latitude);
    console.log("LONGITUDE:", longitude);
    console.log("LOCATION:", location);
    console.log("DEPARTMENT:", department);


    const complaint = {
      id: complaintId,
      title: issue,
      category: issue,
      description: description,
      location: location,
      priority: "High",
      status: "Pending",
      department: department,
      longitude: longitude,
      latitude: latitude,
      photo: photo,
      createdAt: new Date().toISOString()
    };
    const existingComplaints =
      JSON.parse(localStorage.getItem("civicComplaints") || "[]");

    // Remove old large photos from previously saved complaints
    const cleanedComplaints = existingComplaints.map(c => ({
      ...c,
      photo: null
    }));

    // Save new complaint without large Base64 photo
    cleanedComplaints.push({
      ...complaint,
      photo: null
    });

    localStorage.setItem(
      "civicComplaints",
      JSON.stringify(cleanedComplaints)
    );

    result.innerHTML = `
    <div class="success">
      <strong>Complaint submitted successfully!</strong>
      <p>Complaint ID: <b>${complaintId}</b></p>
      <p>AI has classified this issue as: <b>${issue}</b></p>
      <p>Priority: <b>High</b></p>
    </div>
  `
  })

  document.querySelector('#trackBtn').addEventListener('click', () => {
    const id = document.querySelector('#complaintId').value
    const result = document.querySelector('#trackResult')

    if (!id) {
      result.innerHTML = `<div class="error">Please enter a Complaint ID.</div>`
      return
    }

    result.innerHTML = `
    <div class="status-card">
      <h3>Complaint ${id}</h3>
      <div class="status-line">
        <span class="active">● Submitted</span>
        <span class="active">● AI Analyzed</span>
        <span>○ Assigned to Department</span>
        <span>○ Resolved</span>
      </div>
    </div>
  `
  })

  const themeToggle = document.querySelector("#themeToggle");

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";

    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      themeToggle.textContent = "🌙";
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      themeToggle.textContent = "☀️";
    }
  });
  const authorityBtn = document.querySelector("#authorityBtn");

  if (authorityBtn) {
    authorityBtn.addEventListener("click", showAuthorityDashboard);
  }
}
showUserInterface();
// ===============================
// IMAGE PREVIEW
// ===============================

const complaintImage = document.querySelector("#complaintImage");
const imagePreview = document.querySelector("#imagePreview");

if (complaintImage) {
  complaintImage.addEventListener("change", () => {
    const file = complaintImage.files[0];

    if (!file) {
      imagePreview.innerHTML = "";
      return;
    }

    const imageURL = URL.createObjectURL(file);

    imagePreview.innerHTML = `
      <img
        src="${imageURL}"
        alt="Complaint Photo"
        style="max-width: 300px; margin-top: 10px; border-radius: 12px;"
      >
    `;
  });
}


// ===============================
// LOCATION + MAP
// ===============================

const useLocationBtn = document.querySelector("#useLocationBtn");
const locationStatus = document.querySelector("#locationStatus");
const complaintMap = document.querySelector("#complaintMap");
const latitudeInput = document.querySelector("#latitude");
const longitudeInput = document.querySelector("#longitude");

if (useLocationBtn) {
  useLocationBtn.addEventListener("click", () => {

    if (!navigator.geolocation) {
      locationStatus.textContent =
        "Location is not supported by this browser.";
      return;
    }

    locationStatus.textContent = "Getting your location...";

    navigator.geolocation.getCurrentPosition(
      (position) => {

        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        latitudeInput.value = lat;
        longitudeInput.value = lng;

        locationStatus.textContent =
          `Location selected: ${lat.toFixed(5)}, ${lng.toFixed(5)}`;

        // Open location on OpenStreetMap
        complaintMap.src =
          `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01}%2C${lat - 0.01}%2C${lng + 0.01}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`;
      },

      () => {
        locationStatus.textContent =
          "Unable to get location. Please allow location permission.";
      }
    );
  });
}
