import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="app">

    <nav class="navbar">
      <div class="brand">
        <div class="brand-icon">CP</div>
        <div>
          <h2>CivicPulse</h2>
          <span>AI-powered civic reporting</span>
        </div>
      </div>

      <div class="nav-links">
        <a href="#home">Home</a>
        <a href="#report">Report Issue</a>
        <a href="#track">Track Complaint</a>
      </div>
    </nav>

    <main>

      <section class="hero" id="home">
        <div class="hero-content">
          <span class="badge">AI FOR SMARTER CITIES</span>

          <h1>
            Report civic issues.<br>
            <span>Make your city better.</span>
          </h1>

          <p>
            Report potholes, garbage, broken streetlights and other
            civic problems. CivicPulse uses AI to understand and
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
      <strong>CivicPulse AI</strong>
      <span>Technology for cleaner, safer and smarter cities.</span>
    </footer>

  </div>
`

document.querySelector('#submitComplaint').addEventListener('click', () => {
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