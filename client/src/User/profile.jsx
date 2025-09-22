import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaEnvelope,
  FaPhone,
  FaUser,
  FaCheck,
  FaTimes,
  FaFileAlt,
  FaStar,
} from "react-icons/fa";

const Profile = () => {
  const userId = localStorage.getItem("userId"); 
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/examinee/profile/${userId}`
        );
        setUser(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError("Failed to load profile");
        setLoading(false);
      }
    };

    fetchProfile();
  }, [userId]);

  if (loading) return <h2 style={{ color: "white" }}>Loading profile...</h2>;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;
  if (!user) return null;

  return (
    <div className="profile-container mt-0" style={{ color: "white" }}>
      <div className="profile-card">
        <img
          src={user.profilePic || "/default-profile.png"}
          alt="Profile"
          className="profile-pic"
        />
        <h2 className="username">
          <FaUser /> {user.name}
        </h2>
        <div className="user-info">
          <p>
            <FaEnvelope /> {user.email}
          </p>
        </div>
      </div>

      <div className="stats-container">
        <div className="stat-box">
          <FaFileAlt className="stat-icon" />
          <p className="stat-label">Total Exams</p>
          <p className="stat-value">{user.stats.totalExams}</p>
        </div>
        <div className="stat-box">
          <FaCheck className="stat-icon" />
          <p className="stat-label">Passed</p>
          <p className="stat-value">{user.stats.examsPassed}</p>
        </div>
        <div className="stat-box">
          <FaTimes className="stat-icon" />
          <p className="stat-label">Failed</p>
          <p className="stat-value">{user.stats.examsFailed}</p>
        </div>
        <div className="stat-box">
          <FaStar className="stat-icon" />
          <p className="stat-label">Total Score</p>
          <p className="stat-value">{user.stats.totalScore}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;