import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router';
import { FaBars, FaUser, FaLock, FaChartBar, FaSignOutAlt, FaPencilAlt } from 'react-icons/fa';

const UserDashboard = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate(); 
  const location = useLocation();

  const role = localStorage.getItem('userRole');
  if (role === "user") {
    var email = localStorage.getItem('userEmail');
  } else {
    window.location.href = '/';
  }

  const isBaseRoute = location.pathname === '/user';

  const hour = new Date().getHours();
  let greeting = "Good Night";
  if (hour >= 4 && hour < 12) greeting = "Good Morning";
  else if (hour >= 12 && hour < 17) greeting = "Good Afternoon";
  else if (hour >= 17 && hour < 21) greeting = "Good Evening";

  return (
    <div className={`dashboard-container ${collapsed ? 'collapsed' : ''}`}>
      <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <h4>{collapsed ? 'W' : 'Welcome'}</h4>
        </div>
        <ul className="nav-links">
          <li><Link to="profile"><FaUser /> {!collapsed && 'Profile'}</Link></li>
          <li><Link to="myexam"><FaPencilAlt /> {!collapsed && 'MyExam'}</Link></li>
          <li><Link to="result"><FaChartBar /> {!collapsed && 'Result'}</Link></li>
          <li><Link to="contactus"><FaChartBar /> {!collapsed && 'UserContactUs'}</Link></li>
          <li><Link to="changepassword"><FaLock /> {!collapsed && 'Change Password'}</Link></li>

          <li>
            <Link onClick={(e) => {
              e.preventDefault(); // prevent link default behavior
              localStorage.clear();
              navigate('/');
            }}>
              <FaSignOutAlt /> {!collapsed && 'Logout'}
            </Link>
          </li>
        </ul>
      </div>

      <div className="main">
        <div className="topbar">
          <div className="greetbox">
            <button onClick={() => setCollapsed(!collapsed)} className="toggle-btn">
              <FaBars />
            </button>
            <h1>{greeting}</h1>
          </div>
          <div className="user-image">
            <img src="" alt="User" />
          </div>
        </div>

        <div className="content">
          {isBaseRoute && (
            <>
              <div className="boxes">
                <div className="box">Box 1</div>
                <div className="box">Box 2</div>
              </div>

              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>SNo</th>
                      <th>Column 1</th>
                      <th>Column 2</th>
                      <th>Column 3</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>Data 1</td>
                      <td>Data 2</td>
                      <td>Data 3</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}

          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
