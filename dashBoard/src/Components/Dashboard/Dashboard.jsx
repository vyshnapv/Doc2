import "./Dashboard.css";


function Dashboard() {
  return (
    <div className="dashboard">
      {/* Header */}
      <div className="header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, Jerry</p>
        </div>

        <div className="profile">
          <img
            src=""
            alt="profile"
          />
          <div>
            <h4>Jerry Jacob</h4>
            <span>Patient</span>
          </div>
        </div>
      </div>

      {/* Top Cards */}
      <div className="top-cards">
        <div className="graph-card">
  <div className="chart-header">
    <h3>Statistics</h3>

    <div className="chart-legend">
      <span className="legend-item">
        <span className="dot green"></span>
        Heart Rate
      </span>

      <span className="legend-item">
        <span className="dot blue"></span>
        Blood Pressure
      </span>

      <span className="legend-item">
        <span className="dot red"></span>
        Blood Sugar
      </span>

      <button className="bttn">this week</button>
    </div>
  </div>

  <div className="fake-chart">
            <svg viewBox="0 0 800 250" className="chart-svg">
              {/* Red Wave */}
              <path
                d="M0 180 C100 120, 200 220, 300 150 S500 80, 600 140 S700 220, 800 100"
                className="wave red-wave"
              />

              {/* Blue Wave */}
              <path
                d="M0 120 C100 60, 200 160, 300 90 S500 40, 600 100 S700 170, 800 60"
                className="wave blue-wave"
              />

              {/* Green Wave */}
              <path
                d="M0 210 C100 170, 200 240, 300 180 S500 120, 600 190 S700 250, 800 150"
                className="wave green-wave"
              />
            </svg>
          </div>
        </div>

        {/* Appointment Card */}
        <div className="appointment-card">
          <h3>Book Appointment</h3>

          <div className="doctor">
            <img
              src=""
              alt="doctor"
            />

            <div>
              <h4>Charles De Kock</h4>
              <p>Cardiologist</p>
            </div>
          </div>

          <button>Book Appointment</button>
        </div>
      </div>

      {/* Health Cards */}
      <div className="health-cards">
        <div className="card heart">
          <h4>Heart Rate</h4>
          <h2>72 bpm</h2>
        </div>

        <div className="card sugar">
          <h4>Blood Sugar</h4>
          <h2>110 mg/dl</h2>
        </div>

        <div className="card pressure">
          <h4>Blood Pressure</h4>
          <h2>118 / 78</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;