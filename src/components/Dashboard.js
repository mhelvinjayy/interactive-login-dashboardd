import React from 'react';
import PropTypes from 'prop-types';

const Dashboard = ({ user, onLogout }) => (
  <div className="dashboard">
    <h1>Welcome, {user}!</h1>
    <p>This is your dashboard. The backend is still under construction, but feel free to admire the mockup.</p>
    <button onClick={onLogout} className="btn btn-logout">
      Log out
    </button>
  </div>
);


Dashboard.propTypes = {
  user: PropTypes.string.isRequired,
  onLogout: PropTypes.func.isRequired,
};

export default Dashboard;
