import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">
      <div>
        <h2 className="logo">MediCare</h2>

        <ul className="menu">
          <li className="active">Dashboard</li>
          <li>Health Reports</li>
          <li>Prescription</li>
          <li>Appointments</li>
          <li>Medical History</li>
          <li>Upcoming Tests</li>
          <li>Settings</li>
        </ul>
      </div>

      <div className="bottom">
        <button className="logout">Logout</button>

        <div className="theme">
          <span>Light</span>
          <div className="toggle"></div>
          <span>Dark</span>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;