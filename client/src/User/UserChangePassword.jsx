import React, { useState } from "react";
import axios from "axios";

const UserChangePassword = () => {
  const userId = localStorage.getItem("userId");

  const [data, setData] = useState({
    op: "",
    np: "",
    cnp: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Form Data:", data); // Debug log

    try {
      const res = await axios.put(
        `http://localhost:5000/api/examinee/change/${userId}`,
        data
      );

      alert(res.data.message);

      if (res.data.message === "Password Changed Successfully") {
        localStorage.clear();
        window.location.href = "/";
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        alert(err.response.data.message);
      } else {
        alert("An error occurred. Please try again.");
      }
      console.error("Password change error:", err);
    }
  };

  return (
    <div className="change-password-container">
      <form className="change-password-form" onSubmit={handleSubmit}>
        <h3 className="form-title">Change Your Password</h3>

        <label htmlFor="oldPassword">Old Password</label>
        <input
          type="password"
          name="op"
          id="oldPassword"
          value={data.op}
          onChange={handleChange}
          required
        />

        <label htmlFor="newPassword">New Password</label>
        <input
          type="password"
          name="np"
          id="newPassword"
          value={data.np}
          onChange={handleChange}
          required
        />

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          type="password"
          name="cnp"
          id="confirmPassword"
          value={data.cnp}
          onChange={handleChange}
          required
        />

        <button type="submit" className="submit-btn">
          Change Password
        </button>
      </form>
    </div>
  );
};

export default UserChangePassword;
